import {
  ErroConfiguracaoCriptografia,
  criptografarChave,
  gerarKeyHint,
} from './_lib/criptografiaChave.js';
import {
  ehProvedorValido,
  validarChaveNoProvedor,
  type ProvedorIA,
} from './_lib/provedoresIA.js';
import {
  aplicarCabecalhosSeguranca,
  autenticarUsuarioRequisicao,
  obterCabecalho,
  type VercelReq,
  type VercelRes,
} from './_lib/supabaseServer.js';

interface PayloadSalvarChave {
  apiKey?: unknown;
  provider?: unknown;
}

interface LinhaChaveStatus {
  provider: string;
  key_hint: string;
  atualizado_em: string;
}

const TAMANHO_MIN_CHAVE = 16;
const TAMANHO_MAX_CHAVE = 320;

export default async function handler(req: VercelReq, res: VercelRes) {
  aplicarCabecalhosSeguranca(res);

  const metodo = req.method?.toUpperCase();
  if (metodo !== 'GET' && metodo !== 'POST' && metodo !== 'DELETE') {
    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({
      codigo: 'METODO_NAO_PERMITIDO',
      erro: 'Método não permitido. Utilize GET, POST ou DELETE.',
    });
  }

  const auth = await autenticarUsuarioRequisicao(req);
  if (!auth.ok) {
    return res.status(auth.status).json({
      codigo: auth.codigo,
      erro: auth.erro,
    });
  }

  const { user, supabase } = auth;

  if (metodo === 'GET') {
    const { data, error } = await supabase
      .from('user_ai_keys')
      .select('provider, key_hint, atualizado_em')
      .eq('user_id', user.id)
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        codigo: 'ERRO_BANCO',
        erro: 'Não foi possível consultar o status da sua chave no momento.',
      });
    }

    const registro = data as LinhaChaveStatus | null;
    const providerValido =
      registro && ehProvedorValido(registro.provider) ? registro.provider : null;

    return res.status(200).json({
      configurada: Boolean(registro),
      provider: providerValido,
      keyHint: registro?.key_hint ?? null,
      atualizadoEm: registro?.atualizado_em ?? null,
    });
  }

  if (metodo === 'DELETE') {
    const { error } = await supabase
      .from('user_ai_keys')
      .delete()
      .eq('user_id', user.id);

    if (error) {
      return res.status(500).json({
        codigo: 'ERRO_BANCO',
        erro: 'Não foi possível remover sua chave no momento. Tente novamente.',
      });
    }

    return res.status(200).json({
      configurada: false,
      provider: null,
      keyHint: null,
      atualizadoEm: null,
    });
  }

  // POST — Validar, criptografar e salvar a chave BYOK do provedor selecionado
  const contentType = obterCabecalho(req, 'content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return res.status(400).json({
      codigo: 'CONTEUDO_INVALIDO',
      erro: 'Cabeçalho Content-Type deve ser application/json.',
    });
  }

  let body: PayloadSalvarChave = {};
  try {
    body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body ?? {}) as PayloadSalvarChave;
  } catch {
    return res.status(400).json({
      codigo: 'JSON_INVALIDO',
      erro: 'Corpo da requisição JSON inválido.',
    });
  }

  const providerBruto = body.provider ?? 'gemini';
  if (!ehProvedorValido(providerBruto)) {
    return res.status(400).json({
      codigo: 'PROVEDOR_INVALIDO',
      erro: 'Provedor de IA não suportado. Escolha entre Gemini, Groq, OpenAI, Anthropic ou OpenRouter.',
    });
  }
  const provider: ProvedorIA = providerBruto;

  const apiKey = typeof body.apiKey === 'string' ? body.apiKey.trim() : '';
  if (
    apiKey.length < TAMANHO_MIN_CHAVE ||
    apiKey.length > TAMANHO_MAX_CHAVE ||
    /\s/.test(apiKey)
  ) {
    return res.status(400).json({
      codigo: 'CHAVE_FORMATO_INVALIDO',
      erro: 'Informe uma chave de API válida (entre 16 e 320 caracteres, sem espaços).',
    });
  }

  const validacao = await validarChaveNoProvedor(provider, apiKey);
  if (!validacao.ok) {
    return res.status(validacao.status).json({
      codigo: validacao.codigo,
      erro: validacao.erro,
    });
  }

  let encryptedKey: string;
  let iv: string;
  let authTag: string;

  try {
    const cifrada = criptografarChave(apiKey, user.id, provider);
    encryptedKey = cifrada.encryptedKey;
    iv = cifrada.iv;
    authTag = cifrada.authTag;
  } catch (err) {
    if (err instanceof ErroConfiguracaoCriptografia) {
      return res.status(500).json({
        codigo: 'CONFIGURACAO_SERVIDOR',
        erro: 'Criptografia do servidor não configurada. Contate o administrador.',
      });
    }
    return res.status(500).json({
      codigo: 'ERRO_CRIPTOGRAFIA',
      erro: 'Não foi possível proteger sua chave no servidor. Tente novamente.',
    });
  }

  const keyHint = gerarKeyHint(apiKey);
  const atualizadoEm = new Date().toISOString();

  const { error: erroUpsert } = await supabase.from('user_ai_keys').upsert(
    {
      user_id: user.id,
      provider,
      encrypted_key: encryptedKey,
      iv,
      auth_tag: authTag,
      key_hint: keyHint,
      atualizado_em: atualizadoEm,
    },
    { onConflict: 'user_id' }
  );

  if (erroUpsert) {
    const codigoPg = erroUpsert.code ? ` (${erroUpsert.code})` : '';
    return res.status(500).json({
      codigo: 'ERRO_BANCO',
      erro: `Não foi possível salvar sua chave no momento${codigoPg}. Tente novamente.`,
    });
  }

  return res.status(200).json({
    configurada: true,
    provider,
    keyHint,
    atualizadoEm,
  });
}
