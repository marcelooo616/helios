import type { LessonSection } from '../../types/course';
import { questoes3_1 } from './questoes/q3_1';

export const secao3_1: LessonSection = {
  id: 'mod3-sec1',
  numero: '3.1',
  titulo: 'As Regras da Comunicação',
  tempoLeituraMin: 6,
  palavrasChave: [
    'protocolos',
    'codificacao',
    'encapsulamento',
    'segmentacao',
    'temporizacao',
    'controle de fluxo',
    'timeout',
    'metodo de acesso',
    'unicast',
    'multicast',
    'broadcast',
  ],
  resumoCurto:
    'Elementos básicos da comunicação, requisitos fundamentais dos protocolos e opções de entrega (Unicast, Multicast e Broadcast).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Toda comunicação em rede exige três elementos básicos: remetente (origem), receptor (destino) e meio físico (canal). Os protocolos são o conjunto de regras que garantem que dispositivos de fabricantes diferentes consigam se comunicar.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Requisitos Fundamentais dos Protocolos',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Codificação',
          texto:
            'Converte a mensagem em sinais adequados ao meio (pulsos elétricos no cobre, pulsos de luz na fibra óptica ou micro-ondas/radiofrequência no wireless).',
        },
        {
          rotulo: 'Formatação e Encapsulamento',
          texto:
            'Define a estrutura do cabeçalho (metadados como origem e destino) e coloca uma mensagem dentro de outra (como uma carta dentro de um envelope).',
        },
        {
          rotulo: 'Tamanho da Mensagem (Segmentação)',
          texto:
            'Divide arquivos grandes em partes menores para evitar ocupar toda a rede e impedir a perda total em caso de erro.',
        },
        {
          rotulo: 'Temporização — Controle de fluxo',
          texto: 'Gerencia a taxa de transmissão de dados.',
        },
        {
          rotulo: 'Temporização — Tempo limite de resposta (timeout)',
          texto: 'Define quanto tempo aguardar uma confirmação de entrega.',
        },
        {
          rotulo: 'Temporização — Método de acesso',
          texto: 'Define quem pode transmitir no meio compartilhado para evitar colisões.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Opções de Entrega de Mensagens',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo entre Unicast, Multicast e Broadcast',
      cabecalhos: ['Tipo', 'Relação', 'Analogia / Comportamento'],
      linhas: [
        [
          'Unicast',
          '1 para 1',
          'Comunicação direta entre um remetente e um único destinatário (ex.: ligação telefônica).',
        ],
        [
          'Multicast',
          '1 para vários (grupo)',
          'Entrega apenas para hosts interessados/inscritos (ex.: estação de rádio sintonizada).',
        ],
        [
          'Broadcast',
          '1 para todos',
          'Entrega para todos os dispositivos da rede local (ex.: professor falando para toda a sala).',
        ],
      ],
    },
  ],
  practiceQuestions: questoes3_1,
};
