import type { CourseModule } from '../types/course';
import { secao2_1 } from './modulo02/secao2_1';
import { secao2_2 } from './modulo02/secao2_2';
import { secao2_3 } from './modulo02/secao2_3';
import { secao2_4 } from './modulo02/secao2_4';
import { secao2_5 } from './modulo02/secao2_5';
import { secao2_6 } from './modulo02/secao2_6';
import { secao2_7 } from './modulo02/secao2_7';
import { simulado2 } from './modulo02/simulado2';

export const modulo02: CourseModule = {
  id: 'modulo-02',
  numero: 2,
  titulo: 'Configuração Básica de Switches e Dispositivos Finais',
  descricao:
    'Acesso e navegação no Cisco IOS, sintaxe de comandos CLI, hardening inicial, salvamento de configurações, endereçamento IPv4/IPv6 e SVI de gerenciamento no switch.',
  secoes: [secao2_1, secao2_2, secao2_3, secao2_4, secao2_5, secao2_6, secao2_7],
  finalExam: simulado2,
};
