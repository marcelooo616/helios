import type { CesgranrioQuestion } from '../../../types/course';

export const questoes5_2: CesgranrioQuestion[] = [
  {
    id: 'q5_2_1',
    topicTag: 'Notação Posicional e Tabela de Potências de 2',
    sectionId: 'mod5-sec2',
    difficulty: 'Fácil',
    statement:
      'Para realizar conversões de endereços IPv4 sem calculadora durante uma prova, o analista monta no rascunho a tabela de valores posicionais de um octeto binário de 8 bits.\n\nDa esquerda (MSB) para a direita (LSB), os valores corretos dessas 8 posições são:',
    options: [
      {
        letter: 'A',
        text: '1, 2, 4, 8, 16, 32, 64, 128.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Apresenta a ordem invertida (da direita para a esquerda, do LSB ao MSB).',
      },
      {
        letter: 'B',
        text: '256, 128, 64, 32, 16, 8, 4, 2.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Começa em 2^8 (256) e omite 2^0 (1), deslocando todas as posições.',
      },
      {
        letter: 'C',
        text: '128, 64, 32, 16, 8, 4, 2, 1.',
      },
      {
        letter: 'D',
        text: '128, 64, 32, 16, 8, 4, 2, 0.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Trata 2^0 incorretamente como 0 em vez de 1.',
      },
      {
        letter: 'E',
        text: '100, 80, 60, 40, 20, 10, 5, 1.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Não segue a progressão de potências de 2 (dobrar da direita para a esquerda).',
      },
    ],
    correctLetter: 'C',
    justification:
      'Um octeto cobre de 2^7 até 2^0, resultando na sequência 128, 64, 32, 16, 8, 4, 2 e 1 da esquerda (MSB) para a direita (LSB).',
  },
  {
    id: 'q5_2_2',
    topicTag: 'Notação Posicional e Tabela de Potências de 2',
    sectionId: 'mod5-sec2',
    difficulty: 'Média',
    statement:
      'Na revisão de fundamentos matemáticos para análise de protocolos, um instrutor compara a notação posicional decimal do número 1234 com a notação posicional binária.\n\nConsiderando as regras de potenciação com expoentes zero e um, assinale a afirmação correta.',
    options: [
      {
        letter: 'A',
        text: 'A expressão 2^0 resulta em 0, pois qualquer número elevado a zero se anula.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Todo número diferente de zero elevado ao expoente 0 vale 1.',
      },
      {
        letter: 'B',
        text: 'Na base 10, o dígito 2 no número 1234 ocupa a posição de valor 10^3 (milhar).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'No número 1234, o 2 está na centena (10^2 = 100); quem está em 10^3 é o 1.',
      },
      {
        letter: 'C',
        text: 'A expressão 10^1 equivale a 1, mantendo o valor da casa das unidades.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Qualquer base elevada ao expoente 1 resulta nela mesma (10^1 = 10).',
      },
      {
        letter: 'D',
        text: 'Em sistemas posicionais, o expoente cresce da esquerda para a direita.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Os expoentes começam em 0 na direita e crescem para a esquerda.',
      },
      {
        letter: 'E',
        text: 'Tanto 10^0 quanto 2^0 resultam em 1, enquanto 10^1 e 2^1 valem a própria base.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Pelas regras de potenciação, qualquer base não nula elevada a 0 vale 1 e elevada a 1 resulta nela mesma, valendo tanto na base 10 quanto na base 2.',
  },
  {
    id: 'q5_2_3',
    topicTag: 'Notação Posicional e Tabela de Potências de 2',
    sectionId: 'mod5-sec2',
    difficulty: 'Difícil',
    statement:
      'Um analista avalia duas afirmações sobre a capacidade de um único octeto IPv4 (8 bits) durante o planejamento de uma sub-rede corporativa:\n\nI — A soma dos valores posicionais quando todos os 8 bits valem 1 é 255.\nII — A quantidade total de combinações distintas representáveis em 8 bits é 256.\n\nConsiderando a diferença entre valor máximo e total de combinações, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Apenas I está correta, pois 8 bits geram exatamente 255 combinações totais.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Ignora a combinação 00000000 (zero), que eleva o total para 256 valores.',
      },
      {
        letter: 'B',
        text: 'I e II estão corretas, pois os valores vão de 0 até 255 em 256 combinações.',
      },
      {
        letter: 'C',
        text: 'Apenas II está correta, pois o maior valor somado em 8 bits é igual a 256.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'A soma 128+64+32+16+8+4+2+1 resulta em 255, nunca em 256.',
      },
      {
        letter: 'D',
        text: 'Nenhuma está correta, pois o maior valor decimal de um octeto é 128.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: '128 é apenas o peso do MSB (2^7), não a soma de todos os 8 bits.',
      },
      {
        letter: 'E',
        text: 'Apenas I está correta, pois o bit menos significativo não entra na contagem.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'O LSB (2^0 = 1) participa normalmente tanto da soma quanto das combinações.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Com 8 bits há 2^8 = 256 combinações possíveis (de 00000000 até 11111111), sendo 0 o menor valor e 255 (128+64+32+16+8+4+2+1) o maior valor representável.',
  },
];
