import type { CourseModule } from '../types/course';
import { secao1_1 } from './modulo01/secao1_1';
import { secao1_2 } from './modulo01/secao1_2';
import { secao1_3 } from './modulo01/secao1_3';
import { secao1_4 } from './modulo01/secao1_4';
import { secao1_5 } from './modulo01/secao1_5';
import { secao1_6 } from './modulo01/secao1_6';
import { secao1_7 } from './modulo01/secao1_7';
import { secao1_8 } from './modulo01/secao1_8';
import { secao1_9 } from './modulo01/secao1_9';
import { simulado1P1 } from './modulo01/simulado/simulado1_p1';
import { simulado1P2 } from './modulo01/simulado/simulado1_p2';
import { simulado1P3 } from './modulo01/simulado/simulado1_p3';

export const modulo01: CourseModule = {
  id: 'modulo-01',
  numero: 1,
  titulo: 'As redes de hoje',
  descricao:
    'Fundamentos da comunicação em rede, componentes físicos e lógicos, topologias, tipos de infraestrutura, confiabilidade (CIA/QoS), tendências e segurança básica.',
  secoes: [
    secao1_1,
    secao1_2,
    secao1_3,
    secao1_4,
    secao1_5,
    secao1_6,
    secao1_7,
    secao1_8,
    secao1_9,
  ],
  finalExam: [...simulado1P1, ...simulado1P2, ...simulado1P3],
};
