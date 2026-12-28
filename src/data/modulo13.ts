import type { CourseModule } from '../types/course';
import { secao13_1 } from './modulo13/secao13_1';
import { secao13_2 } from './modulo13/secao13_2';
import { secao13_3 } from './modulo13/secao13_3';
import { secao13_4 } from './modulo13/secao13_4';
import { secao13_5 } from './modulo13/secao13_5';
import { simulado13 } from './modulo13/simulado13';

export const modulo13: CourseModule = {
  id: 'modulo-13',
  numero: 13,
  titulo: 'ICMP',
  descricao:
    'Protocolos ICMPv4 e ICMPv6 na camada de rede: mensagens de alcance (Echo Request/Reply), Destination Unreachable e códigos, Time Exceeded com TTL/Hop Limit, Neighbor Discovery Protocol (RS, RA, NS, NA e Redirect) e diagnóstico prático com ping e traceroute/tracert.',
  secoes: [secao13_1, secao13_2, secao13_3, secao13_4, secao13_5],
  finalExam: simulado13,
};
