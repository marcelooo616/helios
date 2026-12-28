import type { CourseModule } from '../types/course';
import { secao14_1 } from './modulo14/secao14_1';
import { secao14_2 } from './modulo14/secao14_2';
import { secao14_3 } from './modulo14/secao14_3';
import { secao14_4 } from './modulo14/secao14_4';
import { secao14_5 } from './modulo14/secao14_5';
import { secao14_6 } from './modulo14/secao14_6';
import { simulado14 } from './modulo14/simulado14';

export const modulo14: CourseModule = {
  id: 'modulo-14',
  numero: 14,
  titulo: 'Camada de Transporte',
  descricao:
    'Papel da Camada 4 e multiplexação de conversas, TCP vs. UDP e estrutura dos cabeçalhos (20 B vs. 8 B), portas IANA, sockets e comando netstat, Three-Way Handshake, flags e encerramento em 4 vias, confiabilidade (SEQ, ACK, retransmissão e SACK) e controle de fluxo, MSS, congestionamento e operação UDP.',
  secoes: [secao14_1, secao14_2, secao14_3, secao14_4, secao14_5, secao14_6],
  finalExam: simulado14,
};
