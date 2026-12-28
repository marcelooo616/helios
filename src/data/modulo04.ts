import type { CourseModule } from '../types/course';
import { secao4_1 } from './modulo04/secao4_1';
import { secao4_2 } from './modulo04/secao4_2';
import { secao4_3 } from './modulo04/secao4_3';
import { secao4_4 } from './modulo04/secao4_4';
import { secao4_5 } from './modulo04/secao4_5';
import { secao4_6 } from './modulo04/secao4_6';
import { simulado4 } from './modulo04/simulado4';

export const modulo04: CourseModule = {
  id: 'modulo-04',
  numero: 4,
  titulo: 'Camada Física',
  descricao:
    'Propósito e áreas funcionais da Camada Física, métricas de desempenho (banda, latência, throughput e goodput), cabeamento de cobre (UTP, STP e coaxial), padrões e terminações, fibra óptica e meios sem fio (wireless).',
  secoes: [secao4_1, secao4_2, secao4_3, secao4_4, secao4_5, secao4_6],
  finalExam: simulado4,
};
