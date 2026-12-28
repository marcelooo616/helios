import { useCallback, useEffect, useRef, useState } from 'react';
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
 * Hook de autenticação integrado ao Supabase Auth com proteção contra race conditions
 * (deduplica hidratação por userId e ignora eventos redundantes como TOKEN_REFRESHED).
 */
export function useAutenticacao() {
  const [usuario, setUsuario] = useState<UsuarioHelios | null>(null);
  const [carregandoAuth, setCarregandoAuth] = useState(true);
  const userIdHidratadoRef = useRef<string | null>(null);

  useEffect(() => {
    let ativo = true;

    const carregarSessaoUsuario = async (user: NonNullable<Awaited<ReturnType<typeof supabase.auth.getSession>>['data']['session']>['user']) => {
      if (userIdHidratadoRef.current === user.id) {
        if (ativo) setCarregandoAuth(false);
        return;
      }
      userIdHidratadoRef.current = user.id;
      try {
        const [perfil] = await Promise.all([
          carregarPerfilCompleto(user),
          hidratarCacheNuvem(user.id),
        ]);
        if (ativo) setUsuario(perfil);
      } catch {
        userIdHidratadoRef.current = null;
      } finally {
        if (ativo) setCarregandoAuth(false);
      }
    };

    const inicializar = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session?.user && ativo) {
          await carregarSessaoUsuario(session.user);
        } else if (ativo) {
          userIdHidratadoRef.current = null;
          limparCacheNuvem();
          setUsuario(null);
          setCarregandoAuth(false);
        }
      } catch {
        if (ativo) {
          setUsuario(null);
          setCarregandoAuth(false);
        }
      }
    };

    void inicializar();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((evento, sessao) => {
      if (evento === 'TOKEN_REFRESHED') return;

      if (!sessao?.user) {
        userIdHidratadoRef.current = null;
        limparCacheNuvem();
        if (ativo) {
          setUsuario(null);
          setCarregandoAuth(false);
        }
        return;
      }

      if (userIdHidratadoRef.current !== sessao.user.id) {
        void carregarSessaoUsuario(sessao.user);
      }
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
        userIdHidratadoRef.current = res.dados.id;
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
        userIdHidratadoRef.current = res.dados.id;
        setUsuario(res.dados);
      }
      return res;
    },
    []
  );

  const sair = useCallback(async () => {
    userIdHidratadoRef.current = null;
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
    userIdHidratadoRef.current = null;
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
