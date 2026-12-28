import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import type {
  PreferenciasUsuario,
  ResultadoOperacaoAuth,
  UsuarioHelios,
} from '../types/auth';
import {
  hidratarCacheNuvem,
  limparCacheNuvem,
  removerEspelhoLocal,
} from './cacheNuvemUsuario';

function normalizarEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validarEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizarEmail(email));
}

export function calcularForcaSenha(senha: string): {
  nivel: 0 | 1 | 2 | 3 | 4;
  rotulo: string;
} {
  if (!senha) return { nivel: 0, rotulo: '' };
  let pontos = 0;
  if (senha.length >= 6) pontos += 1;
  if (senha.length >= 10) pontos += 1;
  if (/[A-Z]/.test(senha) && /[a-z]/.test(senha)) pontos += 1;
  if (/\d/.test(senha) || /[^A-Za-z0-9]/.test(senha)) pontos += 1;

  const rotulos = ['', 'Fraca', 'Razoável', 'Forte', 'Excelente'];
  return { nivel: pontos as 0 | 1 | 2 | 3 | 4, rotulo: rotulos[pontos] };
}

function traduzirErroSupabase(mensagem?: string): string {
  if (!mensagem) return 'Não foi possível concluir a operação. Tente novamente.';
  const m = mensagem.toLowerCase();
  if (m.includes('invalid login credentials')) return 'E-mail ou senha incorretos.';
  if (m.includes('email not confirmed')) {
    return 'Confirme seu e-mail através do link enviado antes de entrar.';
  }
  if (m.includes('user already registered') || m.includes('already been registered')) {
    return 'Já existe uma conta cadastrada com este e-mail.';
  }
  if (m.includes('password should be at least')) {
    return 'A senha precisa ter pelo menos 6 caracteres.';
  }
  if (m.includes('rate limit') || m.includes('too many requests')) {
    return 'Muitas tentativas em sequência. Aguarde alguns instantes e tente novamente.';
  }
  return mensagem;
}

interface LinhaProfileDb {
  id: string;
  nome: string;
  cargo_alvo: string;
  avatar_tipo: 'preset' | 'imagem';
  avatar_valor: string;
  meta_diaria: number;
  preferencias: Partial<PreferenciasUsuario> | null;
  criado_em: string;
}

function mapearUsuario(user: User, perfil: LinhaProfileDb | null): UsuarioHelios {
  const meta = (user.user_metadata ?? {}) as Record<string, string | undefined>;
  const prefs = perfil?.preferencias ?? {};
  return {
    id: user.id,
    nome: perfil?.nome || meta.nome || user.email?.split('@')[0] || 'Estudante',
    email: user.email ?? '',
    cargoAlvo:
      perfil?.cargo_alvo ||
      meta.cargo_alvo ||
      'Analista de Sistemas — Infraestrutura (Ênfase 5)',
    avatarTipo: perfil?.avatar_tipo === 'imagem' ? 'imagem' : 'preset',
    avatarValor: perfil?.avatar_valor || 'monograma',
    criadoEmIso: perfil?.criado_em || user.created_at || new Date().toISOString(),
    preferencias: {
      temaPadrao: prefs.temaPadrao === 'light' ? 'light' : 'dark',
      metaDiariaAtividades: Number(perfil?.meta_diaria ?? prefs.metaDiariaAtividades ?? 2),
    },
  };
}

/**
 * Garante que exista registro em public.profiles (caso o trigger ainda não tenha rodado)
 * e retorna o objeto UsuarioHelios completo.
 */
export async function carregarPerfilCompleto(user: User): Promise<UsuarioHelios> {
  const { data } = await supabase
    .from('profiles')
    .select('id, nome, cargo_alvo, avatar_tipo, avatar_valor, meta_diaria, preferencias, criado_em')
    .eq('id', user.id)
    .maybeSingle();

  if (data) {
    return mapearUsuario(user, data as LinhaProfileDb);
  }

  // Fallback seguro caso o usuário exista em auth.users sem linha em profiles
  const meta = (user.user_metadata ?? {}) as Record<string, string | undefined>;
  const { data: inserido } = await supabase
    .from('profiles')
    .upsert(
      {
        id: user.id,
        nome: meta.nome || user.email?.split('@')[0] || 'Estudante',
        cargo_alvo: meta.cargo_alvo || 'Analista de Sistemas — Infraestrutura (Ênfase 5)',
      },
      { onConflict: 'id' }
    )
    .select('id, nome, cargo_alvo, avatar_tipo, avatar_valor, meta_diaria, preferencias, criado_em')
    .maybeSingle();

  return mapearUsuario(user, (inserido as LinhaProfileDb | null) ?? null);
}

