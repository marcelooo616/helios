import type { CesgranrioQuestion } from '../../../types/course';

export const questoes4_2: CesgranrioQuestion[] = [
  {
    id: 'q4_2_1',
    topicTag: 'Métricas de Desempenho',
    sectionId: 'mod4-sec2',
    difficulty: 'Fácil',
    statement:
      'Em uma auditoria de desempenho de rede, a equipe precisa medir a quantidade de **dados realmente úteis** entregues à aplicação em um determinado intervalo de tempo, já descontando cabeçalhos, controle de sessão e retransmissões.\n\nA métrica que corresponde exatamente a essa medição é:',
    options: [
      {
        letter: 'A',
        text: 'Goodput.',
      },
      {
        letter: 'B',
        text: 'Bandwidth.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Bandwidth (largura de banda) é a capacidade teórica máxima do meio.',
      },
      {
        letter: 'C',
        text: 'Latência.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Latência mede o tempo de atraso na viagem dos dados, não o volume útil.',
      },
      {
        letter: 'D',
        text: 'Throughput.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Throughput mede o volume real transferido, mas ainda inclui o overhead de protocolos.',
      },
      {
        letter: 'E',
        text: 'Crosstalk.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Crosstalk é interferência entre pares de fios de cobre, não métrica de volume útil.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Goodput representa a taxa de transferência de dados úteis (Throughput menos o overhead de cabeçalhos, sessões e retransmissões).',
  },
  {
    id: 'q4_2_2',
    topicTag: 'Métricas de Desempenho',
    sectionId: 'mod4-sec2',
    difficulty: 'Média',
    statement:
      'Um fluxo de dados percorre três segmentos consecutivos de rede com capacidades respectivas de 1 Gbps, 100 Mbps e 10 Mbps até alcançar o servidor de destino.\n\nConsiderando o comportamento da taxa de transferência (**Throughput**), é correto afirmar que:',
    options: [
      {
        letter: 'A',
        text: 'Será igual à média aritmética dos três segmentos (370 Mbps).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'O throughput não é calculado pela média dos enlaces, mas limitado pelo menor deles.',
      },
      {
        letter: 'B',
        text: 'Alcançará 1 Gbps caso o servidor utilize placa de rede Gigabit.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A placa do servidor não elimina o gargalo físico de 10 Mbps no trajeto.',
      },
      {
        letter: 'C',
        text: 'Superará 100 Mbps se não houver retransmissões TCP no caminho.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Mesmo sem retransmissões, o limite físico do enlace mais lento não pode ser ultrapassado.',
      },
      {
        letter: 'D',
        text: 'Será somada entre os enlaces, totalizando 1,11 Gbps de capacidade.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Enlaces em série não somam suas larguras de banda.',
      },
      {
        letter: 'E',
        text: 'Não poderá ultrapassar 10 Mbps devido ao enlace mais lento do trajeto.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A taxa de transferência real (Throughput) nunca pode ser maior do que o segmento de rede mais lento (gargalo) ao longo do caminho.',
  },
  {
    id: 'q4_2_3',
    topicTag: 'Métricas de Desempenho',
    sectionId: 'mod4-sec2',
    difficulty: 'Difícil',
    statement:
      'Durante um teste em um enlace corporativo, registrou-se uma taxa de transferência efetiva (**Throughput**) de 80 Mbps, porém o monitoramento indicou 12 Mbps consumidos por encapsulamento, estabelecimento de sessão e retransmissões.\n\nCom base nesses valores, o **Goodput** obtido e a unidade padrão de largura de banda são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '92 Mbps e bytes por segundo (Bps).',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Soma o overhead em vez de subtrair e troca bits por bytes.',
      },
      {
        letter: 'B',
        text: '68 Mbps e bits por segundo (bps).',
      },
      {
        letter: 'C',
        text: '80 Mbps e bits por segundo (bps).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta a unidade (bps), mas ignora a subtração do overhead de 12 Mbps.',
      },
      {
        letter: 'D',
        text: '68 MB/s e bytes por segundo (Bps).',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Acerta o valor numérico (68), mas troca megabits (Mbps) por megabytes (MB/s).',
      },
      {
        letter: 'E',
        text: '12 Mbps e pacotes por segundo (pps).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Confunde o valor do overhead com o Goodput e erra a unidade de banda.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Goodput = Throughput (80 Mbps) - Overhead (12 Mbps) = 68 Mbps, sendo a largura de banda medida em bits por segundo (bps).',
  },
];
