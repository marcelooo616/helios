import { supabase } from '../lib/supabase';
import type { OptionLetter } from '../types/course';
import type { ModoQuiz, RelatorioRaioX, TentativaQuiz } from '../types/quiz';
import { obterCacheNuvem, persistirEspelhoLocal } from './cacheNuvemUsuario';

const CURSO_PADRAO = 'ccna-itn';

/**
 * Monta o registro serializável de uma tentativa indexado por courseId.
 */
export function montarTentativaQuiz(params: {
  courseId: string;
  quizId: string;
  modo: ModoQuiz;
  moduloId: string;
  secaoId?: string;
  respostas: Record<string, OptionLetter>;
  raioX: RelatorioRaioX;
}): TentativaQuiz {
  const errosPorTopico: Record<string, number> = {};
  for (const item of params.raioX.diagnosticoTopicos) {
    errosPorTopico[item.topicTag] = item.erros;
  }

  const errosPorTecnica: TentativaQuiz['errosPorTecnica'] = {};
  for (const item of params.raioX.diagnosticoTecnicas) {
    errosPorTecnica[item.tecnica] = item.quantidade;
  }

  return {
    id: `${params.courseId}-${params.quizId}-${Date.now()}`,
    courseId: params.courseId,
    quizId: params.quizId,
    tipo: params.modo,
    moduloId: params.moduloId,
    secaoId: params.secaoId,
    dataIso: new Date().toISOString(),
    respostas: { ...params.respostas },
    totalQuestoes: params.raioX.totalQuestoes,
    acertos: params.raioX.acertos,
    percentual: params.raioX.percentual,
    errosPorTopico,
    errosPorTecnica,
  };
}

export function carregarHistoricoQuiz(): TentativaQuiz[] {
  return obterCacheNuvem().quizzes;
}

export function obterTentativasPorQuiz(quizId: string, courseId?: string): TentativaQuiz[] {
  return carregarHistoricoQuiz()
    .filter(
      (t) => t.quizId === quizId && (!courseId || (t.courseId ?? CURSO_PADRAO) === courseId)
    )
    .sort((a, b) => b.dataIso.localeCompare(a.dataIso));
}

export function obterTentativasPorCurso(courseId?: string): TentativaQuiz[] {
  const todas = carregarHistoricoQuiz();
  const filtradas = courseId
    ? todas.filter((t) => (t.courseId ?? CURSO_PADRAO) === courseId)
    : todas;
  return filtradas.sort((a, b) => b.dataIso.localeCompare(a.dataIso));
}

/**
 * Grava a nova tentativa no cache da sessão e persiste na tabela `historico_quizzes` do Supabase.
 */
export function salvarTentativaQuiz(novaTentativa: TentativaQuiz): TentativaQuiz[] {
  const cache = obterCacheNuvem();
  cache.quizzes = [novaTentativa, ...cache.quizzes];
  persistirEspelhoLocal();

  if (cache.userId) {
    void supabase.from('historico_quizzes').insert({
      id: novaTentativa.id,
      user_id: cache.userId,
      curso_id: novaTentativa.courseId ?? CURSO_PADRAO,
      modulo_id: novaTentativa.moduloId,
      acertos: novaTentativa.acertos,
      total: novaTentativa.totalQuestoes,
      detalhes: novaTentativa,
      criado_em: novaTentativa.dataIso,
    });
  }

  return cache.quizzes
    .filter(
      (item) =>
        item.quizId === novaTentativa.quizId &&
        (item.courseId ?? CURSO_PADRAO) === (novaTentativa.courseId ?? CURSO_PADRAO)
    )
    .sort((a, b) => b.dataIso.localeCompare(a.dataIso));
}
