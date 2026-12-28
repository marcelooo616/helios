import type { CesgranrioQuestion } from '../../../types/course';

export const questoes4_1: CesgranrioQuestion[] = [
  {
    id: 'q4_1_1',
    topicTag: 'Propósito e Características da Camada Física',
    sectionId: 'mod4-sec1',
    difficulty: 'Fácil',
    statement:
      'Na etapa final do encapsulamento na origem, a Camada Física recebe a PDU proveniente da Camada de Enlace de Dados e a prepara para transmissão no meio.\n\nNesse processo, a unidade recebida e o formato convertido para o transporte físico são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'Segmento e pacote IP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Segmento pertence à Camada de Transporte e pacote à Camada de Rede.',
      },
      {
        letter: 'B',
        text: 'Pacote e quadro Ethernet.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Descreve a transição da Camada 3 para a Camada 2, antes da Camada Física.',
      },
      {
        letter: 'C',
        text: 'Quadro e fluxo de bits.',
      },
      {
        letter: 'D',
        text: 'Dados e segmento TCP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Descreve a transição da Camada de Aplicação para a Camada de Transporte.',
      },
      {
        letter: 'E',
        text: 'Bits e quadro Ethernet.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte a direção: bits para quadro ocorre no desencapsulamento no destino.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A Camada Física recebe o quadro da Camada de Enlace de Dados e o codifica em um fluxo de bits para transmissão no meio.',
  },
  {
    id: 'q4_1_2',
    topicTag: 'Propósito e Características da Camada Física',
    sectionId: 'mod4-sec1',
    difficulty: 'Média',
    statement:
      'Na Camada Física, os padrões de hardware, conectores e sinalização são definidos por organizações de engenharia, enquanto as camadas superiores implementadas em software seguem outra entidade.\n\nAs organizações responsáveis pelos padrões da **Camada Física** e pelas **camadas superiores em software** são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'IETF; EIA, TIA e IEEE.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte as atribuições: o IETF regula software/TCP-IP e EIA/TIA/IEEE regulam a Camada Física.',
      },
      {
        letter: 'B',
        text: 'EIA, TIA e IEEE; IETF.',
      },
      {
        letter: 'C',
        text: 'ICANN e IANA; IEEE.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'ICANN/IANA alocam IPs e domínios, não padronizam circuitos físicos.',
      },
      {
        letter: 'D',
        text: 'Apenas a IETF; apenas a TIA.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A IETF não padroniza hardware físico e a TIA não regula protocolos de aplicação.',
      },
      {
        letter: 'E',
        text: 'ISOC e IAB; EIA e TIA.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'ISOC e IAB atuam na governança geral da Internet, não em circuitos físicos.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Por envolver hardware, cabos e circuitos, a Camada Física é regida por EIA, TIA e IEEE; as camadas superiores em software são regidas pelo IETF.',
  },
  {
    id: 'q4_1_3',
    topicTag: 'Propósito e Características da Camada Física',
    sectionId: 'mod4-sec1',
    difficulty: 'Média',
    statement:
      'Um técnico analisa um esquema clássico de codificação da Camada Física no qual cada bit é representado pela inversão de tensão elétrica exatamente no meio do período de sinal.\n\nEsse esquema é conhecido como codificação **Manchester** (convenção IEEE 802.3), na qual a transição de tensão de alta para baixa e de baixa para alta representam, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'Bit 1 e bit 0.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte a polaridade da convenção descrita para os bits 0 e 1.',
      },
      {
        letter: 'B',
        text: 'Bit 0 e ausência de sinal.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o bit 0 na transição alta para baixa, mas erra a representação do bit 1.',
      },
      {
        letter: 'C',
        text: 'Pulso óptico e onda de rádio.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Confunde esquema de codificação elétrica com tipos de sinalização de outros meios.',
      },
      {
        letter: 'D',
        text: 'Bit 0 e bit 1.',
      },
      {
        letter: 'E',
        text: 'Início de quadro e erro de CRC.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Delimitação de quadro e CRC são funções da Camada de Enlace, não da codificação Manchester.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Na codificação Manchester apresentada, a transição de alta para baixa tensão no meio do período representa o bit 0, e de baixa para alta representa o bit 1.',
  },
];