export async function cadastrarUsuario(params: {
  nome: string;
  email: string;
  senha: string;
  cargoAlvo?: string;
}): Promise<ResultadoOperacaoAuth> {
  const nome = params.nome.trim();
  const email = normalizarEmail(params.email);

  if (nome.length < 2) {
    return { ok: false, erro: 'Informe seu nome completo (mínimo 2 caracteres).' };
  }
  if (!validarEmail(email)) {
    return { ok: false, erro: 'Informe um endereço de e-mail válido.' };
  }
  if (params.senha.length < 6) {
    return { ok: false, erro: 'A senha precisa ter pelo menos 6 caracteres.' };
  }

  const cargoAlvo = params.cargoAlvo?.trim() || 'Analista de Sistemas — Infraestrutura (Ênfase 5)';

  const { data, error } = await supabase.auth.signUp({
    email,
    password: params.senha,
    options: {
      data: {
        nome,
        cargo_alvo: cargoAlvo,
      },
    },
  });

  if (error) {
    return { ok: false, erro: traduzirErroSupabase(error.message) };
  }

  if (!data.user) {
    return { ok: false, erro: 'Não foi possível criar a conta no momento.' };
  }

  if (!data.session) {
    return {
      ok: false,
      erro: 'Conta criada! Verifique sua caixa de entrada para confirmar o e-mail antes de entrar.',
    };
  }

  const usuario = await carregarPerfilCompleto(data.user);
  await hidratarCacheNuvem(usuario.id);
  return { ok: true, dados: usuario };
}

export async function autenticarUsuario(params: {
  email: string;
  senha: string;
}): Promise<ResultadoOperacaoAuth> {
  const email = normalizarEmail(params.email);
  if (!validarEmail(email)) {
    return { ok: false, erro: 'Informe um endereço de e-mail válido.' };
  }
  if (!params.senha) {
    return { ok: false, erro: 'Digite sua senha para entrar.' };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: params.senha,
  });

  if (error || !data.user) {
    return { ok: false, erro: traduzirErroSupabase(error?.message) };
  }

  const usuario = await carregarPerfilCompleto(data.user);
  await hidratarCacheNuvem(usuario.id);
  return { ok: true, dados: usuario };
}

export async function enviarEmailRecuperacaoSenha(
  email: string
): Promise<ResultadoOperacaoAuth<null>> {
  const emailLimpo = normalizarEmail(email);
  if (!validarEmail(emailLimpo)) {
    return { ok: false, erro: 'Informe um endereço de e-mail válido.' };
  }

  const { error } = await supabase.auth.resetPasswordForEmail(emailLimpo, {
    redirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
  });

  if (error) {
    return { ok: false, erro: traduzirErroSupabase(error.message) };
  }

  return { ok: true, dados: null };
}

export async function encerrarSessao(): Promise<void> {
  await supabase.auth.signOut();
  limparCacheNuvem();
}

