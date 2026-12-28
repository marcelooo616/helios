import { supabase } from '../lib/supabase';

export type ProvedorIA = 'gemini' | 'groq' | 'openai' | 'anthropic' | 'openrouter';

export interface InfoProvedorIA {
  id: ProvedorIA;
  nome: string;
  subtitulo: string;
  tagCusto: string;
  placeholder: string;
  prefixoExemplo: string;
  urlConsole: string;
  nomeConsole: string;
  passosGuia: string[];
}

export const PROVEDORES_IA: readonly InfoProvedorIA[] = [
  {
    id: 'gemini',
    nome: 'Google Gemini',
    subtitulo: 'Gemini 3 / 2.5 Flash',
    tagCusto: 'Gratuito',
    placeholder: 'Cole sua chave do Google AI Studio (ex.: AIza... ou AQ...)',
    prefixoExemplo: 'AIza...',
    urlConsole: 'https://aistudio.google.com/apikey',
    nomeConsole: 'Google AI Studio',
    passosGuia: [
      'Acesse o Google AI Studio com sua conta Google.',
      'Clique em Create API Key (Criar chave de API) e selecione ou crie um projeto.',
      'Copie a chave gerada.',
      'Cole no campo acima e clique em Testar e salvar chave.',
    ],
  },
  {
    id: 'groq',
    nome: 'Groq',
    subtitulo: 'Llama 3.3 70B (Ultra-rápido)',
    tagCusto: 'Gratuito',
    placeholder: 'Cole sua chave da Groq (ex.: gsk_...)',
    prefixoExemplo: 'gsk_...',
    urlConsole: 'https://console.groq.com/keys',
    nomeConsole: 'Groq Console',
    passosGuia: [
      'Crie ou acesse sua conta no Groq Console.',
      'No menu API Keys, clique em Create API Key e informe um nome (ex.: Helios).',
      'Copie a chave gerada (começa com gsk_).',
      'Cole no campo acima e clique em Testar e salvar chave.',
    ],
  },
  {
    id: 'openai',
    nome: 'OpenAI',
    subtitulo: 'GPT-4o-mini / GPT-4.1-mini',
    tagCusto: 'Créditos',
    placeholder: 'Cole sua chave da OpenAI (ex.: sk-proj-...)',
    prefixoExemplo: 'sk-...',
    urlConsole: 'https://platform.openai.com/api-keys',
    nomeConsole: 'OpenAI Platform',
    passosGuia: [
      'Acesse a OpenAI Platform e faça login.',
      'Em API Keys, clique em Create new secret key.',
      'Copie a chave gerada (começa com sk-).',
      'Cole no campo acima e clique em Testar e salvar chave.',
    ],
  },
  {
    id: 'anthropic',
    nome: 'Anthropic',
    subtitulo: 'Claude 3.5 Haiku',
    tagCusto: 'Créditos',
    placeholder: 'Cole sua chave da Anthropic (ex.: sk-ant-...)',
    prefixoExemplo: 'sk-ant-...',
    urlConsole: 'https://console.anthropic.com/settings/keys',
    nomeConsole: 'Anthropic Console',
    passosGuia: [
      'Acesse o Anthropic Console e faça login.',
      'Em API Keys, clique em Create Key.',
      'Copie a chave gerada (começa com sk-ant-).',
      'Cole no campo acima e clique em Testar e salvar chave.',
    ],
  },
  {
    id: 'openrouter',
    nome: 'OpenRouter',
    subtitulo: 'Multi-modelos em uma chave',
    tagCusto: 'Gratuito / Pago',
    placeholder: 'Cole sua chave do OpenRouter (ex.: sk-or-v1-...)',
    prefixoExemplo: 'sk-or-...',
    urlConsole: 'https://openrouter.ai/keys',
    nomeConsole: 'OpenRouter Keys',
    passosGuia: [
      'Acesse o OpenRouter e entre com sua conta.',
      'Na aba Keys, clique em Create Key.',
      'Copie a chave gerada (começa com sk-or-).',
      'Cole no campo acima e clique em Testar e salvar chave.',
    ],
  },
] as const;

export function obterInfoProvedor(provider: ProvedorIA | null | undefined): InfoProvedorIA {
  return PROVEDORES_IA.find((p) => p.id === provider) ?? PROVEDORES_IA[0];
}

