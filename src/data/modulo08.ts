import type { CourseModule } from '../types/course';
import { secao8_1 } from './modulo08/secao8_1';
import { secao8_2 } from './modulo08/secao8_2';
import { secao8_3 } from './modulo08/secao8_3';
import { secao8_4 } from './modulo08/secao8_4';
import { secao8_5 } from './modulo08/secao8_5';
import { secao8_6 } from './modulo08/secao8_6';
import { simulado8 } from './modulo08/simulado8';

export const modulo08: CourseModule = {
  id: 'modulo-08',
  numero: 8,
  titulo: 'Camada de Rede',
  descricao:
    'Características e operações do protocolo IP, anatomia dos cabeçalhos IPv4 e IPv6, decisão de encaminhamento no host e gateway padrão, processo de roteamento salto a salto e interpretação de tabelas de roteamento Cisco IOS.',
  secoes: [secao8_1, secao8_2, secao8_3, secao8_4, secao8_5, secao8_6],
  finalExam: simulado8,
};
