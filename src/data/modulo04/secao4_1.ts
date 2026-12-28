import type { LessonSection } from '../../types/course';
import { questoes4_1 } from './questoes/q4_1';

export const secao4_1: LessonSection = {
  id: 'mod4-sec1',
  numero: '4.1',
  titulo: 'Propósito e Características da Camada Física',
  tempoLeituraMin: 5,
  palavrasChave: [
    'camada fisica',
    'camada 1',
    'osi',
    'acesso a rede',
    'codificacao',
    'manchester',
    'sinalizacao',
    'eia',
    'tia',
    'ieee',
    'ietf',
  ],
  resumoCurto:
    'Papel da Camada Física no encapsulamento, organizações padronizadoras e suas três áreas funcionais (componentes físicos, codificação e sinalização).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A Camada Física (Camada 1 do Modelo OSI) — parte da camada de Acesso à Rede no TCP/IP — é a última etapa do encapsulamento na origem: ela recebe o quadro da Camada de Enlace de Dados, converte-o em bits e o transporta pelo meio físico (fazendo o processo inverso no destino).',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Por lidar diretamente com hardware, circuitos, conectores e cabos, seus padrões são regidos por organizações de engenharia como EIA, TIA e IEEE (enquanto as camadas superiores, implementadas em software, são regidas pelo IETF).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'As 3 Áreas Funcionais da Camada Física',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Componentes Físicos',
          texto: 'Placas de rede (NICs), interfaces, conectores e cabos.',
        },
        {
          rotulo: 'Codificação',
          texto:
            'Converte o fluxo de bits em um código reconhecível pelo receptor (ex.: codificação Manchester, que inverte a tensão no meio do período — alta para baixa representa 0, baixa para alta representa 1).',
        },
        {
          rotulo: 'Sinalização — Cobre',
          texto: 'Define os bits 0 e 1 por variação de sinais elétricos (tensão).',
        },
        {
          rotulo: 'Sinalização — Fibra óptica',
          texto: 'Define os bits 0 e 1 por pulsos de luz.',
        },
        {
          rotulo: 'Sinalização — Sem fio (Wireless)',
          texto: 'Define os bits 0 e 1 por modulação de ondas eletromagnéticas (rádio / micro-ondas).',
        },
      ],
    },
  ],
  practiceQuestions: questoes4_1,
};
