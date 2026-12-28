import { supabase } from '../lib/supabase';

export interface StatusChaveIA {
  configurada: boolean;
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
  return {
    configurada: Boolean(dados.configurada),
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
 * Valida, criptografa no servidor e salva a chave BYOK do Google Gemini do usuário.
 */
export async function salvarChaveIA(apiKey: string): Promise<ResultadoChaveIA> {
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
      body: JSON.stringify({ apiKey: apiKey.trim() }),
    });

    const dados = (await resp.json().catch(() => ({}))) as Partial<StatusChaveIA> & {
      erro?: string;
      codigo?: string;
    };

    if (!resp.ok) {
      return {
        ok: false,
        codigo: dados.codigo,
        erro: dados.erro ?? 'Não foi possível salvar sua chave da API do Google Gemini.',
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
        erro: dados.erro ?? 'Não foi possível remover sua chave da API do Google Gemini.',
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
