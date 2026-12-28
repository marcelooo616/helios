interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

interface PayloadAvaliacao {
  tituloSecao?: unknown;
  conteudoSecao?: unknown;
  anotacaoUsuario?: unknown;
}

interface RespostaAvaliacao {
  nota: number;
  resumoGeral: string;
  pontosFortes: string[];
  lacunasTecnicas: string[];
  ajustesEscrita: string[];
  dicaProva: string;
}

const MODELOS_GEMINI = ['gemini-3.0-flash', 'gemini-3-flash-preview', 'gemini-2.5-flash-lite', 'gemini-2.5-flash'];

async function descobrirModeloFlashDisponivel(apiKey: string): Promise<string | null> {
  try {
    const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
      headers: { 'x-goog-api-key': apiKey },
    });
    if (!resp.ok) return null;
    const data = (await resp.json()) as {
      models?: Array<{ name?: string; supportedGenerationMethods?: string[] }>;
    };
    const candidatos = (data.models ?? [])
      .filter((m) => m.supportedGenerationMethods?.includes('generateContent') && m.name)
      .map((m) => m.name!.replace(/^models\//, ''));
    return (
      candidatos.find((n) => n.includes('flash') && !n.includes('image') && !n.includes('audio')) ??
      candidatos[0] ??
      null
    );
  } catch {
    return null;
  }
}

const SYSTEM_PROMPT = `Você é um professor especialista em Redes de Computadores, Infraestrutura de TI e preparação para concursos da banca Fundação Cesgranrio (Petrobras — Analista de Sistemas — Ênfase 5).

Avalie a anotação escrita por um aluno sobre uma seção do curso comparando-a com o conteúdo oficial da seção.

Responda EXCLUSIVAMENTE com um objeto JSON válido (sem markdown, sem comentários fora do JSON) seguindo exatamente esta estrutura:
{
  "nota": 8.5,
  "resumoGeral": "Avaliação direta em 1 ou 2 frases em Português do Brasil.",
  "pontosFortes": ["Acerto conceitual 1", "Acerto conceitual 2"],
  "lacunasTecnicas": ["Conceito importante omitido ou impreciso"],
  "ajustesEscrita": ["Sugestão rápida de clareza/português apenas se houver erro relevante, senão []"],
  "dicaProva": "1 dica prática de como a banca Cesgranrio cobra esse assunto."
}`;