export async function atualizarPerfilUsuario(
  usuarioAtual: UsuarioHelios,
  alteracoes: {
    nome?: string;
    cargoAlvo?: string;
    avatarTipo?: 'preset' | 'imagem';
    avatarValor?: string;
    preferencias?: Partial<PreferenciasUsuario>;
  }
): Promise<ResultadoOperacaoAuth> {
  const nome = alteracoes.nome !== undefined ? alteracoes.nome.trim() : usuarioAtual.nome;
  if (nome.length < 2) {
    return { ok: false, erro: 'O nome precisa ter pelo menos 2 caracteres.' };
  }

  const cargoAlvo =
    alteracoes.cargoAlvo !== undefined ? alteracoes.cargoAlvo.trim() : usuarioAtual.cargoAlvo;
  const avatarTipo = alteracoes.avatarTipo ?? usuarioAtual.avatarTipo;
  const avatarValor = alteracoes.avatarValor ?? usuarioAtual.avatarValor;
  const preferencias: PreferenciasUsuario = {
    ...usuarioAtual.preferencias,
    ...(alteracoes.preferencias ?? {}),
  };

  const { error } = await supabase
    .from('profiles')
    .update({
      nome,
      cargo_alvo: cargoAlvo,
      avatar_tipo: avatarTipo,
      avatar_valor: avatarValor,
      meta_diaria: preferencias.metaDiariaAtividades,
      preferencias,
      atualizado_em: new Date().toISOString(),
    })
    .eq('id', usuarioAtual.id);

  if (error) {
    return { ok: false, erro: traduzirErroSupabase(error.message) };
  }

  return {
    ok: true,
    dados: {
      ...usuarioAtual,
      nome,
      cargoAlvo,
      avatarTipo,
      avatarValor,
      preferencias,
    },
  };
}

export async function alterarSenhaAutenticado(params: {
  email: string;
  senhaAtual: string;
  novaSenha: string;
}): Promise<ResultadoOperacaoAuth<null>> {
  if (params.novaSenha.length < 6) {
    return { ok: false, erro: 'A nova senha deve ter no mínimo 6 caracteres.' };
  }

  // Reautentica com a senha atual para validar posse da conta
  const { error: erroLogin } = await supabase.auth.signInWithPassword({
    email: params.email,
    password: params.senhaAtual,
  });
  if (erroLogin) {
    return { ok: false, erro: 'A senha atual informada está incorreta.' };
  }

  const { error: erroUpdate } = await supabase.auth.updateUser({
    password: params.novaSenha,
  });
  if (erroUpdate) {
    return { ok: false, erro: traduzirErroSupabase(erroUpdate.message) };
  }

  return { ok: true, dados: null };
}

export async function excluirDadosDaContaNuvem(userId: string): Promise<void> {
  await Promise.all([
    supabase.from('user_ai_keys').delete().eq('user_id', userId),
    supabase.from('progresso_aulas').delete().eq('user_id', userId),
    supabase.from('historico_quizzes').delete().eq('user_id', userId),
    supabase.from('cronograma_usuario').delete().eq('user_id', userId),
    supabase.from('aulas_favoritas').delete().eq('user_id', userId),
    supabase.from('anotacoes_secao').delete().eq('user_id', userId),
    supabase.from('profiles').delete().eq('id', userId),
  ]);
  removerEspelhoLocal(userId);
  await encerrarSessao();
}

/**
 * Exporta todos os dados da conta vindos diretamente das tabelas PostgreSQL no Supabase.
 */
export async function exportarBackupContaSupabase(userId: string): Promise<string> {
  const [perfil, progresso, quizzes, cronograma, favoritos, anotacoes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
    supabase.from('progresso_aulas').select('*').eq('user_id', userId),
    supabase.from('historico_quizzes').select('*').eq('user_id', userId),
    supabase.from('cronograma_usuario').select('*').eq('user_id', userId).maybeSingle(),
    supabase.from('aulas_favoritas').select('*').eq('user_id', userId),
    supabase.from('anotacoes_secao').select('*').eq('user_id', userId),
  ]);

  return JSON.stringify(
    {
      plataforma: 'Helios',
      origem: 'supabase',
      versao: 2,
      exportadoEmIso: new Date().toISOString(),
      perfil: perfil.data ?? null,
      progresso_aulas: progresso.data ?? [],
      historico_quizzes: quizzes.data ?? [],
      cronograma_usuario: cronograma.data?.dados ?? null,
      aulas_favoritas: favoritos.data ?? [],
      anotacoes_secao: anotacoes.data ?? [],
    },
    null,
    2
  );
}

/**
 * Restaura um backup JSON exportado da Helios gravando diretamente no Supabase.
 */
