import type { CourseModule } from '../types/course';
import { secao12_1 } from './modulo12/secao12_1';
import { secao12_2 } from './modulo12/secao12_2';
import { secao12_3 } from './modulo12/secao12_3';
import { secao12_4 } from './modulo12/secao12_4';
import { secao12_5 } from './modulo12/secao12_5';
import { secao12_6 } from './modulo12/secao12_6';
import { simulado12 } from './modulo12/simulado12';

export const modulo12: CourseModule = {
  id: 'modulo-12',
  numero: 12,
  titulo: 'Endereçamento IPv6',
  descricao:
    'Transição IPv4/IPv6 (pilha dupla, tunelamento e NAT64), representação e compressão RFC 5952, tipos de endereços (GUA, LLA, ULA, multicast e anycast), configuração estática e dinâmica (SLAAC, DHCPv6 e EUI-64), grupos multicast bem conhecidos/nó solicitado e sub-redes IPv6.',
  secoes: [secao12_1, secao12_2, secao12_3, secao12_4, secao12_5, secao12_6],
  finalExam: simulado12,
};
