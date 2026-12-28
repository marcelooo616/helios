import type { CesgranrioQuestion } from '../../../types/course';

export const questoes5_5: CesgranrioQuestion[] = [
  {
    id: 'q5_5_1',
    topicTag: 'Conversões entre Decimal, Binário e Hexadecimal',
    sectionId: 'mod5-sec5',
    difficulty: 'Fácil',
    statement:
      'Ao ler um campo de cabeçalho de protocolo em uma captura de pacotes, um analista identificou o byte representado em hexadecimal como D2.\n\nUsando o método da ponte binária em blocos de 4 bits, o valor decimal equivalente a D2 é:',
    options: [
      {
        letter: 'A',
        text: '202, pois 1100 0010 equivale a 192 + 10.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: '1100 corresponde à letra C (12), e não à letra D (13).',
      },
      {
        letter: 'B',
        text: '210, pois 1101 0010 equivale a 128 + 64 + 16 + 2.',
      },
      {
        letter: 'C',
        text: '212, pois 1101 0100 equivale a 128 + 64 + 16 + 4.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Converte o dígito 2 incorretamente para 0100 (4) em vez de 0010 (2).',
      },
      {
        letter: 'D',
        text: '226, pois 1110 0010 equivale a 128 + 64 + 32 + 2.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: '1110 corresponde à letra E (14), e não à letra D (13).',
      },
      {
        letter: 'E',
        text: '132, pois une diretamente os valores 13 e 2.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Concatena os dígitos em base 10 em vez de converter os blocos de 4 bits.',
      },
    ],
    correctLetter: 'B',
    justification:
      'D = 13 (1101) e 2 = 0010. Juntando em 8 bits obtém-se 11010010, que na tabela posicional soma 128 + 64 + 16 + 2 = 210.',
  },
  {
    id: 'q5_5_2',
    topicTag: 'Conversões entre Decimal, Binário e Hexadecimal',
    sectionId: 'mod5-sec5',
    difficulty: 'Média',
    statement:
      'Um roteador registra o segundo octeto decimal do endereço privado 192.168.1.1 em um dump hexadecimal de memória.\n\nConvertendo o decimal 168 para binário de 8 bits e agrupando em dois blocos de 4 bits, obtém-se o hexadecimal:',
    options: [
      {
        letter: 'A',
        text: '98',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: '98 em hex equivale a 1001 1000 = 128+16+8 = 152 em decimal.',
      },
      {
        letter: 'B',
        text: 'B8',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'B8 em hex equivale a 1011 1000 = 128+32+16+8 = 184 em decimal.',
      },
      {
        letter: 'C',
        text: '8A',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte a ordem dos blocos de 4 bits (1000 1010 = 138 em decimal).',
      },
      {
        letter: 'D',
        text: 'A8',
      },
      {
        letter: 'E',
        text: 'C8',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'C8 em hex equivale a 1100 1000 = 128+64+8 = 200 em decimal.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Em binário, 168 = 10101000. Dividindo em dois blocos de 4 bits: 1010 = 10 (A) e 1000 = 8, resultando em A8.',
  },
  {
    id: 'q5_5_3',
    topicTag: 'Conversões entre Decimal, Binário e Hexadecimal',
    sectionId: 'mod5-sec5',
    difficulty: 'Difícil',
    statement:
      'Um analista revisa a seguinte lista de conversões entre hexadecimal e decimal encontradas na documentação de um firewall:\n\nI — 0x10 equivale a 10 em decimal.\nII — 0x0A equivale a 10 em decimal.\nIII — 0xFF equivale a 255 em decimal.\nIV — 0xC0 equivale a 192 em decimal.\n\nEstão corretas **APENAS** as afirmações:',
    options: [
      {
        letter: 'A',
        text: 'I e III.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Inclui I, que é falsa (0x10 vale 16 em decimal), e omite II e IV.',
      },
      {
        letter: 'B',
        text: 'I, II e IV.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Inclui a armadilha clássica I (0x10 = 16) e omite III (0xFF = 255).',
      },
      {
        letter: 'C',
        text: 'II, III e IV.',
      },
      {
        letter: 'D',
        text: 'I, III e IV.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Confunde 0x10 com o valor decimal 10 em vez de 0x0A.',
      },
      {
        letter: 'E',
        text: 'I, II, III e IV.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A afirmação I é falsa porque 0001 0000 em binário soma 16 em decimal.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Apenas II (0x0A = 10), III (0xFF = 1111 1111 = 255) e IV (0xC0 = 1100 0000 = 192) estão corretas. A afirmação I é falsa porque 0x10 equivale a 16 em decimal.',
  },
];
