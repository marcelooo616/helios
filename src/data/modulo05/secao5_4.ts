import type { LessonSection } from '../../types/course';
import { questoes5_4 } from './questoes/q5_4';

export const secao5_4: LessonSection = {
  id: 'mod5-sec4',
  numero: '5.4',
  titulo: 'Sistema Hexadecimal, IPv6 e Endereços MAC',
  tempoLeituraMin: 6,
  palavrasChave: [
    'hexadecimal',
    'base 16',
    'ipv6',
    '128 bits',
    'hexteto',
    'mac address',
    '48 bits',
    '4 bits por digito',
    '0 a f',
  ],
  resumoCurto:
    'Estrutura da base 16, tabela completa de 4 bits (0 a F) e aplicação prática em endereços IPv6 (hextetos) e endereços MAC.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A notação hexadecimal (base 16) utiliza 16 símbolos: os algarismos de 0 a 9 e as letras de A a F (representando respectivamente os valores decimais de 10 a 15). Ela é adotada em redes porque permite representar exatamente 4 bits binários com um único dígito hexadecimal, reduzindo sequências longas e facilitando a leitura humana.',
    },
    {
      tipo: 'tabela',
      legenda: 'Tabela completa de equivalência: Decimal, Binário (4 bits) e Hexadecimal',
      cabecalhos: ['Decimal', 'Binário (8-4-2-1)', 'Hexadecimal', 'Decimal', 'Binário (8-4-2-1)', 'Hexadecimal'],
      linhas: [
        ['0', '0000', '0', '8', '1000', '8'],
        ['1', '0001', '1', '9', '1001', '9'],
        ['2', '0010', '2', '10', '1010', 'A'],
        ['3', '0011', '3', '11', '1011', 'B'],
        ['4', '0100', '4', '12', '1100', 'C'],
        ['5', '0101', '5', '13', '1101', 'D'],
        ['6', '0110', '6', '14', '1110', 'E'],
        ['7', '0111', '7', '15', '1111', 'F'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Aplicações em Infraestrutura: IPv6 e MAC Address',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo de tamanhos e representação hexadecimal em IPv6 e MAC',
      cabecalhos: ['Endereço', 'Tamanho em Bits', 'Dígitos Hexadecimais', 'Estrutura de Agrupamento'],
      linhas: [
        [
          'IPv6',
          '128 bits',
          '32 dígitos hex (128 ÷ 4)',
          '8 grupos de 4 dígitos hex separados por dois-pontos (:); cada grupo é um hexteto de 16 bits.',
        ],
        [
          'MAC Address',
          '48 bits',
          '12 dígitos hex (48 ÷ 4)',
          'Comumente exibido em pares ou quartetos (ex.: AA-BB-CC-DD-EE-FF ou AABB.CCDD.EEFF).',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em um endereço IPv6 completo como 2001:0DB8:0000:0000:0000:0000:0000:0001, cada bloco de 4 caracteres hex é um hexteto (16 bits). Como 4 bits cabem em 1 dígito hexadecimal, cada byte (8 bits) exige exatamente 2 dígitos hexadecimais.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Questões da Cesgranrio frequentemente testam a diferença entre octeto e hexteto: um octeto (IPv4) possui 8 bits (1 byte), enquanto um hexteto (IPv6) possui 16 bits (2 bytes = 4 dígitos hexadecimais). Além disso, um endereço IPv6 inteiro tem 32 dígitos hexadecimais, e não 16 ou 128.',
    },
  ],
  practiceQuestions: questoes5_4,
};
