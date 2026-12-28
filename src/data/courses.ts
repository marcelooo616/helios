import type { Course } from '../types/course';
import { cursoCcnaItn } from './courses/ccna-itn';

export const CURSO_PADRAO_ID = 'ccna-itn';

/**
 * Registro central de cursos da plataforma.
 * Para adicionar um novo curso, crie src/data/courses/<novo-curso>.ts e adicione-o abaixo.
 */
export const COURSES: Course[] = [cursoCcnaItn];

export interface TrilhaPrevista {
  id: string;
  titulo: string;
  categoria: string;
  tags: string[];
}

export const FUTURAS_TRILHAS: TrilhaPrevista[] = [
  {
    id: 'linux-infra',
    titulo: 'Administração Linux & Shell',
    categoria: 'Sistemas Operacionais',
    tags: ['LPIC', 'CESGRANRIO'],
  },
  {
    id: 'seguranca-defesa',
    titulo: 'Segurança da Informação & Defesa',
    categoria: 'Segurança',
    tags: ['ISO 27001', 'ÊNFASE 5'],
  },
  {
    id: 'cloud-virtualizacao',
    titulo: 'Cloud, Containers & Virtualização',
    categoria: 'Cloud & DevOps',
    tags: ['DOCKER', 'K8S'],
  },
];

export interface EstatisticasCurso {
  totalModulos: number;
  totalSecoes: number;
  totalQuestoes: number;
  totalEtapas: number;
}

export function obterCursoPorId(courseId: string | null | undefined): Course {
  if (!courseId) return COURSES[0];
  return COURSES.find((curso) => curso.id === courseId) ?? COURSES[0];
}

export function calcularEstatisticasCurso(curso: Course): EstatisticasCurso {
  let totalSecoes = 0;
  let totalQuestoes = 0;

  for (const modulo of curso.modules) {
    totalSecoes += modulo.secoes.length;
    for (const secao of modulo.secoes) {
      totalQuestoes += secao.practiceQuestions?.length ?? 0;
    }
    totalQuestoes += modulo.finalExam?.length ?? 0;
  }

  return {
    totalModulos: curso.modules.length,
    totalSecoes,
    totalQuestoes,
    totalEtapas: totalSecoes + curso.modules.length,
  };
}
