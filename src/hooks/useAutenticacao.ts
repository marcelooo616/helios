import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { PreferenciasUsuario, ResultadoOperacaoAuth, UsuarioHelios } from '../types/auth';
import {
  alterarSenhaAutenticado,
  atualizarPerfilUsuario,
  autenticarUsuario,
  cadastrarUsuario,
  carregarPerfilCompleto,
  encerrarSessao,
  excluirDadosDaContaNuvem,
} from '../services/autenticacao';
import { hidratarCacheNuvem, limparCacheNuvem } from '../services/cacheNuvemUsuario';

/**
 * Hook de autenticação integrado ao Supabase Auth (onAuthStateChange + hidratação do PostgreSQL).
 */
export function useAutenticacao() {
  const [usuario, setUsuario] = useState<UsuarioHelios | null>(null);
  const [carregandoAuth, setCarregandoAuth] = useState(true);

  useEffect(() => {
    let ativo = true;

    const inicializar = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session?.user && ativo) {
          const perfil = await carregarPerfilCompleto(session.user);
          await hidratarCacheNuvem(perfil.id);
          if (ativo) setUsuario(perfil);
        } else if (ativo) {
          limparCacheNuvem();
          setUsuario(null);
        }
      } catch {
        if (ativo) setUsuario(null);
      } finally {
        if (ativo) setCarregandoAuth(false);
      }
    };

    inicializar();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_evento, sessao) => {
      if (!sessao?.user) {
        limparCacheNuvem();
        if (ativo) {
          setUsuario(null);
          setCarregandoAuth(false);
        }
        return;
      }

      // Hidrata em segundo plano caso a sessão tenha sido restaurada/trocada externamente
      void (async () => {
        try {
          const perfil = await carregarPerfilCompleto(sessao.user);
          await hidratarCacheNuvem(perfil.id);
          if (ativo) setUsuario(perfil);
        } finally {
          if (ativo) setCarregandoAuth(false);
        }
      })();
    });

    return () => {
      ativo = false;
      subscription.unsubscribe();
    };
  }, []);

  const entrar = useCallback(
    async (params: {
      email: string;
      senha: string;
      manterConectado: boolean;
    }): Promise<ResultadoOperacaoAuth> => {
      const res = await autenticarUsuario({ email: params.email, senha: params.senha });
      if (res.ok && res.dados) {
        setUsuario(res.dados);
      }
      return res;
    },
    []
  );

  const cadastrar = useCallback(
    async (params: {
      nome: string;
      email: string;
      senha: string;
      cargoAlvo?: string;
      manterConectado?: boolean;
    }): Promise<ResultadoOperacaoAuth> => {
      const res = await cadastrarUsuario(params);
      if (res.ok && res.dados) {
        setUsuario(res.dados);
      }
      return res;
    },
    []
  );

  const sair = useCallback(async () => {
    await encerrarSessao();
    setUsuario(null);
  }, []);

  const atualizarPerfil = useCallback(
    async (alteracoes: {
      nome?: string;
      cargoAlvo?: string;
      avatarTipo?: 'preset' | 'imagem';
      avatarValor?: string;
      preferencias?: Partial<PreferenciasUsuario>;
    }): Promise<ResultadoOperacaoAuth> => {
      if (!usuario) return { ok: false, erro: 'Sessão expirada.' };
      const res = await atualizarPerfilUsuario(usuario, alteracoes);
      if (res.ok && res.dados) {
        setUsuario(res.dados);
      }
      return res;
    },
    [usuario]
  );

  const alterarSenha = useCallback(
    async (senhaAtual: string, novaSenha: string): Promise<ResultadoOperacaoAuth<null>> => {
      if (!usuario) return { ok: false, erro: 'Sessão expirada.' };
      return alterarSenhaAutenticado({
        email: usuario.email,
        senhaAtual,
        novaSenha,
      });
    },
    [usuario]
  );

  const excluirConta = useCallback(async () => {
    if (!usuario) return;
    await excluirDadosDaContaNuvem(usuario.id);
    setUsuario(null);
  }, [usuario]);

  return {
    usuario,
    carregandoAuth,
    autenticado: Boolean(usuario),
    entrar,
    cadastrar,
    sair,
    atualizarPerfil,
    alterarSenha,
    excluirConta,
  };
}
