import type { LessonSection } from '../../types/course';
import { questoes5_5 } from './questoes/q5_5';

export const secao5_5: LessonSection = {
  id: 'mod5-sec5',
  numero: '5.5',
  titulo: 'Conversões entre Decimal, Binário e Hexadecimal',
  tempoLeituraMin: 6,
  palavrasChave: [
    'conversao hexadecimal decimal',
    'conversao decimal hexadecimal',
    'ponte binaria',
    'nibbles',
    'd2',
    'a8',
    'ff',
    '0x10',
  ],
  resumoCurto:
    'Método seguro via ponte binária para converter valores entre hexadecimal e decimal sem erros de multiplicação por 16.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Na preparação para provas e no dia a dia de infraestrutura, o caminho mais seguro para converter entre base 16 (hexadecimal) e base 10 (decimal) é utilizar o sistema binário como ponte em blocos de 4 bits. Esse método evita erros aritméticos com potências de 16 e aproveita a mesma tabela de 8 bits usada em IPv4.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Os Dois Fluxos Oficiais (Ponte Binária)',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Hexadecimal → Decimal',
          texto:
            'Passo 1: converta cada dígito hexadecimal isoladamente em um bloco de 4 bits (pesos 8-4-2-1). Passo 2: junte os blocos em um único byte/octeto e some as posições ativas usando a tabela 128-64-32-16-8-4-2-1.',
        },
        {
          rotulo: 'Decimal → Hexadecimal',
          texto:
            'Passo 1: converta o número decimal para binário de 8 bits (subtrações sucessivas). Passo 2: divida os 8 bits em dois grupos de 4 bits e converta cada grupo (pesos 8-4-2-1) para o dígito hexadecimal correspondente (0 a F).',
        },
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplos resolvidos passo a passo',
      linguagem: 'text',
      codigo: `Exemplo 1: Hexadecimal D2 -> Decimal
  Passo 1 (Hex -> Bin 4 bits): D (13) = 1101 | 2 = 0010
  Agrupando em 8 bits:         11010010
  Passo 2 (Bin -> Dec):        128 + 64 + 16 + 2 = 210
  Resultado: D2 (hex) = 210 (dec)

Exemplo 2: Decimal 168 -> Hexadecimal
  Passo 1 (Dec -> Bin 8 bits): 168 = 128 + 32 + 8 -> 10101000
  Dividindo em blocos de 4:    1010 | 1000
  Passo 2 (Bin -> Hex):        1010 = 10 (A) | 1000 = 8
  Resultado: 168 (dec) = A8 (hex)`,
    },
    {
      tipo: 'tabela',
      legenda: 'Valores-chave frequentes em redes e provas de concurso',
      cabecalhos: ['Hexadecimal', 'Binário (4 + 4 bits)', 'Decimal', 'Uso / Observação'],
      linhas: [
        ['0x0A', '0000 1010', '10', 'Primeiro valor representado por letra (A)'],
        ['0x10', '0001 0000', '16', 'Armadilha clássica: 10 em hex não vale dez'],
        ['0xA8', '1010 1000', '168', 'Segundo octeto clássico de rede privada (192.168.x.x)'],
        ['0xC0', '1100 0000', '192', 'Primeiro octeto clássico de rede privada'],
        ['0xD2', '1101 0010', '210', 'Exemplo de conversão em 2 dígitos hex'],
        ['0xFF', '1111 1111', '255', 'Valor máximo de 1 byte / octeto cheio'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'A mesma lógica se aplica à análise de cabeçalhos em capturas de pacotes (Wireshark) e dumps de memória: cada par de dígitos hexadecimais (como FF, C0 ou A8) representa exatamente 1 byte (8 bits).',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atenção à armadilha mais clássica de mudança de base: 10 na base hexadecimal (0x10) equivale a 16 em decimal (0001 0000), enquanto o valor decimal 10 é representado pela letra A (0x0A). Além disso, sempre verifique se o dígito da esquerda foi preenchido com zeros à esquerda ao separar em blocos de 4 bits.',
    },
  ],
  practiceQuestions: questoes5_5,
};
