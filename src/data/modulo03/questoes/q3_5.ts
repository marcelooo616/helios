import type { CesgranrioQuestion } from '../../../types/course';

export const questoes3_5: CesgranrioQuestion[] = [
  {
    id: 'q3_5_1',
    topicTag: 'Encapsulamento, Desencapsulamento e PDUs',
    sectionId: 'mod3-sec5',
    difficulty: 'Fácil',
    statement:
      'Durante o processo de encapsulamento (de cima para baixo na pilha de protocolos), cada camada cria ou recebe sua unidade de dados específica.\n\nA sequência correta das **PDUs** desde a camada de Aplicação até a camada Física é:',
    options: [
      {
        letter: 'A',
        text: 'Bits → Quadro → Pacote → Segmento → Dados.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Apresenta a ordem do desencapsulamento (de baixo para cima).',
      },
      {
        letter: 'B',
        text: 'Dados → Pacote → Segmento → Quadro → Bits.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Inverte Segmento (Transporte) com Pacote (Rede).',
      },
      {
        letter: 'C',
        text: 'Dados → Segmento → Quadro → Pacote → Bits.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Inverte Pacote (Rede) com Quadro (Enlace).',
      },
      {
        letter: 'D',
        text: 'Segmento → Dados → Pacote → Quadro → Bits.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Inverte Dados (Aplicação) com Segmento (Transporte).',
      },
      {
        letter: 'E',
        text: 'Dados → Segmento → Pacote → Quadro → Bits.',
      },
    ],
    correctLetter: 'E',
    justification:
      'No encapsulamento de cima para baixo, as PDUs são: Dados (Aplicação), Segmento (Transporte), Pacote (Rede), Quadro (Enlace) e Bits (Física).',
  },
  {
    id: 'q3_5_2',
    topicTag: 'Encapsulamento, Desencapsulamento e PDUs',
    sectionId: 'mod3-sec5',
    difficulty: 'Média',
    statement:
      'Em redes corporativas, múltiplos usuários executam aplicações diferentes simultaneamente sobre o mesmo enlace.\n\nA técnica que intercala segmentos de diversos fluxos no mesmo meio físico para otimizar a largura de banda é chamada de:',
    options: [
      {
        letter: 'A',
        text: 'Desencapsulamento.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Desencapsulamento é a remoção de cabeçalhos no destino.',
      },
      {
        letter: 'B',
        text: 'Multiplexação.',
      },
      {
        letter: 'C',
        text: 'Roteamento dinâmico.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Roteamento escolhe caminhos entre redes, não intercala fluxos no meio.',
      },
      {
        letter: 'D',
        text: 'Broadcast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Broadcast é envio para todos os hosts da rede local.',
      },
      {
        letter: 'E',
        text: 'Criptografia simétrica.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Criptografia protege confidencialidade, não compartilha banda entre fluxos.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A multiplexação intercala segmentos de diferentes fluxos de dados no mesmo meio físico simultaneamente, otimizando o uso da banda.',
  },
  {
    id: 'q3_5_3',
    topicTag: 'Encapsulamento, Desencapsulamento e PDUs',
    sectionId: 'mod3-sec5',
    difficulty: 'Difícil',
    statement:
      'Um servidor de arquivos recebe um fluxo contínuo de bits pela interface de rede após uma solicitação SMB enviada por uma estação cliente.\n\nConsiderando o processo de **desencapsulamento** executado no servidor de destino, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Ocorre de cima para baixo, inserindo cabeçalhos e trailers até a camada física.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Descreve o encapsulamento na origem, não o desencapsulamento.',
      },
      {
        letter: 'B',
        text: 'Remove somente o cabeçalho IP, preservando o cabeçalho Ethernet até a aplicação.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Cada camada remove seu próprio cabeçalho correspondente.',
      },
      {
        letter: 'C',
        text: 'Ocorre de baixo para cima, removendo cada cabeçalho até entregar os dados à aplicação.',
      },
      {
        letter: 'D',
        text: 'É concluído nos switches de Camada 2 antes de os dados alcançarem a placa de rede.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'O desencapsulamento completo ocorre no dispositivo de destino final.',
      },
      {
        letter: 'E',
        text: 'Dispensa os números de sequência do TCP para remontar os dados recebidos na ordem.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O TCP usa os rótulos de sequência para remontar os segmentos na ordem correta.',
      },
    ],
    correctLetter: 'C',
    justification:
      'No destino, o desencapsulamento ocorre de baixo para cima, removendo cada cabeçalho camada por camada até entregar os dados à aplicação.',
  },
];
