import type { CourseModule } from '../types/course';
import { secao11_1 } from './modulo11/secao11_1';
import { secao11_2 } from './modulo11/secao11_2';
import { secao11_3 } from './modulo11/secao11_3';
import { secao11_4 } from './modulo11/secao11_4';
import { secao11_5 } from './modulo11/secao11_5';
import { secao11_6 } from './modulo11/secao11_6';
import { simulado11 } from './modulo11/simulado11';

export const modulo11: CourseModule = {
  id: 'modulo-11',
  numero: 11,
  titulo: 'Endereçamento IPv4',
  descricao:
    'Estrutura de 32 bits, máscara de sub-rede, prefixo CIDR e AND lógico; transmissões unicast, broadcast e multicast; IPs públicos, privados (RFC 1918), especiais e IANA/RIRs; segmentação e domínios de broadcast; cálculo de sub-redes FLSM, VLSM e projeto estruturado de endereçamento.',
  secoes: [secao11_1, secao11_2, secao11_3, secao11_4, secao11_5, secao11_6],
  finalExam: simulado11,
};
