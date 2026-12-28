import type { CesgranrioQuestion } from '../../../types/course';

export const questoes5_4: CesgranrioQuestion[] = [
  {
    id: 'q5_4_1',
    topicTag: 'Sistema Hexadecimal, IPv6 e Endereços MAC',
    sectionId: 'mod5-sec4',
    difficulty: 'Fácil',
    statement:
      'Ao inspecionar a configuração de uma interface de rede moderna, o analista observa o uso de dígitos de 0 a 9 combinados com letras de A a F.\n\nNo sistema de numeração hexadecimal (base 16), cada dígito individual representa exatamente:',
    options: [
      {
        letter: 'A',
        text: '2 bits binários (0 a 3 em decimal).',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: '2 bits representam apenas 4 combinações, insuficientes para a base 16.',
      },
      {
        letter: 'B',
        text: '3 bits binários (0 a 7 em decimal).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: '3 bits correspondem à base octal (0 a 7), não à base hexadecimal.',
      },
      {
        letter: 'C',
        text: '4 bits binários (0 a 15 em decimal).',
      },
      {
        letter: 'D',
        text: '8 bits binários (0 a 255 em decimal).',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: '8 bits (1 byte) exigem 2 dígitos hexadecimais, e não apenas 1.',
      },
      {
        letter: 'E',
        text: '16 bits binários (um hexteto inteiro).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Um hexteto de 16 bits é formado por 4 dígitos hexadecimais.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Como 2^4 = 16, cada dígito hexadecimal (de 0 a F) representa exatamente 4 bits binários, cobrindo os valores decimais de 0 a 15.',
  },
  {
    id: 'q5_4_2',
    topicTag: 'Sistema Hexadecimal, IPv6 e Endereços MAC',
    sectionId: 'mod5-sec4',
    difficulty: 'Média',
    statement:
      'Um engenheiro de redes está documentando os requisitos de endereçamento lógico para uma implantação IPv6 corporativa.\n\nConsiderando o comprimento total de 128 bits do IPv6, o número total de dígitos hexadecimais e a quantidade de hextetos (grupos de 16 bits) são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '16 dígitos hexadecimais e 4 hextetos.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Divide 128 por 8 em vez de dividir por 4 bits por dígito hexadecimal.',
      },
      {
        letter: 'B',
        text: '12 dígitos hexadecimais e 6 hextetos.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: '12 dígitos hexadecimais correspondem ao tamanho de um endereço MAC (48 bits).',
      },
      {
        letter: 'C',
        text: '32 dígitos hexadecimais e 16 hextetos.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta os 32 dígitos hexadecimais, mas confunde bytes (16) com hextetos (8).',
      },
      {
        letter: 'D',
        text: '128 dígitos hexadecimais e 8 hextetos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Confunde a quantidade de bits (128) com a quantidade de dígitos hexadecimais.',
      },
      {
        letter: 'E',
        text: '32 dígitos hexadecimais e 8 hextetos.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Como cada dígito hexadecimal equivale a 4 bits, 128 ÷ 4 = 32 dígitos hexadecimais, agrupados em 8 hextetos de 4 dígitos (16 bits cada).',
  },
  {
    id: 'q5_4_3',
    topicTag: 'Sistema Hexadecimal, IPv6 e Endereços MAC',
    sectionId: 'mod5-sec4',
    difficulty: 'Média',
    statement:
      'No inventário de hardware de uma refinaria, os endereços físicos (MAC) das placas de rede são registrados em notação hexadecimal com 12 dígitos.\n\nConsiderando que cada letra de A a F tem valor decimal específico, assinale a afirmação **INCORRETA**.',
    options: [
      {
        letter: 'A',
        text: 'O endereço MAC completo possui 64 bits porque cada caractere vale 8 bits.',
      },
      {
        letter: 'B',
        text: 'O dígito hexadecimal A equivale ao valor decimal 10 e ao binário 1010.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta: A é o décimo primeiro símbolo (valor 10 = 8+2 = 1010).',
      },
      {
        letter: 'C',
        text: 'O dígito hexadecimal F equivale ao valor decimal 15 e ao binário 1111.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Afirmação correta: F é o maior dígito hexadecimal (8+4+2+1 = 15).',
      },
      {
        letter: 'D',
        text: 'Um par de dígitos hexadecimais representa exatamente 1 byte (8 bits).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Afirmação correta: 2 dígitos × 4 bits cada = 8 bits = 1 byte.',
      },
      {
        letter: 'E',
        text: 'Em 12 dígitos hexadecimais, o endereço MAC totaliza exatamente 48 bits.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Afirmação correta: 12 dígitos × 4 bits = 48 bits (6 bytes).',
      },
    ],
    correctLetter: 'A',
    justification:
      'A afirmação é INCORRETA: cada dígito hexadecimal vale 4 bits (não 8), de modo que um endereço MAC de 12 dígitos possui 48 bits (6 bytes), e não 64 bits.',
  },
];
