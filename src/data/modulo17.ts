import type { CourseModule } from '../types/course';
import { secao17_1 } from './modulo17/secao17_1';
import { secao17_2 } from './modulo17/secao17_2';
import { secao17_3 } from './modulo17/secao17_3';
import { secao17_4 } from './modulo17/secao17_4';
import { secao17_5 } from './modulo17/secao17_5';
import { secao17_6 } from './modulo17/secao17_6';
import { simulado17 } from './modulo17/simulado17';

export const modulo17: CourseModule = {
  id: 'modulo-17',
  numero: 17,
  titulo: 'Criação de uma Rede Pequena',
  descricao:
    'Projeto, topologia, seleção de dispositivos, esquema de endereçamento IP e redundância em redes pequenas; aplicações, protocolos seguros e tráfego em tempo real com QoS; escalabilidade, análise de protocolos e linha de base; verificação de conectividade com ping, traceroute e comandos show; e metodologia de troubleshooting com debug e falhas comuns.',
  secoes: [secao17_1, secao17_2, secao17_3, secao17_4, secao17_5, secao17_6],
  finalExam: simulado17,
};
