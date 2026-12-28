import type { CourseModule } from '../types/course';
import { secao7_1 } from './modulo07/secao7_1';
import { secao7_2 } from './modulo07/secao7_2';
import { secao7_3 } from './modulo07/secao7_3';
import { secao7_4 } from './modulo07/secao7_4';
import { secao7_5 } from './modulo07/secao7_5';
import { simulado7 } from './modulo07/simulado7';

export const modulo07: CourseModule = {
  id: 'modulo-07',
  numero: 7,
  titulo: 'Switching Ethernet',
  descricao:
    'Padrão IEEE 802.3 e estrutura do quadro Ethernet, endereçamento MAC de 48 bits (unicast, multicast e broadcast), tabela CAM e encaminhamento, métodos store-and-forward e cut-through, buffering de memória, duplex, velocidade e Auto-MDIX.',
  secoes: [secao7_1, secao7_2, secao7_3, secao7_4, secao7_5],
  finalExam: simulado7,
};