export async function importarBackupContaSupabase(
  userId: string,
  conteudoJson: string
): Promise<ResultadoOperacaoAuth<null>> {
  try {
    const parsed = JSON.parse(conteudoJson) as {
      plataforma?: string;
      progresso_aulas?: Array<{
        curso_id: string;
        modulo_id?: string;
        secao_id: string;
        tipo?: 'secao' | 'simulado';
        concluido?: boolean;
      }>;
      historico_quizzes?: Array<{
        id: string;
        curso_id?: string;
        modulo_id: string;
        acertos: number;
        total: number;
        detalhes: Record<string, unknown>;
      }>;
      cronograma_usuario?: unknown;
      aulas_favoritas?: Array<{
        curso_id?: string;
        secao_id: string;
        modulo_numero?: number;
        secao_numero?: string;
        titulo?: string;
      }>;
      anotacoes_secao?: Array<{
        curso_id?: string;
        secao_id: string;
        secao_numero?: string;
        secao_titulo?: string;
        conteudo: string;
      }>;
    };

    if (parsed.plataforma !== 'Helios') {
      return { ok: false, erro: 'Arquivo de backup inválido ou incompatível com a Helios.' };
    }

    const tarefas: Array<PromiseLike<unknown>> = [];

    if (Array.isArray(parsed.progresso_aulas) && parsed.progresso_aulas.length > 0) {
      tarefas.push(
        supabase.from('progresso_aulas').upsert(
          parsed.progresso_aulas.map((p) => ({
            user_id: userId,
            curso_id: p.curso_id,
            modulo_id: p.modulo_id ?? '',
            secao_id: p.secao_id,
            tipo: p.tipo ?? 'secao',
            concluido: p.concluido ?? true,
          })),
          { onConflict: 'user_id,curso_id,secao_id,tipo' }
        )
      );
    }

    if (Array.isArray(parsed.historico_quizzes) && parsed.historico_quizzes.length > 0) {
      tarefas.push(
        supabase.from('historico_quizzes').upsert(
          parsed.historico_quizzes.map((q) => ({
            id: q.id,
            user_id: userId,
            curso_id: q.curso_id ?? 'ccna-itn',
            modulo_id: q.modulo_id,
            acertos: q.acertos,
            total: q.total,
            detalhes: q.detalhes ?? {},
          })),
          { onConflict: 'id' }
        )
      );
    }

    if (parsed.cronograma_usuario) {
      tarefas.push(
        supabase.from('cronograma_usuario').upsert(
          {
            user_id: userId,
            dados: parsed.cronograma_usuario,
            atualizado_em: new Date().toISOString(),
          },
          { onConflict: 'user_id' }
        )
      );
    }

    if (Array.isArray(parsed.aulas_favoritas) && parsed.aulas_favoritas.length > 0) {
      tarefas.push(
        supabase.from('aulas_favoritas').upsert(
          parsed.aulas_favoritas.map((f) => ({
            user_id: userId,
            curso_id: f.curso_id ?? 'ccna-itn',
            secao_id: f.secao_id,
            modulo_numero: f.modulo_numero ?? 1,
            secao_numero: f.secao_numero ?? '',
            titulo: f.titulo ?? '',
          })),
          { onConflict: 'user_id,curso_id,secao_id' }
        )
      );
    }

    if (Array.isArray(parsed.anotacoes_secao) && parsed.anotacoes_secao.length > 0) {
      tarefas.push(
        supabase.from('anotacoes_secao').upsert(
          parsed.anotacoes_secao.map((n) => ({
            user_id: userId,
            curso_id: n.curso_id ?? 'ccna-itn',
            secao_id: n.secao_id,
            secao_numero: n.secao_numero ?? '',
            secao_titulo: n.secao_titulo ?? '',
            conteudo: n.conteudo,
            atualizado_em: new Date().toISOString(),
          })),
          { onConflict: 'user_id,curso_id,secao_id' }
        )
      );
    }

    await Promise.all(tarefas);
    await hidratarCacheNuvem(userId);
    return { ok: true, dados: null };
  } catch {
    return { ok: false, erro: 'Não foi possível restaurar o arquivo JSON de backup.' };
  }
}
