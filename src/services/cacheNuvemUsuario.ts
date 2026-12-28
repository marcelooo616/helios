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

function chaveEspelhoLocal(userId: string): string {
  return `helios_espelho_nuvem_v3_${userId}`;
}

function lerEspelhoLocal(userId: string): CacheNuvemUsuario | null {
  if (typeof window === 'undefined') return null;
  try {
    const bruto = window.localStorage.getItem(chaveEspelhoLocal(userId));
    if (!bruto) return null;
    const parsed = JSON.parse(bruto) as Partial<CacheNuvemUsuario>;
    return {
      userId,
      progresso: parsed.progresso ?? { ultimoCursoId: null, cursos: {} },
      quizzes: Array.isArray(parsed.quizzes) ? parsed.quizzes : [],
      cronograma: parsed.cronograma ?? null,
      engajamento: {
        atividadesPorDia: parsed.engajamento?.atividadesPorDia ?? {},
        favoritos: Array.isArray(parsed.engajamento?.favoritos) ? parsed.engajamento.favoritos : [],
        anotacoes: parsed.engajamento?.anotacoes ?? {},
      },
    };
  } catch {
    return null;
  }
}

export function persistirEspelhoLocal(): void {
  if (typeof window === 'undefined' || !cacheAtual.userId) return;
  try {
    window.localStorage.setItem(chaveEspelhoLocal(cacheAtual.userId), JSON.stringify(cacheAtual));
  } catch {
    // Ignora limite de quota do navegador
  }
}

export function removerEspelhoLocal(userId: string): void {
  if (typeof window === 'undefined' || !userId) return;
  try {
    window.localStorage.removeItem(chaveEspelhoLocal(userId));
  } catch {
    // Ignora
  }
}

let cacheAtual: CacheNuvemUsuario = criarCacheVazio(null);
let promessaHidratacaoAtiva: { userId: string; promise: Promise<CacheNuvemUsuario> } | null = null;

export function obterCacheNuvem(): CacheNuvemUsuario {
  return cacheAtual;
}

export function limparCacheNuvem(): void {
  cacheAtual = criarCacheVazio(null);
  promessaHidratacaoAtiva = null;
}

/**
 * Une dados vindos do Supabase com o espelho local do mesmo usuário, garantindo
 * que nenhuma conclusão, quiz, favorito ou anotação seja perdido em falhas de rede ou updates.
 */
function mesclarComEspelhoLocal(
  nuvem: CacheNuvemUsuario,
  local: CacheNuvemUsuario | null
): { mesclado: CacheNuvemUsuario; itensPendentesSync: boolean } {
  if (!local) return { mesclado: nuvem, itensPendentesSync: false };

  let itensPendentesSync = false;

  // 1. Progresso de cursos (união aditiva de seções e simulados concluídos)
  if (!nuvem.progresso.ultimoCursoId && local.progresso.ultimoCursoId) {
    nuvem.progresso.ultimoCursoId = local.progresso.ultimoCursoId;
  }
  for (const [cursoId, dadosLocal] of Object.entries(local.progresso.cursos)) {
    const dadosNuvem = nuvem.progresso.cursos[cursoId] ?? {
      secoesConcluidas: [],
      simuladosConcluidos: [],
      itemAtivoId: null,
    };

    for (const secId of dadosLocal.secoesConcluidas) {
      if (!dadosNuvem.secoesConcluidas.includes(secId)) {
        dadosNuvem.secoesConcluidas.push(secId);
        itensPendentesSync = true;
      }
    }
    for (const simId of dadosLocal.simuladosConcluidos) {
      if (!dadosNuvem.simuladosConcluidos.includes(simId)) {
        dadosNuvem.simuladosConcluidos.push(simId);
        itensPendentesSync = true;
      }
    }
    if (!dadosNuvem.itemAtivoId && dadosLocal.itemAtivoId) {
      dadosNuvem.itemAtivoId = dadosLocal.itemAtivoId;
    }
    nuvem.progresso.cursos[cursoId] = dadosNuvem;
  }

  // 2. Quizzes (união por id)
  const idsQuizzesNuvem = new Set(nuvem.quizzes.map((q) => q.id));
  for (const qLocal of local.quizzes) {
    if (!idsQuizzesNuvem.has(qLocal.id)) {
      nuvem.quizzes.push(qLocal);
      itensPendentesSync = true;
    }
  }
  nuvem.quizzes.sort((a, b) => b.dataIso.localeCompare(a.dataIso));

  // 3. Cronograma
  if (!nuvem.cronograma && local.cronograma) {
    nuvem.cronograma = local.cronograma;
    itensPendentesSync = true;
  }

  // 4. Atividades por dia (mantém o maior contador de cada dia)
  for (const [dia, qtdLocal] of Object.entries(local.engajamento.atividadesPorDia)) {
    const qtdNuvem = nuvem.engajamento.atividadesPorDia[dia] ?? 0;
    if (qtdLocal > qtdNuvem) {
      nuvem.engajamento.atividadesPorDia[dia] = qtdLocal;
      itensPendentesSync = true;
    }
  }

  // 5. Favoritos (união por curso+seção)
  const chavesFavNuvem = new Set(
    nuvem.engajamento.favoritos.map((f) => `${f.courseId}:${f.secaoId}`)
  );
  for (const favLocal of local.engajamento.favoritos) {
    const k = `${favLocal.courseId}:${favLocal.secaoId}`;
    if (!chavesFavNuvem.has(k)) {
      nuvem.engajamento.favoritos.push(favLocal);
      itensPendentesSync = true;
    }
  }

  // 6. Anotações (mantém a versão mais recente por atualizadoEmIso)
  for (const [chave, notaLocal] of Object.entries(local.engajamento.anotacoes)) {
    const notaNuvem = nuvem.engajamento.anotacoes[chave];
    if (!notaNuvem || notaLocal.atualizadoEmIso > notaNuvem.atualizadoEmIso) {
      nuvem.engajamento.anotacoes[chave] = {
        ...notaLocal,
        feedbackIa: notaLocal.feedbackIa ?? notaNuvem?.feedbackIa ?? null,
      };
      itensPendentesSync = true;
    } else if (!notaNuvem.feedbackIa && notaLocal.feedbackIa) {
      nuvem.engajamento.anotacoes[chave] = {
        ...notaNuvem,
        feedbackIa: notaLocal.feedbackIa,
      };
      itensPendentesSync = true;
    }
  }

  return { mesclado: nuvem, itensPendentesSync };
}

