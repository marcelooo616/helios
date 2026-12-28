import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CourseModule } from '../types/course';
import {
  carregarProgressoCurso,
  salvarProgressoCurso,
} from '../services/armazenamentoProgresso';

export interface ResumoProgressoModulo {
  secoesConcluidas: number;
  totalSecoes: number;
  simuladoConcluido: boolean;
  concluidas: number;
  total: number;
  percentual: number;
}

/**
 * Controla o progresso de seções e simulados finais indexado por courseId.
 */
export function useProgressoCurso(courseId: string, modulos: CourseModule[]) {
  const [secoesConcluidas, setSecoesConcluidas] = useState<string[]>(() => {
    return carregarProgressoCurso(courseId).secoesConcluidas;
  });

  const [simuladosConcluidos, setSimuladosConcluidos] = useState<string[]>(() => {
    return carregarProgressoCurso(courseId).simuladosConcluidos;
  });

  useEffect(() => {
    const salvo = carregarProgressoCurso(courseId);
    setSecoesConcluidas(salvo.secoesConcluidas);
    setSimuladosConcluidos(salvo.simuladosConcluidos);
  }, [courseId]);

  const idsSecoesValidas = useMemo(() => {
    const conjunto = new Set<string>();
    for (const modulo of modulos) {
      for (const secao of modulo.secoes) conjunto.add(secao.id);
    }
    return conjunto;
  }, [modulos]);

  const idsModulosValidos = useMemo(
    () => new Set(modulos.map((modulo) => modulo.id)),
    [modulos]
  );

  const conjuntoSecoesConcluidas = useMemo(
    () => new Set(secoesConcluidas.filter((id) => idsSecoesValidas.has(id))),
    [secoesConcluidas, idsSecoesValidas]
  );

  const conjuntoSimuladosConcluidos = useMemo(
    () => new Set(simuladosConcluidos.filter((id) => idsModulosValidos.has(id))),
    [simuladosConcluidos, idsModulosValidos]
  );

  const totalSecoes = idsSecoesValidas.size + idsModulosValidos.size;
  const totalConcluidas =
    conjuntoSecoesConcluidas.size + conjuntoSimuladosConcluidos.size;
  const percentualGeral =
    totalSecoes > 0 ? Math.round((totalConcluidas / totalSecoes) * 100) : 0;

  const estaConcluida = useCallback(
    (secaoId: string) => conjuntoSecoesConcluidas.has(secaoId),
    [conjuntoSecoesConcluidas]
  );

  const simuladoEstaConcluido = useCallback(
    (moduloId: string) => conjuntoSimuladosConcluidos.has(moduloId),
    [conjuntoSimuladosConcluidos]
  );

  const alternarConclusaoSecao = useCallback(
    (secaoId: string) => {
      setSecoesConcluidas((anterior) => {
        const proximo = anterior.includes(secaoId)
          ? anterior.filter((id) => id !== secaoId)
          : [...anterior, secaoId];
        salvarProgressoCurso(courseId, {
          secoesConcluidas: proximo,
          ultimoAcessoIso: new Date().toISOString(),
        });
        return proximo;
      });
    },
    [courseId]
  );

  const marcarSimuladoConcluido = useCallback(
    (moduloId: string) => {
      setSimuladosConcluidos((anterior) => {
        if (anterior.includes(moduloId)) return anterior;
        const proximo = [...anterior, moduloId];
        salvarProgressoCurso(courseId, {
          simuladosConcluidos: proximo,
          ultimoAcessoIso: new Date().toISOString(),
        });
        return proximo;
      });
    },
    [courseId]
  );

  const obterProgressoModulo = useCallback(
    (modulo: CourseModule): ResumoProgressoModulo => {
      const qtdSecoes = modulo.secoes.length;
      const qtdSecoesConcluidas = modulo.secoes.filter((secao) =>
        conjuntoSecoesConcluidas.has(secao.id)
      ).length;
      const simuladoConcluido = conjuntoSimuladosConcluidos.has(modulo.id);

      const total = qtdSecoes + 1;
      const concluidas = qtdSecoesConcluidas + (simuladoConcluido ? 1 : 0);
      const percentual = total > 0 ? Math.round((concluidas / total) * 100) : 0;

      return {
        secoesConcluidas: qtdSecoesConcluidas,
        totalSecoes: qtdSecoes,
        simuladoConcluido,
        concluidas,
        total,
        percentual,
      };
    },
    [conjuntoSecoesConcluidas, conjuntoSimuladosConcluidos]
  );

  return {
    totalSecoes,
    totalConcluidas,
    percentualGeral,
    estaConcluida,
    simuladoEstaConcluido,
    alternarConclusaoSecao,
    marcarSimuladoConcluido,
    obterProgressoModulo,
  };
}
