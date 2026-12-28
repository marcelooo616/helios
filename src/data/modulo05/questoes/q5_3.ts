import type { CesgranrioQuestion } from '../../../types/course';

export const questoes5_3: CesgranrioQuestion[] = [
  {
    id: 'q5_3_1',
    topicTag: 'Conversão entre Binário e Decimal (Endereços IPv4)',
    sectionId: 'mod5-sec3',
    difficulty: 'Fácil',
    statement:
      'Durante a análise de um pacote capturado em um roteador de borda, o técnico visualizou o seguinte endereço IPv4 em notação binária:\n\n11000000.10101000.00001011.00001010\n\nEsse endereço em notação decimal pontuada corresponde a:',
    options: [
      {
        letter: 'A',
        text: '192.168.10.11',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte os dois últimos octetos (00001011 = 11 e 00001010 = 10).',
      },
      {
        letter: 'B',
        text: '192.160.11.10',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Esquece de somar o bit 8 no segundo octeto (128+32 = 160 em vez de 168).',
      },
      {
        letter: 'C',
        text: '192.176.11.10',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Soma 16 em vez de 8 no segundo octeto (128+32+16 = 176).',
      },
      {
        letter: 'D',
        text: '192.168.11.10',
      },
      {
        letter: 'E',
        text: '192.168.13.10',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Calcula incorretamente 00001011 como 13 (8+4+1) em vez de 11 (8+2+1).',
      },
    ],
    correctLetter: 'D',
    justification:
      'Somando as posições ativas: 11000000 = 128+64 = 192; 10101000 = 128+32+8 = 168; 00001011 = 8+2+1 = 11; 00001010 = 8+2 = 10.',
  },
  {
    id: 'q5_3_2',
    topicTag: 'Conversão entre Binário e Decimal (Endereços IPv4)',
    sectionId: 'mod5-sec3',
    difficulty: 'Média',
    statement:
      'Um administrador precisa configurar uma lista de controle de acesso e necessita representar o segundo octeto do endereço 172.16.0.1 em binário de 8 bits.\n\nAplicando o método das subtrações sucessivas ao valor decimal 172, a sequência correta é:',
    options: [
      {
        letter: 'A',
        text: '10101100',
      },
      {
        letter: 'B',
        text: '10101010',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Representa 128+32+8+2 = 170, e não 172.',
      },
      {
        letter: 'C',
        text: '10110100',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Troca o peso 8 pelo peso 16, resultando em 128+32+16+4 = 180.',
      },
      {
        letter: 'D',
        text: '10100100',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Omite o bit de peso 8, resultando em 128+32+4 = 164.',
      },
      {
        letter: 'E',
        text: '11001100',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Ativa 64 no lugar de 32, resultando em 128+64+8+4 = 204.',
      },
    ],
    correctLetter: 'A',
    justification:
      '172 - 128 = 44 (bit 1); 44 < 64 (0); 44 - 32 = 12 (1); 12 < 16 (0); 12 - 8 = 4 (1); 4 - 4 = 0 (1); restam 0 e 0. Logo, 10101100.',
  },
  {
    id: 'q5_3_3',
    topicTag: 'Conversão entre Binário e Decimal (Endereços IPv4)',
    sectionId: 'mod5-sec3',
    difficulty: 'Difícil',
    statement:
      'Sem fazer a soma completa de todos os bits, um candidato quer eliminar rapidamente alternativas em uma questão que pede o equivalente decimal do octeto binário 10110101.\n\nUsando o atalho de paridade do bit menos significativo e validando a soma completa, o valor correto é:',
    options: [
      {
        letter: 'A',
        text: '180, pois é par devido ao bit mais significativo valer 128.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A paridade depende do bit menos significativo (2^0 = 1), não do MSB.',
      },
      {
        letter: 'B',
        text: '179, pois resulta da soma 128 + 32 + 16 + 2 + 1.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'O bit ativo está na posição 4, não na posição 2; 128+32+16+4+1 = 181.',
      },
      {
        letter: 'C',
        text: '182, pois o quarto bit a partir da direita soma valor 6.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Os pesos são potências de 2 (1, 2, 4, 8), não múltiplos de 2 ou 6.',
      },
      {
        letter: 'D',
        text: '188, pois os bits ativos estão nas posições 128, 32, 16, 8 e 4.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta 128, 32 e 16, mas ativa 8 em vez de 1 na extremidade direita.',
      },
      {
        letter: 'E',
        text: '181, pois é ímpar (LSB igual a 1) e soma 128 + 32 + 16 + 4 + 1.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Como apenas 2^0 = 1 é ímpar, qualquer octeto terminado em 1 representa um número ímpar. Somando os bits ativos: 128 + 32 + 16 + 4 + 1 = 181.',
  },
];