function extrairJsonLimpo(texto: string): string {
  const limpo = texto.trim();
  const matchBloco = limpo.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (matchBloco?.[1]) return matchBloco[1].trim();
  const inicio = limpo.indexOf('{');
  const fim = limpo.lastIndexOf('}');
  if (inicio !== -1 && fim > inicio) return limpo.slice(inicio, fim + 1);
  return limpo;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ erro: 'Método não permitido. Utilize POST.' });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return res.status(500).json({
      erro: 'Chave GEMINI_API_KEY não configurada nas variáveis de ambiente da Vercel.',
    });
  }

  let body: PayloadAvaliacao = {};
  try {
    body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body ?? {}) as PayloadAvaliacao;
  } catch {
    return res.status(400).json({ erro: 'Corpo da requisição JSON inválido.' });
  }

  const tituloSecao = typeof body.tituloSecao === 'string' ? body.tituloSecao.trim() : '';
  const conteudoSecao = typeof body.conteudoSecao === 'string' ? body.conteudoSecao.trim() : '';
  const anotacaoUsuario =
    typeof body.anotacaoUsuario === 'string' ? body.anotacaoUsuario.trim() : '';

  if (anotacaoUsuario.length < 20) {
    return res.status(400).json({
      erro: 'Escreva uma anotação com pelo menos 20 caracteres para avaliação.',
    });
  }

  if (!tituloSecao || !conteudoSecao) {
    return res.status(400).json({
      erro: 'Dados da seção incompletos para realizar a avaliação.',
    });
  }

  const promptCompleto = [
    SYSTEM_PROMPT,
    '',
    `TÍTULO DA SEÇÃO: ${tituloSecao}`,
    '',
    'CONTEÚDO OFICIAL DA SEÇÃO:',
    conteudoSecao.slice(0, 10000),
    '',
    'ANOTAÇÃO DO ALUNO:',
    anotacaoUsuario.slice(0, 4000),
  ].join('\n');

  let ultimoStatus = 502;
  let ultimoMotivo = 'O serviço do Gemini retornou um erro ao analisar sua anotação.';

  try {
    const filaModelos = [...MODELOS_GEMINI];
    let descobriuDinamico = false;

    for (let idx = 0; idx < filaModelos.length; idx++) {
      const modelo = filaModelos[idx];
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`;

      const resposta = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: promptCompleto }],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            responseMimeType: 'application/json',
          },
        }),
      });

      if (resposta.status === 429) {
        return res.status(429).json({
          erro: 'Limite temporário de requisições da API do Gemini atingido. Aguarde alguns segundos e tente novamente.',
        });
      }

      if (!resposta.ok) {
        const erroJson = (await resposta.json().catch(() => null)) as {
          error?: { message?: string; status?: string };
        } | null;
        const msgGoogle = erroJson?.error?.message ?? `HTTP ${resposta.status}`;
        console.error(`[Gemini ${modelo}] Erro ${resposta.status}:`, msgGoogle);
        ultimoStatus = resposta.status;

        if (
          resposta.status === 400 &&
          msgGoogle.toLowerCase().includes('api key not valid')
        ) {
          return res.status(401).json({
            erro: 'A GEMINI_API_KEY configurada na Vercel é inválida. Verifique a chave no Google AI Studio.',
          });
        }

        ultimoMotivo = `Gemini (${modelo}) retornou HTTP ${resposta.status}: ${msgGoogle}`;

        // Tenta o modelo de fallback em caso de 404 (modelo indisponível) ou 503 (sobrecarga)
        if (resposta.status === 404 || resposta.status === 503 || resposta.status === 500) {
          if (idx === filaModelos.length - 1 && !descobriuDinamico) {
            descobriuDinamico = true;
            const dinamico = await descobrirModeloFlashDisponivel(apiKey);
            if (dinamico && !filaModelos.includes(dinamico)) {
              filaModelos.push(dinamico);
            }
          }
          continue;
        }
        break;
      }

      const dados = (await resposta.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };

      const textoBruto = dados.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!textoBruto) {
        ultimoMotivo = 'Resposta vazia recebida do Gemini.';
        continue;
      }

      const bruto = JSON.parse(extrairJsonLimpo(textoBruto)) as Partial<RespostaAvaliacao>;
      const notaBruta = Number(bruto.nota);
      const nota = Number.isFinite(notaBruta)
        ? Math.max(0, Math.min(10, Math.round(notaBruta * 10) / 10))
        : 0;

      const resultado: RespostaAvaliacao = {
        nota,
        resumoGeral: typeof bruto.resumoGeral === 'string' ? bruto.resumoGeral.trim() : '',
        pontosFortes: Array.isArray(bruto.pontosFortes)
          ? bruto.pontosFortes.filter(
              (x): x is string => typeof x === 'string' && x.trim().length > 0
            )
          : [],
        lacunasTecnicas: Array.isArray(bruto.lacunasTecnicas)
          ? bruto.lacunasTecnicas.filter(
              (x): x is string => typeof x === 'string' && x.trim().length > 0
            )
          : [],
        ajustesEscrita: Array.isArray(bruto.ajustesEscrita)
          ? bruto.ajustesEscrita.filter(
              (x): x is string => typeof x === 'string' && x.trim().length > 0
            )
          : [],
        dicaProva: typeof bruto.dicaProva === 'string' ? bruto.dicaProva.trim() : '',
      };

      return res.status(200).json({
        ...resultado,
        avaliadoEmIso: new Date().toISOString(),
      });
    }

    return res.status(ultimoStatus >= 400 && ultimoStatus < 600 ? ultimoStatus : 502).json({
      erro: ultimoMotivo,
    });
  } catch (err) {
    console.error('[avaliar-anotacao] Exceção:', err);
    return res.status(500).json({
      erro: 'Erro interno ao processar a avaliação com o Gemini.',
    });
  }
}
