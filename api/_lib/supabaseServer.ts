import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';

export interface VercelReq {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export type ResultadoAutenticacaoServidor =
  | {
      ok: true;
      user: User;
      supabase: SupabaseClient;
    }
  | {
      ok: false;
      status: number;
      codigo: 'NAO_AUTENTICADO' | 'CONFIGURACAO_SERVIDOR';
      erro: string;
    };

/**
 * Aplica cabeçalhos anti-cache obrigatórios para respostas sensíveis de API.
 */
export function aplicarCabecalhosSeguranca(res: VercelRes): void {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
}

/**
 * Lê um cabeçalho HTTP de forma case-insensitive.
 */
export function obterCabecalho(req: VercelReq, nome: string): string | undefined {
  const headers = req.headers;
  if (!headers) return undefined;

  const alvo = nome.toLowerCase();
  for (const [chave, valor] of Object.entries(headers)) {
    if (chave.toLowerCase() === alvo) {
      if (Array.isArray(valor)) return valor[0];
      return valor;
    }
  }
  return undefined;
}

/**
 * Autentica o usuário a partir do token Bearer enviado no cabeçalho Authorization
 * e devolve um cliente Supabase com o contexto RLS do próprio usuário.
 */
export async function autenticarUsuarioRequisicao(
  req: VercelReq
): Promise<ResultadoAutenticacaoServidor> {
  const url = (process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL)?.trim();
  const anonKey = (process.env.SUPABASE_ANON_KEY ?? process.env.VITE_SUPABASE_ANON_KEY)?.trim();

  if (!url || !anonKey) {
    return {
      ok: false,
      status: 500,
      codigo: 'CONFIGURACAO_SERVIDOR',
      erro: 'Configuração do Supabase ausente no servidor.',
    };
  }

  const cabecalhoAuth = obterCabecalho(req, 'authorization');
  if (!cabecalhoAuth) {
    return {
      ok: false,
      status: 401,
      codigo: 'NAO_AUTENTICADO',
      erro: 'Sessão expirada ou ausente. Faça login novamente.',
    };
  }

  const matchBearer = cabecalhoAuth.trim().match(/^Bearer\s+(.+)$/i);
  const token = matchBearer?.[1]?.trim();

  if (!token) {
    return {
      ok: false,
      status: 401,
      codigo: 'NAO_AUTENTICADO',
      erro: 'Sessão expirada ou ausente. Faça login novamente.',
    };
  }

  const supabaseAuth = createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  try {
    const { data, error } = await supabaseAuth.auth.getUser(token);
    if (error || !data.user) {
      return {
        ok: false,
        status: 401,
        codigo: 'NAO_AUTENTICADO',
        erro: 'Sessão expirada ou ausente. Faça login novamente.',
      };
    }

    // Cliente PostgREST com accessToken explícito: garante que o JWT do usuário
    // seja enviado no header Authorization e reconhecido por auth.uid() na RLS.
    const supabase = createClient(url, anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
      accessToken: async () => token,
    });

    return {
      ok: true,
      user: data.user,
      supabase,
    };
  } catch {
    return {
      ok: false,
      status: 401,
      codigo: 'NAO_AUTENTICADO',
      erro: 'Sessão expirada ou ausente. Faça login novamente.',
    };
  }
}
