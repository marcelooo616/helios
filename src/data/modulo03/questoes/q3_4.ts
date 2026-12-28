import type { CesgranrioQuestion } from '../../../types/course';

export const questoes3_4: CesgranrioQuestion[] = [
  {
    id: 'q3_4_1',
    topicTag: 'Modelos de Referência (OSI vs. TCP/IP)',
    sectionId: 'mod3-sec4',
    difficulty: 'Fácil',
    statement:
      'Ao comparar o Modelo OSI (7 camadas) com o Modelo TCP/IP (4 camadas), quais camadas do Modelo OSI têm suas funções agrupadas na camada de **Aplicação** do TCP/IP?',
    options: [
      {
        letter: 'A',
        text: 'Física, Enlace de Dados e Rede.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Física e Enlace correspondem a Acesso à Rede; Rede corresponde a Internet.',
      },
      {
        letter: 'B',
        text: 'Transporte, Rede e Enlace de Dados.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Transporte e Rede possuem correspondência direta no TCP/IP.',
      },
      {
        letter: 'C',
        text: 'Aplicação, Apresentação e Sessão.',
      },
      {
        letter: 'D',
        text: 'Sessão, Transporte e Rede.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Apenas Sessão entra em Aplicação; Transporte e Rede ficam separadas.',
      },
      {
        letter: 'E',
        text: 'Aplicação e Transporte apenas.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Transporte não é agrupada em Aplicação no modelo TCP/IP.',
      },
    ],
    correctLetter: 'C',
    justification:
      'As camadas 7 (Aplicação), 6 (Apresentação) e 5 (Sessão) do Modelo OSI correspondem conjuntamente à camada de Aplicação do TCP/IP.',
  },
  {
    id: 'q3_4_2',
    topicTag: 'Modelos de Referência (OSI vs. TCP/IP)',
    sectionId: 'mod3-sec4',
    difficulty: 'Média',
    statement:
      'No Modelo OSI, cada camada possui funções bem delimitadas na entrega das mensagens pela rede.\n\nA camada responsável pelo endereçamento lógico (IP) e pela entrega desde a origem até o destino final é a camada de:',
    options: [
      {
        letter: 'A',
        text: 'Enlace de Dados (Camada 2).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A Camada 2 cuida do encaminhamento local (NIC a NIC) no mesmo segmento.',
      },
      {
        letter: 'B',
        text: 'Transporte (Camada 4).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'A Camada 4 cuida de confiabilidade, controle de fluxo e segmentação.',
      },
      {
        letter: 'C',
        text: 'Sessão (Camada 5).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'A Camada 5 controla o diálogo e conexões entre aplicações.',
      },
      {
        letter: 'D',
        text: 'Rede (Camada 3).',
      },
      {
        letter: 'E',
        text: 'Física (Camada 1).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A Camada 1 transmite bits pelo meio físico.',
      },
    ],
    correctLetter: 'D',
    justification:
      'A Camada 3 (Rede no OSI / Internet no TCP/IP) realiza o endereçamento lógico (IP) e a entrega ponta a ponta.',
  },
  {
    id: 'q3_4_3',
    topicTag: 'Modelos de Referência (OSI vs. TCP/IP)',
    sectionId: 'mod3-sec4',
    difficulty: 'Fácil',
    statement:
      'Uma das principais vantagens técnicas de estruturar protocolos de rede em modelos de camadas é:',
    options: [
      {
        letter: 'A',
        text: 'Permitir atualizar protocolos de uma camada sem exigir mudanças nas demais.',
      },
      {
        letter: 'B',
        text: 'Exigir que roteadores e switches utilizem hardware do mesmo fabricante.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Modelos em camadas promovem interoperabilidade entre fabricantes diferentes.',
      },
      {
        letter: 'C',
        text: 'Eliminar cabeçalhos de controle adicionados durante o encapsulamento.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Cada camada adiciona seu próprio cabeçalho no encapsulamento.',
      },
      {
        letter: 'D',
        text: 'Substituir a pilha TCP/IP em produção pela implementação pura do OSI.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O OSI é conceitual; o TCP/IP é o modelo implementado nos equipamentos reais.',
      },
      {
        letter: 'E',
        text: 'Obrigar a reescrita do HTTP sempre que surgir um novo meio físico.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O modelo em camadas garante exatamente o oposto: independência entre camadas.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A divisão em camadas garante independência tecnológica: evoluções em uma camada não impactam os protocolos das outras.',
  },
];
