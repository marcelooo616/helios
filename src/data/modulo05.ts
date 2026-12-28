import type { CourseModule } from '../types/course';
import { secao5_1 } from './modulo05/secao5_1';
import { secao5_2 } from './modulo05/secao5_2';
import { secao5_3 } from './modulo05/secao5_3';
import { secao5_4 } from './modulo05/secao5_4';
import { secao5_5 } from './modulo05/secao5_5';
import { simulado5 } from './modulo05/simulado5';

export const modulo05: CourseModule = {
  id: 'modulo-05',
  numero: 5,
  titulo: 'Sistemas de Números',
  descricao:
    'Sistema binário e estrutura de 32 bits do IPv4, notação posicional e potências de 2, conversões binário/decimal, sistema hexadecimal em IPv6 e MAC Address e conversões via ponte binária.',
  secoes: [secao5_1, secao5_2, secao5_3, secao5_4, secao5_5],
  finalExam: simulado5,
};
