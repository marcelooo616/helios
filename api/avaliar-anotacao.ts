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

const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

const SYSTEM_PROMPT = `Você é um professor especialista em Redes de Computadores, Infraestrutura de TI e preparação para concursos da banca Fundação Cesgranrio (Petrobras — Analista de Sistemas — Ênfase 5).

Sua missão é avaliar a anotação escrita por um aluno sobre uma seção específica do curso, comparando-a com o conteúdo técnico oficial da seção fornecida.

Diretrizes obrigatórias:
- Responda EXCLUSIVAMENTE em Português do Brasil.
- Seja objetivo, técnico, construtivo e didático.
- Atribua uma nota justa de 0 a 10 (pode usar 1 casa decimal) baseada na precisão técnica e cobertura dos conceitos essenciais da seção.
- Em "pontosFortes", destaque acertos conceituais reais presentes na anotação.
- Em "lacunasTecnicas", liste conceitos críticos da seção que o aluno omitiu ou explicou com imprecisão.
- Em "ajustesEscrita", aponte apenas sugestões rápidas de clareza/português se houver erros relevantes; caso a escrita esteja clara, retorne uma lista vazia [].
- Em "dicaProva", entregue 1 dica prática e específica de como a banca Cesgranrio costuma cobrar ou criar distratores sobre esse assunto.`;

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ erro: 'Método não permitido. Utilize POST.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      erro: 'Chave GEMINI_API_KEY não configurada no servidor.',
    });
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body ?? {}) as PayloadAvaliacao;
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

  const promptUsuario = [
    `TÍTULO DA SEÇÃO: ${tituloSecao}`,
    '',
    'CONTEÚDO OFICIAL DA SEÇÃO (RESUMO TÉCNICO):',
    conteudoSecao.slice(0, 12000),
    '',
    'ANOTAÇÃO DO ALUNO:',
    anotacaoUsuario.slice(0, 4000),
  ].join('\n');

  try {
    const resposta = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: promptUsuario }],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              nota: { type: 'NUMBER' },
              resumoGeral: { type: 'STRING' },
              pontosFortes: { type: 'ARRAY', items: { type: 'STRING' } },
              lacunasTecnicas: { type: 'ARRAY', items: { type: 'STRING' } },
              ajustesEscrita: { type: 'ARRAY', items: { type: 'STRING' } },
              dicaProva: { type: 'STRING' },
            },
            required: [
              'nota',
              'resumoGeral',
              'pontosFortes',
              'lacunasTecnicas',
              'ajustesEscrita',
              'dicaProva',
            ],
          },
        },
      }),
    });

    if (resposta.status === 429) {
      return res.status(429).json({
        erro: 'Limite temporário de requisições da IA atingido. Aguarde alguns segundos e tente novamente.',
      });
    }

    if (!resposta.ok) {
      return res.status(502).json({
        erro: 'O serviço do Gemini retornou um erro ao analisar sua anotação. Tente novamente.',
      });
    }

    const dados = (await resposta.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const textoJson = dados.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textoJson) {
      return res.status(502).json({ erro: 'Resposta vazia recebida da IA.' });
    }

    const bruto = JSON.parse(textoJson) as Partial<RespostaAvaliacao>;
    const notaBruta = Number(bruto.nota);
    const nota = Number.isFinite(notaBruta)
      ? Math.max(0, Math.min(10, Math.round(notaBruta * 10) / 10))
      : 0;

    const resultado: RespostaAvaliacao = {
      nota,
      resumoGeral: typeof bruto.resumoGeral === 'string' ? bruto.resumoGeral.trim() : '',
      pontosFortes: Array.isArray(bruto.pontosFortes)
        ? bruto.pontosFortes.filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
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
  } catch {
    return res.status(500).json({
      erro: 'Erro interno ao processar a avaliação com o Gemini.',
    });
  }
}
