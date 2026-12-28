import type { CesgranrioQuestion } from '../../../types/course';

export const questoes7_1: CesgranrioQuestion[] = [
  {
    id: 'q7_1_1',
    topicTag: 'Quadro Ethernet e Padrão IEEE 802.3',
    sectionId: 'mod7-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante a padronização da infraestrutura de uma LAN corporativa, o analista revisou as especificações das duas subcamadas da camada de enlace no modelo IEEE.\n\nA relação correta entre subcamada e padrão IEEE para redes Ethernet é:',
    options: [
      {
        letter: 'A',
        text: 'LLC definida pelo IEEE 802.3 e MAC definida pelo IEEE 802.2.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Os padrões estão invertidos: IEEE 802.2 especifica a subcamada LLC, enquanto IEEE 802.3 especifica a subcamada MAC.',
      },
      {
        letter: 'B',
        text: 'LLC definida pelo IEEE 802.2 e MAC definida pelo IEEE 802.3.',
      },
      {
        letter: 'C',
        text: 'LLC definida pelo IEEE 802.11 e MAC definida pelo IEEE 802.3.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O padrão IEEE 802.11 trata de redes sem fio (Wi-Fi), e não da subcamada LLC utilizada sobre Ethernet.',
      },
      {
        letter: 'D',
        text: 'LLC definida pelo IEEE 802.2 e MAC definida pelo IEEE 802.1Q.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A associação da subcamada LLC ao IEEE 802.2 está correta, mas o IEEE 802.1Q define marcação de VLANs, não a subcamada MAC Ethernet.',
      },
      {
        letter: 'E',
        text: 'LLC definida pelo IEEE 802.3 e MAC definida pelo IEEE 802.1D.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O IEEE 802.3 corresponde à subcamada MAC, e o IEEE 802.1D especifica o protocolo Spanning Tree (STP), não o controle de acesso ao meio Ethernet.',
      },
    ],
    correctLetter: 'B',
    justification:
      'No padrão IEEE, a camada de enlace divide-se em LLC (IEEE 802.2), responsável pela interface com a camada de rede, e MAC (IEEE 802.3), que define encapsulamento, endereçamento físico e acesso ao meio Ethernet.',
  },
  {
    id: 'q7_1_2',
    topicTag: 'Quadro Ethernet e Padrão IEEE 802.3',
    sectionId: 'mod7-sec1',
    difficulty: 'Média',
    statement:
      'Ao analisar capturas de tráfego em um segmento Ethernet, um engenheiro de redes precisa contabilizar corretamente o tamanho oficial de um quadro IEEE 802.3 padrão sem tag VLAN.\n\nConsiderando os limites mínimo e máximo do quadro, é correto afirmar que:',
    options: [
      {
        letter: 'A',
        text: 'O mínimo é 46 bytes e o máximo é 1.500 bytes, incluindo o Preâmbulo e o SFD.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Os valores de 46 e 1.500 bytes correspondem apenas ao campo de dados (payload), não ao quadro inteiro, e não incluem Preâmbulo nem SFD.',
      },
      {
        letter: 'B',
        text: 'O mínimo é 64 bytes e o máximo é 1.518 bytes, incluindo Preâmbulo e SFD.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Os limites de 64 e 1.518 bytes estão corretos, mas a contagem oficial não inclui os 8 bytes de Preâmbulo e SFD.',
      },
      {
        letter: 'C',
        text: 'O mínimo é 72 bytes e o máximo é 1.526 bytes, medidos do MAC de destino ao FCS.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Os valores 72 e 1.526 somam os 8 bytes de Preâmbulo e SFD ao quadro; a medição do MAC de destino até o FCS resulta em 64 e 1.518 bytes.',
      },
      {
        letter: 'D',
        text: 'O mínimo é 64 bytes e o máximo é 1.518 bytes, medidos do MAC de destino ao FCS.',
      },
      {
        letter: 'E',
        text: 'O mínimo é 64 bytes e o máximo é 1.522 bytes, sem uso de preenchimento ou FCS.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O limite de 1.522 bytes refere-se a quadros com tag VLAN IEEE 802.1Q, e o quadro Ethernet sempre utiliza FCS e padding quando o payload é menor que 46 bytes.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Sem Preâmbulo (7 bytes) e SFD (1 byte), o cabeçalho fixo mais trailer totaliza 18 bytes (6 + 6 + 2 + 4). Somado ao payload mínimo de 46 bytes, tem-se 64 bytes; somado ao máximo de 1.500 bytes, tem-se 1.518 bytes.',
  },
  {
    id: 'q7_1_3',
    topicTag: 'Quadro Ethernet e Padrão IEEE 802.3',
    sectionId: 'mod7-sec1',
    difficulty: 'Difícil',
    statement:
      'Um analista investiga alertas de desempenho em uma LAN comutada corporativa composta por switches modernos operando em modo full-duplex.\n\nAnalise as afirmativas técnicas sobre operação Ethernet:\n\nI — Switches modernos em full-duplex dispensam o protocolo CSMA/CD porque envio e recepção ocorrem simultaneamente sem colisões.\nII — Quadros Ethernet recebidos com menos de 64 bytes são tratados como fragmentos de colisão e descartados pelas interfaces.\nIII — O campo FCS realiza a sincronização de clock inicial antes da leitura do endereço MAC de destino.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I e II, apenas.',
      },
      {
        letter: 'B',
        text: 'I e III, apenas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O item III está incorreto porque o sincronismo inicial de clock cabe ao Preâmbulo (e o início do quadro ao SFD), não ao FCS.',
      },
      {
        letter: 'C',
        text: 'II e III, apenas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O item III confunde FCS (verificação de erros via CRC) com Preâmbulo, enquanto o item I está correto.',
      },
      {
        letter: 'D',
        text: 'I, apenas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Reduz indevidamente a resposta correta ao excluir o item II, que descreve corretamente o descarte de quadros runts menores que 64 bytes.',
      },
      {
        letter: 'E',
        text: 'I, II e III.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Considera erroneamente o item III verdadeiro; o FCS fica ao final do quadro para detecção de erros por CRC, sem função de sincronismo de clock.',
      },
    ],
    correctLetter: 'A',
    justification:
      'As afirmativas I e II estão corretas: full-duplex em switches elimina colisões e dispensa CSMA/CD, e quadros abaixo de 64 bytes (runts) são descartados. A III está errada porque quem sincroniza o clock é o Preâmbulo.',
  },
];
