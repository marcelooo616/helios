import { descriptografarChave } from './_lib/criptografiaChave.js';
import {
  chamarModeloAvaliacao,
  ehProvedorValido,
  type ProvedorIA,
} from './_lib/provedoresIA.js';
import {
  aplicarCabecalhosSeguranca,
  autenticarUsuarioRequisicao,
  type VercelReq,
  type VercelRes,
} from './_lib/supabaseServer.js';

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

interface LinhaChaveUsuario {
  encrypted_key: string;
  iv: string;
  auth_tag: string;
  provider: string;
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
  aplicarCabecalhosSeguranca(res);

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ erro: 'Método não permitido. Utilize POST.' });
  }

  const auth = await autenticarUsuarioRequisicao(req);
  if (!auth.ok) {
    return res.status(auth.status).json({
      codigo: auth.codigo,
      erro: auth.erro,
    });
  }

  const { user, supabase } = auth;

  const { data: registroChave, error: erroConsultaChave } = await supabase
    .from('user_ai_keys')
    .select('encrypted_key, iv, auth_tag, provider')
    .eq('user_id', user.id)
    .maybeSingle();

  if (erroConsultaChave) {
    return res.status(500).json({
      codigo: 'ERRO_BANCO',
      erro: 'Não foi possível verificar sua chave de IA no momento. Tente novamente.',
    });
  }

  let apiKey = '';
  let provider: ProvedorIA = 'gemini';
  const chaveUsuario = registroChave as LinhaChaveUsuario | null;

  if (chaveUsuario) {
    provider = ehProvedorValido(chaveUsuario.provider) ? chaveUsuario.provider : 'gemini';
    try {
      apiKey = descriptografarChave(
        {
          encryptedKey: chaveUsuario.encrypted_key,
          iv: chaveUsuario.iv,
          authTag: chaveUsuario.auth_tag,
        },
        user.id,
        provider
      );
    } catch {
      return res.status(500).json({
        codigo: 'ERRO_CRIPTOGRAFIA',
        erro: 'Não foi possível ler sua chave salva. Cadastre-a novamente nas Configurações.',
      });
    }
  } else {
    const fallbackServidor = process.env.GEMINI_API_KEY?.trim();
    if (!fallbackServidor) {
      return res.status(403).json({
        codigo: 'CHAVE_NAO_CONFIGURADA',
        erro: 'Você ainda não configurou sua chave de API de IA. Acesse Perfil > Configurações para cadastrar sua chave pessoal (Gemini, Groq, OpenAI, Claude ou OpenRouter).',
      });
    }
    apiKey = fallbackServidor;
    provider = 'gemini';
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

  const promptUsuario = [
    `TÍTULO DA SEÇÃO: ${tituloSecao}`,
    '',
    'CONTEÚDO OFICIAL DA SEÇÃO:',
    conteudoSecao.slice(0, 10000),
    '',
    'ANOTAÇÃO DO ALUNO:',
    anotacaoUsuario.slice(0, 4000),
  ].join('\n');

  try {
    const chamada = await chamarModeloAvaliacao(provider, apiKey, SYSTEM_PROMPT, promptUsuario);

    if (!chamada.ok) {
      return res.status(chamada.status).json({
        codigo: chamada.codigo,
        erro: chamada.erro,
      });
    }

    const bruto = JSON.parse(extrairJsonLimpo(chamada.textoBruto)) as Partial<RespostaAvaliacao>;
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
  } catch {
    return res.status(500).json({
      erro: 'Erro interno ao processar a avaliação com o provedor de IA.',
    });
  }
}
