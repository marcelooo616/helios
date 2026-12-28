import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Course } from '../types/course';
import type {
  AtividadeCronogramaResolvida,
  ConfiguracaoRotina,
  CronogramaSalvo,
} from '../types/cronograma';
import { obterDataHojeIso } from '../services/datasCronograma';
import {
  carregarCronogramaSalvo,
  criarConfiguracaoPadrao,
  gerarCronograma,
  recalcularAtrasados,
  salvarCronograma,
} from '../services/geradorCronograma';

interface UseCronogramaParams {
  cursos: Course[];
  estaConcluidaNoCurso: (courseId: string, secaoId: string) => boolean;
  simuladoConcluidoNoCurso: (courseId: string, moduloId: string) => boolean;
}

/**
 * Gerencia o estado do cronograma multi-cursos e sincroniza o status
 * de cada atividade com o progresso real de cada curso no localStorage.
 */
export function useCronograma({
  cursos,
  estaConcluidaNoCurso,
  simuladoConcluidoNoCurso,
}: UseCronogramaParams) {
  const [cronograma, setCronograma] = useState<CronogramaSalvo | null>(() =>
    carregarCronogramaSalvo()
  );

  useEffect(() => {
    if (cronograma) salvarCronograma(cronograma);
  }, [cronograma]);

  const configuracaoInicial = useMemo<ConfiguracaoRotina>(() => {
    if (!cronograma) return criarConfiguracaoPadrao(cursos);
    return {
      ...cronograma.configuracao,
      cursosIncluidos:
        cronograma.configuracao.cursosIncluidos && cronograma.configuracao.cursosIncluidos.length > 0
          ? cronograma.configuracao.cursosIncluidos
          : cursos.map((c) => c.id),
    };
  }, [cronograma, cursos]);

  const hojeIso = obterDataHojeIso();

  const atividadesResolvidas = useMemo<AtividadeCronogramaResolvida[]>(() => {
    if (!cronograma) return [];

    return cronograma.atividades.map((atividade) => {
      const courseId = atividade.courseId ?? 'ccna-itn';
      const concluida =
        atividade.tipo === 'secao'
          ? Boolean(atividade.secaoId && estaConcluidaNoCurso(courseId, atividade.secaoId))
          : simuladoConcluidoNoCurso(courseId, atividade.moduloId);

      const status = concluida
        ? 'concluido'
        : atividade.data < hojeIso
          ? 'atrasado'
          : 'pendente';

      return { ...atividade, courseId, status };
    });
  }, [cronograma, estaConcluidaNoCurso, simuladoConcluidoNoCurso, hojeIso]);

  const totalAtividades = atividadesResolvidas.length;
  const totalConcluidas = useMemo(
    () => atividadesResolvidas.filter((a) => a.status === 'concluido').length,
    [atividadesResolvidas]
  );
  const totalAtrasadas = useMemo(
    () => atividadesResolvidas.filter((a) => a.status === 'atrasado').length,
    [atividadesResolvidas]
  );

  const percentualConcluido =
    totalAtividades > 0 ? Math.round((totalConcluidas / totalAtividades) * 100) : 0;

  const gerarESalvarRotina = useCallback(
    (config: ConfiguracaoRotina) => {
      const novo = gerarCronograma(config, cursos, estaConcluidaNoCurso, simuladoConcluidoNoCurso);
      setCronograma(novo);
      salvarCronograma(novo);
    },
    [cursos, estaConcluidaNoCurso, simuladoConcluidoNoCurso]
  );

  const recalcularAtrasadosAgora = useCallback(() => {
    setCronograma((anterior) => {
      if (!anterior) return anterior;
      const recalculado = recalcularAtrasados(
        anterior,
        cursos,
        estaConcluidaNoCurso,
        simuladoConcluidoNoCurso
      );
      salvarCronograma(recalculado);
      return recalculado;
    });
  }, [cursos, estaConcluidaNoCurso, simuladoConcluidoNoCurso]);

  return {
    cronograma,
    configuracaoInicial,
    atividadesResolvidas,
    totalAtividades,
    totalConcluidas,
    totalAtrasadas,
    percentualConcluido,
    gerarESalvarRotina,
    recalcularAtrasadosAgora,
  };
}
