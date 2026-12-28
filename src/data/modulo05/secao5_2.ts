import type { LessonSection } from '../../types/course';
import { questoes5_2 } from './questoes/q5_2';

export const secao5_2: LessonSection = {
  id: 'mod5-sec2',
  numero: '5.2',
  titulo: 'Notação Posicional e Tabela de Potências de 2',
  tempoLeituraMin: 6,
  palavrasChave: [
    'notacao posicional',
    'potencias de 2',
    'potencias de 10',
    '128 64 32 16 8 4 2 1',
    'msb',
    'lsb',
    'peso posicional',
    'valor maximo octeto',
  ],
  resumoCurto:
    'Como a posição altera o valor de cada dígito nas bases 10 e 2, e a tabela completa de 8 bits para conversão rápida em prova.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Tanto o sistema decimal quanto o sistema binário são sistemas posicionais: o valor real de um dígito depende da coluna (posição) que ele ocupa na sequência. Da direita para a esquerda, o expoente da base começa em 0 e cresce de um em um.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Revisão da Notação Posicional na Base 10',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Pelas regras fundamentais de potenciação, qualquer número diferente de zero elevado a 0 resulta em 1, e elevado a 1 resulta nele mesmo. No número decimal 1234, cada coluna representa uma potência de 10:',
    },
    {
      tipo: 'tabela',
      legenda: 'Decomposição posicional do número decimal 1234',
      cabecalhos: ['Posição', 'Potência de 10', 'Valor Posicional', 'Dígito', 'Contribuição'],
      linhas: [
        ['Milhar (3)', '10^3', '1000', '1', '1 × 1000 = 1000'],
        ['Centena (2)', '10^2', '100', '2', '2 × 100 = 200'],
        ['Dezena (1)', '10^1', '10', '3', '3 × 10 = 30'],
        ['Unidade (0)', '10^0', '1', '4', '4 × 1 = 4'],
      ],
    },
    {
      tipo: 'paragrafo',
      texto: 'Somando todas as contribuições: 1000 + 200 + 30 + 4 = 1234.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Tabela de Notação Posicional Binária (1 Octeto = 8 bits)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Na base 2, basta aplicar o mesmo princípio usando potências de 2 nas posições de 7 (esquerda, bit mais significativo — MSB) até 0 (direita, bit menos significativo — LSB). Na prática, basta começar em 1 na direita e ir dobrando para a esquerda:',
    },
    {
      tipo: 'tabela',
      legenda: 'Tabela de referência de 8 bits com exemplo 192 (11000000)',
      cabecalhos: ['Coluna / Papel', 'Posição 7 (MSB)', 'Pos. 6', 'Pos. 5', 'Pos. 4', 'Pos. 3', 'Pos. 2', 'Pos. 1', 'Pos. 0 (LSB)'],
      linhas: [
        ['Potência de 2', '2^7', '2^6', '2^5', '2^4', '2^3', '2^2', '2^1', '2^0'],
        ['Valor Posicional', '128', '64', '32', '16', '8', '4', '2', '1'],
        ['Bits de 192', '1', '1', '0', '0', '0', '0', '0', '0'],
        ['Soma Ativa', '128', '64', '0', '0', '0', '0', '0', '0'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Atalho de Memorização',
      texto:
        'Escreva sempre no rascunho da prova a linha mágica de 8 valores da esquerda para a direita: 128 — 64 — 32 — 16 — 8 — 4 — 2 — 1. Com ela você resolve qualquer questão de conversão binária e sub-rede IPv4 em poucos segundos, sem precisar decorar potências altas.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Não confunda o maior valor decimal de um octeto com a quantidade de valores possíveis: a soma de todos os 8 bits ativos (11111111) é 128+64+32+16+8+4+2+1 = 255 (maior valor representável), enquanto 2^8 = 256 é a quantidade total de combinações distintas (contando o zero: de 0 a 255).',
    },
  ],
  practiceQuestions: questoes5_2,
};
