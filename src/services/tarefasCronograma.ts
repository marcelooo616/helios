import type { Course } from '../types/course';
import type { ConfiguracaoRotina } from '../types/cronograma';
import { obterIdSimulado } from '../hooks/useNavegacaoCurso';

export interface TarefaPendente {
  id: string;
  courseId: string;
  courseTitle: string;
  tipo: 'secao' | 'simulado';
  moduloId: string;
  moduloNumero: number;
  moduloTitulo: string;
  secaoId?: string;
  titulo: string;
  tituloCurto: string;
  duracaoMin: number;
}

/**
 * Coleta sequencialmente todas as seções e simulados pendentes dos cursos e módulos selecionados.
 */
export function coletarTarefasPendentes(
  config: ConfiguracaoRotina,
  cursos: Course[],
  estaConcluida: (courseId: string, secaoId: string) => boolean,
  simuladoConcluido: (courseId: string, moduloId: string) => boolean
): TarefaPendente[] {
  const cursosPermitidos =
    config.cursosIncluidos && config.cursosIncluidos.length > 0
      ? new Set(config.cursosIncluidos)
      : new Set(cursos.map((c) => c.id));
  const conjuntoModulos = new Set(config.modulosIncluidos);
  const tarefas: TarefaPendente[] = [];

  for (const curso of cursos) {
    if (!cursosPermitidos.has(curso.id)) continue;

    for (const modulo of curso.modules) {
      if (!conjuntoModulos.has(modulo.id)) continue;

      for (const secao of modulo.secoes) {
        if (estaConcluida(curso.id, secao.id)) continue;
        tarefas.push({
          id: secao.id,
          courseId: curso.id,
          courseTitle: curso.title,
          tipo: 'secao',
          moduloId: modulo.id,
          moduloNumero: modulo.numero,
          moduloTitulo: modulo.titulo,
          secaoId: secao.id,
          titulo: `${secao.numero} ${secao.titulo}`,
          tituloCurto: `${secao.numero} ${secao.titulo}`,
          duracaoMin: config.minutosPorSecao,
        });
      }

      if (!simuladoConcluido(curso.id, modulo.id)) {
        const qtd = modulo.finalExam && modulo.finalExam.length > 0 ? modulo.finalExam.length : 10;
        tarefas.push({
          id: obterIdSimulado(modulo.id),
          courseId: curso.id,
          courseTitle: curso.title,
          tipo: 'simulado',
          moduloId: modulo.id,
          moduloNumero: modulo.numero,
          moduloTitulo: modulo.titulo,
          titulo: `Simulado Final do Módulo ${modulo.numero} (${qtd} questões)`,
          tituloCurto: `Simulado M${modulo.numero}`,
          duracaoMin: config.minutosPorSimulado,
        });
      }
    }
  }

  return tarefas;
}
