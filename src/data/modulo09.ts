import type { CourseModule } from '../types/course';
import { secao9_1 } from './modulo09/secao9_1';
import { secao9_2 } from './modulo09/secao9_2';
import { secao9_3 } from './modulo09/secao9_3';
import { secao9_4 } from './modulo09/secao9_4';
import { secao9_5 } from './modulo09/secao9_5';
import { simulado9 } from './modulo09/simulado9';

export const modulo09: CourseModule = {
  id: 'modulo-09',
  numero: 9,
  titulo: 'Resolução de Endereços',
  descricao:
    'Relação entre endereços MAC e IP em redes locais e remotas, funcionamento e segurança do protocolo ARP (IPv4), inspeção da tabela ARP e resolução de endereços IPv6 via Neighbor Discovery (ICMPv6 NS/NA/RS/RA/Redirect) e multicast Solicited-Node.',
  secoes: [secao9_1, secao9_2, secao9_3, secao9_4, secao9_5],
  finalExam: simulado9,
};