export interface StatusChaveIA {
  configurada: boolean;
  provider: ProvedorIA | null;
  keyHint: string | null;
  atualizadoEm: string | null;
}

export type ResultadoChaveIA =
  | {
      ok: true;
      status: StatusChaveIA;
    }
  | {
      ok: false;
      erro: string;
      codigo?: string;
    };

async function obterAccessToken(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}

function extrairStatusResposta(dados: Partial<StatusChaveIA>): StatusChaveIA {
  const providerValido =
    dados.provider && PROVEDORES_IA.some((p) => p.id === dados.provider)
      ? dados.provider
      : null;

  return {
    configurada: Boolean(dados.configurada),
    provider: providerValido,
    keyHint: typeof dados.keyHint === 'string' ? dados.keyHint : null,
    atualizadoEm: typeof dados.atualizadoEm === 'string' ? dados.atualizadoEm : null,
  };
}

/**
 * Consulta se o usuário autenticado possui uma chave BYOK configurada.
 */
export async function obterStatusChaveIA(): Promise<ResultadoChaveIA> {
  const token = await obterAccessToken();
  if (!token) {
    return {
      ok: false,
      codigo: 'NAO_AUTENTICADO',
      erro: 'Sessão expirada ou ausente. Faça login novamente.',
    };
  }

  try {
    const resp = await fetch('/api/chave-ia', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const dados = (await resp.json().catch(() => ({}))) as Partial<StatusChaveIA> & {
      erro?: string;
      codigo?: string;
    };

    if (!resp.ok) {
      return {
        ok: false,
        codigo: dados.codigo,
        erro: dados.erro ?? 'Não foi possível verificar o status da sua chave de IA.',
      };
    }

    return {
      ok: true,
      status: extrairStatusResposta(dados),
    };
  } catch {
    return {
      ok: false,
      erro: 'Erro de conexão ao consultar sua chave de IA. Verifique sua internet e tente novamente.',
    };
  }
}

/**
 * Valida, criptografa no servidor e salva a chave BYOK do provedor selecionado.
 */
export async function salvarChaveIA(
  apiKey: string,
  provider: ProvedorIA = 'gemini'
): Promise<ResultadoChaveIA> {
  const token = await obterAccessToken();
  if (!token) {
    return {
      ok: false,
      codigo: 'NAO_AUTENTICADO',
      erro: 'Sessão expirada ou ausente. Faça login novamente.',
    };
  }

  try {
    const resp = await fetch('/api/chave-ia', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ apiKey: apiKey.trim(), provider }),
    });

    const dados = (await resp.json().catch(() => ({}))) as Partial<StatusChaveIA> & {
      erro?: string;
      codigo?: string;
    };

    if (!resp.ok) {
      return {
        ok: false,
        codigo: dados.codigo,
        erro: dados.erro ?? 'Não foi possível salvar sua chave de API.',
      };
    }

    return {
      ok: true,
      status: extrairStatusResposta(dados),
    };
  } catch {
    return {
      ok: false,
      erro: 'Erro de conexão ao salvar sua chave de IA. Verifique sua internet e tente novamente.',
    };
  }
}

/**
 * Remove permanentemente a chave BYOK do usuário no servidor.
 */
export async function removerChaveIA(): Promise<ResultadoChaveIA> {
  const token = await obterAccessToken();
  if (!token) {
    return {
      ok: false,
      codigo: 'NAO_AUTENTICADO',
      erro: 'Sessão expirada ou ausente. Faça login novamente.',
    };
  }

  try {
    const resp = await fetch('/api/chave-ia', {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const dados = (await resp.json().catch(() => ({}))) as Partial<StatusChaveIA> & {
      erro?: string;
      codigo?: string;
    };

    if (!resp.ok) {
      return {
        ok: false,
        codigo: dados.codigo,
        erro: dados.erro ?? 'Não foi possível remover sua chave de API.',
      };
    }

    return {
      ok: true,
      status: extrairStatusResposta(dados),
    };
  } catch {
    return {
      ok: false,
      erro: 'Erro de conexão ao remover sua chave de IA. Verifique sua internet e tente novamente.',
    };
  }
}