/**
 * Re-envia silenciosamente para o Supabase quaisquer itens que estavam apenas no espelho local.
 */
async function sincronizarPendentesComNuvem(userId: string, dados: CacheNuvemUsuario): Promise<void> {
  const tarefas: Array<PromiseLike<unknown>> = [];

  const linhasProgresso: Array<Record<string, unknown>> = [];
  for (const [cursoId, c] of Object.entries(dados.progresso.cursos)) {
    for (const secaoId of c.secoesConcluidas) {
      linhasProgresso.push({
        user_id: userId,
        curso_id: cursoId,
        modulo_id: '',
        secao_id: secaoId,
        tipo: 'secao',
        concluido: true,
        atualizado_em: new Date().toISOString(),
      });
    }
    for (const modId of c.simuladosConcluidos) {
      linhasProgresso.push({
        user_id: userId,
        curso_id: cursoId,
        modulo_id: modId,
        secao_id: modId,
        tipo: 'simulado',
        concluido: true,
        atualizado_em: new Date().toISOString(),
      });
    }
  }
  if (linhasProgresso.length > 0) {
    tarefas.push(
      supabase
        .from('progresso_aulas')
        .upsert(linhasProgresso, { onConflict: 'user_id,curso_id,secao_id,tipo' })
    );
  }

  const listaNotas = Object.values(dados.engajamento.anotacoes);
  if (listaNotas.length > 0) {
    tarefas.push(
      supabase
        .from('anotacoes_secao')
        .upsert(
          listaNotas.map((n) => ({
            user_id: userId,
            curso_id: n.courseId,
            secao_id: n.secaoId,
            secao_numero: n.secaoNumero,
            secao_titulo: n.secaoTitulo,
            conteudo: n.texto,
            atualizado_em: n.atualizadoEmIso,
          })),
          { onConflict: 'user_id,curso_id,secao_id' }
        )
    );
  }

  if (dados.engajamento.favoritos.length > 0) {
    tarefas.push(
      supabase.from('aulas_favoritas').upsert(
        dados.engajamento.favoritos.map((f) => ({
          user_id: userId,
          curso_id: f.courseId,
          secao_id: f.secaoId,
          modulo_numero: f.moduloNumero,
          secao_numero: f.secaoNumero,
          titulo: f.titulo,
          criado_em: f.salvoEmIso,
        })),
        { onConflict: 'user_id,curso_id,secao_id' }
      )
    );
  }

  if (dados.cronograma) {
    tarefas.push(
      supabase.from('cronograma_usuario').upsert(
        {
          user_id: userId,
          dados: dados.cronograma,
          atualizado_em: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      )
    );
  }

  await Promise.allSettled(tarefas);
}

/**
 * Hidrata todas as tabelas do usuário logado no PostgreSQL (deduplicado contra race conditions)
 * e mescla com o espelho local para proteção absoluta contra perda de dados.
 */
export async function hidratarCacheNuvem(
  userId: string,
  forcar = false
): Promise<CacheNuvemUsuario> {
  if (!forcar && cacheAtual.userId === userId) {
    return cacheAtual;
  }

  if (!forcar && promessaHidratacaoAtiva?.userId === userId) {
    return promessaHidratacaoAtiva.promise;
  }

  const executar = async (): Promise<CacheNuvemUsuario> => {
    // Pré-carrega o espelho local imediatamente enquanto consulta a nuvem
    const espelhoLocal = lerEspelhoLocal(userId);
    if (espelhoLocal && cacheAtual.userId !== userId) {
      cacheAtual = espelhoLocal;
    }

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
        // select('*') garante compatibilidade mesmo antes de rodar o ALTER TABLE de feedback_ia
        supabase.from('anotacoes_secao').select('*').eq('user_id', userId),
      ]);

    const novoCache = criarCacheVazio(userId);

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

    if (resCronograma.data?.dados) {
      novoCache.cronograma = resCronograma.data.dados as CronogramaSalvo;
    }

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

    const { mesclado, itensPendentesSync } = mesclarComEspelhoLocal(novoCache, espelhoLocal);
    cacheAtual = mesclado;
    persistirEspelhoLocal();

    if (itensPendentesSync) {
      void sincronizarPendentesComNuvem(userId, mesclado);
    }

    return mesclado;
  };

  const promise = executar().finally(() => {
    if (promessaHidratacaoAtiva?.userId === userId) {
      promessaHidratacaoAtiva = null;
    }
  });

  promessaHidratacaoAtiva = { userId, promise };
  return promise;
}
