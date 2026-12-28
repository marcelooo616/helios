import type { CourseModule } from '../types/course';
import { secao10_1 } from './modulo10/secao10_1';
import { secao10_2 } from './modulo10/secao10_2';
import { secao10_3 } from './modulo10/secao10_3';
import { secao10_4 } from './modulo10/secao10_4';
import { secao10_5 } from './modulo10/secao10_5';
import { simulado10 } from './modulo10/simulado10';

export const modulo10: CourseModule = {
  id: 'modulo-10',
  numero: 10,
  titulo: 'Configuração Básica do Roteador',
  descricao:
    'Configurações iniciais e hardening de roteadores Cisco IOS, endereçamento dual-stack IPv4/IPv6 e ativação de interfaces, comandos de verificação e diagnóstico L1/L2, leitura das tabelas de roteamento e configuração do gateway padrão em hosts e switches gerenciáveis.',
  secoes: [secao10_1, secao10_2, secao10_3, secao10_4, secao10_5],
  finalExam: simulado10,
};
