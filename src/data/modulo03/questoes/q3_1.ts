import type { CesgranrioQuestion } from '../../../types/course';

export const questoes3_1: CesgranrioQuestion[] = [
  {
    id: 'q3_1_1',
    topicTag: 'As Regras da Comunicação',
    sectionId: 'mod3-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante o diagnóstico de uma falha de comunicação em rede, um analista revisa os requisitos fundamentais dos protocolos.\n\nO requisito responsável por converter a mensagem em pulsos elétricos, pulsos de luz ou ondas de rádio conforme o meio físico utilizado é a:',
    options: [
      {
        letter: 'A',
        text: 'Segmentação.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Segmentação divide mensagens grandes em partes menores, não converte em sinais físicos.',
      },
      {
        letter: 'B',
        text: 'Codificação.',
      },
      {
        letter: 'C',
        text: 'Multiplexação.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Multiplexação intercala fluxos de diferentes aplicações no mesmo meio, sem converter bits em sinais físicos.',
      },
      {
        letter: 'D',
        text: 'Temporização.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Temporização é um requisito dos protocolos, mas regula ritmo, timeout e método de acesso ao meio.',
      },
      {
        letter: 'E',
        text: 'Encapsulamento.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Encapsulamento adiciona cabeçalhos antes do envio, mas não realiza a conversão final em sinais físicos.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A codificação converte a mensagem em sinais adequados ao meio físico (pulsos elétricos no cobre, luz na fibra ou ondas no wireless).',
  },
  {
    id: 'q3_1_2',
    topicTag: 'As Regras da Comunicação',
    sectionId: 'mod3-sec1',
    difficulty: 'Média',
    statement:
      'Em uma rede corporativa, um servidor envia uma atualização simultaneamente apenas para um grupo específico de estações inscritas nesse serviço, sem atingir os demais computadores da LAN.\n\nEssa opção de entrega de mensagem é classificada como:',
    options: [
      {
        letter: 'A',
        text: 'Unicast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Unicast é comunicação um para um (origem para um único destino).',
      },
      {
        letter: 'B',
        text: 'Broadcast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Broadcast entrega a mensagem para todos os dispositivos da rede local.',
      },
      {
        letter: 'C',
        text: 'Anycast.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Anycast não faz parte das três opções básicas abordadas (unicast, multicast e broadcast).',
      },
      {
        letter: 'D',
        text: 'Multicast.',
      },
      {
        letter: 'E',
        text: 'Simplex.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Simplex refere-se à direção do fluxo físico, não ao escopo de destinatários.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Multicast realiza entrega um-para-vários, atingindo exclusivamente o grupo de hosts interessados/inscritos.',
  },
  {
    id: 'q3_1_3',
    topicTag: 'As Regras da Comunicação',
    sectionId: 'mod3-sec1',
    difficulty: 'Média',
    statement:
      'Em uma rede corporativa com enlaces compartilhados, a temporização das mensagens evita sobrecarga no receptor e colisões no meio.\n\nSão aspectos diretamente regidos pela temporização da comunicação, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'Controle de fluxo para regular a taxa de transmissão dos dados.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta sobre temporização: o controle de fluxo gerencia a taxa de envio.',
      },
      {
        letter: 'B',
        text: 'Tempo limite (timeout) de espera por confirmação de entrega.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta sobre temporização: o timeout define quanto tempo aguardar confirmação.',
      },
      {
        letter: 'C',
        text: 'Método de acesso para coordenar transmissões no meio comum.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta sobre temporização: o método de acesso ordena quem pode transmitir no meio.',
      },
      {
        letter: 'D',
        text: 'Negociação da velocidade de envio aceita pelo receptor final.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Afirmação correta sobre temporização: integra o controle de fluxo entre origem e destino.',
      },
      {
        letter: 'E',
        text: 'Conversão de endereços IP lógicos em endereços físicos MAC.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O mapeamento entre endereços IP e MAC pertence às funções de endereçamento (Camadas 3 e 2), não aos mecanismos de temporização.',
  },
];
