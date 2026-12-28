import { supabase } from '../lib/supabase';
import type { AnotacaoSecao, AulaFavorita, DadosEngajamentoUsuario } from '../types/auth';
import type { CronogramaSalvo } from '../types/cronograma';
import type { TentativaQuiz } from '../types/quiz';

export interface EstadoProgressoCursoCache {
  secoesConcluidas: string[];
  simuladosConcluidos: string[];
  itemAtivoId: string | null;
  ultimoAcessoIso?: string;
}

export interface EstadoPlataformaCache {
  ultimoCursoId: string | null;
  cursos: Record<string, EstadoProgressoCursoCache>;
}

export interface CacheNuvemUsuario {
  userId: string | null;
  progresso: EstadoPlataformaCache;
  quizzes: TentativaQuiz[];
  cronograma: CronogramaSalvo | null;
  engajamento: DadosEngajamentoUsuario;
}

function criarCacheVazio(userId: string | null = null): CacheNuvemUsuario {
  return {
    userId,
    progresso: { ultimoCursoId: null, cursos: {} },
    quizzes: [],
    cronograma: null,
    engajamento: {
      atividadesPorDia: {},
      favoritos: [],
      anotacoes: {},
    },
  };
}

let cacheAtual: CacheNuvemUsuario = criarCacheVazio(null);

export function obterCacheNuvem(): CacheNuvemUsuario {
  return cacheAtual;
}

export function limparCacheNuvem(): void {
  cacheAtual = criarCacheVazio(null);
}

/**
 * Carrega em paralelo todas as tabelas do usuário logado no PostgreSQL (Supabase)
 * para hidratar a sessão em memória com leitura instantânea na UI.
 */
export async function hidratarCacheNuvem(userId: string): Promise<CacheNuvemUsuario> {
  const [resPerfil, resProgresso, resQuizzes, resCronograma, resFavoritos, resAnotacoes] =
    await Promise.all([
      supabase
        .from('profiles')
        .select('ultimo_curso_id, ultimo_item_por_curso, atividades_por_dia')
        .eq('id', userId)
        .maybeSingle(),
      supabase
        .from('progresso_aulas')
        .select('curso_id, secao_id, tipo, concluido, atualizado_em')
        .eq('user_id', userId),
      supabase
        .from('historico_quizzes')
        .select('id, curso_id, modulo_id, acertos, total, detalhes, criado_em')
        .eq('user_id', userId)
        .order('criado_em', { ascending: false }),
      supabase
        .from('cronograma_usuario')
        .select('dados')
        .eq('user_id', userId)
        .maybeSingle(),
      supabase
        .from('aulas_favoritas')
        .select('curso_id, secao_id, modulo_numero, secao_numero, titulo, criado_em')
        .eq('user_id', userId)
        .order('criado_em', { ascending: false }),
      supabase
        .from('anotacoes_secao')
        .select('curso_id, secao_id, secao_numero, secao_titulo, conteudo, feedback_ia, atualizado_em')
        .eq('user_id', userId),
    ]);

  const novoCache = criarCacheVazio(userId);

  // 1. Metadados do perfil (último curso, último item por curso e mapa de atividades por dia)
  const perfil = resPerfil.data as {
    ultimo_curso_id?: string | null;
    ultimo_item_por_curso?: Record<string, string> | null;
    atividades_por_dia?: Record<string, number> | null;
  } | null;

  novoCache.progresso.ultimoCursoId = perfil?.ultimo_curso_id ?? null;

  const itensPorCurso = perfil?.ultimo_item_por_curso ?? {};
  for (const [cursoId, itemAtivoId] of Object.entries(itensPorCurso)) {
    novoCache.progresso.cursos[cursoId] = {
      secoesConcluidas: [],
      simuladosConcluidos: [],
      itemAtivoId: typeof itemAtivoId === 'string' ? itemAtivoId : null,
    };
  }

  if (perfil?.atividades_por_dia && typeof perfil.atividades_por_dia === 'object') {
    novoCache.engajamento.atividadesPorDia = { ...perfil.atividades_por_dia };
  }

  // 2. Progresso de aulas e simulados
  for (const linha of resProgresso.data ?? []) {
    if (!linha.concluido) continue;
    const cid = linha.curso_id as string;
    if (!novoCache.progresso.cursos[cid]) {
      novoCache.progresso.cursos[cid] = {
        secoesConcluidas: [],
        simuladosConcluidos: [],
        itemAtivoId: null,
      };
    }
    const alvo = novoCache.progresso.cursos[cid];
    if (linha.tipo === 'simulado') {
      if (!alvo.simuladosConcluidos.includes(linha.secao_id)) {
        alvo.simuladosConcluidos.push(linha.secao_id);
      }
    } else if (!alvo.secoesConcluidas.includes(linha.secao_id)) {
      alvo.secoesConcluidas.push(linha.secao_id);
    }
    alvo.ultimoAcessoIso = linha.atualizado_em ?? alvo.ultimoAcessoIso;
  }

  // 3. Histórico de quizzes
  novoCache.quizzes = (resQuizzes.data ?? []).map((row) => {
    const det = (row.detalhes ?? {}) as Partial<TentativaQuiz>;
    return {
      id: row.id as string,
      courseId: (row.curso_id as string) || det.courseId || 'ccna-itn',
      quizId: det.quizId ?? `${row.modulo_id}-simulado-final`,
      tipo: det.tipo ?? 'simulado',
      moduloId: row.modulo_id as string,
      secaoId: det.secaoId,
      dataIso: det.dataIso ?? (row.criado_em as string),
      respostas: det.respostas ?? {},
      totalQuestoes: Number(row.total ?? det.totalQuestoes ?? 0),
      acertos: Number(row.acertos ?? det.acertos ?? 0),
      percentual:
        det.percentual ??
        (Number(row.total) > 0 ? Math.round((Number(row.acertos) / Number(row.total)) * 100) : 0),
      errosPorTopico: det.errosPorTopico ?? {},
      errosPorTecnica: det.errosPorTecnica ?? {},
    };
  });

  // 4. Cronograma
  if (resCronograma.data?.dados) {
    novoCache.cronograma = resCronograma.data.dados as CronogramaSalvo;
  }

  // 5. Aulas favoritas
  novoCache.engajamento.favoritos = (resFavoritos.data ?? []).map(
    (row): AulaFavorita => ({
      courseId: row.curso_id as string,
      secaoId: row.secao_id as string,
      moduloNumero: Number(row.modulo_numero ?? 1),
      secaoNumero: (row.secao_numero as string) ?? '',
      titulo: (row.titulo as string) ?? '',
      salvoEmIso: (row.criado_em as string) ?? new Date().toISOString(),
    })
  );

  // 6. Anotações pessoais por seção
  const mapaNotas: Record<string, AnotacaoSecao> = {};
  for (const row of resAnotacoes.data ?? []) {
    const chave = `${row.curso_id}:${row.secao_id}`;
    mapaNotas[chave] = {
      courseId: row.curso_id as string,
      secaoId: row.secao_id as string,
      secaoNumero: (row.secao_numero as string) ?? '',
      secaoTitulo: (row.secao_titulo as string) ?? '',
      texto: (row.conteudo as string) ?? '',
      atualizadoEmIso: (row.atualizado_em as string) ?? new Date().toISOString(),
      feedbackIa: (row.feedback_ia as AnotacaoSecao['feedbackIa']) ?? null,
    };
  }
  novoCache.engajamento.anotacoes = mapaNotas;

  cacheAtual = novoCache;
  return novoCache;
}
