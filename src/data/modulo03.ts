import type { CourseModule } from '../types/course';
import { secao3_1 } from './modulo03/secao3_1';
import { secao3_2 } from './modulo03/secao3_2';
import { secao3_3 } from './modulo03/secao3_3';
import { secao3_4 } from './modulo03/secao3_4';
import { secao3_5 } from './modulo03/secao3_5';
import { secao3_6 } from './modulo03/secao3_6';
import { simulado3 } from './modulo03/simulado3';

export const modulo03: CourseModule = {
  id: 'modulo-03',
  numero: 3,
  titulo: 'Protocolos e Modelos',
  descricao:
    'Regras da comunicação, suíte TCP/IP, organizações de padrões abertos, modelos OSI vs. TCP/IP, encapsulamento/PDUs e endereçamento de Camada 2 vs. Camada 3.',
  secoes: [secao3_1, secao3_2, secao3_3, secao3_4, secao3_5, secao3_6],
  finalExam: simulado3,
};
