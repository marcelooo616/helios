import type { LessonSection } from '../../types/course';
import { questoes5_1 } from './questoes/q5_1';

export const secao5_1: LessonSection = {
  id: 'mod5-sec1',
  numero: '5.1',
  titulo: 'Sistema de Numeração Binário e Endereçamento IPv4',
  tempoLeituraMin: 5,
  palavrasChave: [
    'binario',
    'decimal',
    'bit',
    'byte',
    'octeto',
    'ipv4',
    '32 bits',
    'decimal pontuado',
    '0 a 255',
  ],
  resumoCurto:
    'Fundamentos da base 2 vs. base 10, estrutura de 32 bits do endereço IPv4 em 4 octetos e motivação da notação decimal pontuada.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Embora os administradores de rede configurem e leiam endereços IP em formato decimal, hosts, servidores, switches e roteadores processam e trocam informações exclusivamente em sistema binário. Dominar a relação entre os dois sistemas é indispensável para compreender endereçamento IPv4, máscaras de sub-rede e diagnósticos de conectividade.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo direto entre o Sistema Binário e o Sistema Decimal',
      cabecalhos: ['Característica', 'Sistema Binário', 'Sistema Decimal'],
      linhas: [
        ['Base Numérica', 'Base 2', 'Base 10'],
        ['Dígitos Permitidos', '0 e 1 (chamados de bits)', '0, 1, 2, 3, 4, 5, 6, 7, 8 e 9'],
        ['Quem utiliza diretamente', 'Hosts, servidores e equipamentos de rede', 'Humanos (configuração e documentação)'],
        ['Formato no IPv4', 'Sequência de 32 bits (ex.: 11000000.10101000...)', 'Decimal pontuado (ex.: 192.168.10.1)'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Estrutura do Endereço IPv4 em Octetos',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Comprimento total',
          texto:
            'Cada endereço IPv4 é formado por exatamente 32 bits, usados para identificar de forma lógica origem e destino na rede.',
        },
        {
          rotulo: 'Divisão em 4 octetos',
          texto:
            'Os 32 bits são agrupados em 4 seções de 8 bits cada, chamadas de octetos e separadas visualmente por pontos.',
        },
        {
          rotulo: 'Equivalência em bytes',
          texto:
            'Como 1 byte corresponde a 8 bits, cada octeto equivale exatamente a 1 byte — logo, um endereço IPv4 ocupa 4 bytes.',
        },
        {
          rotulo: 'Faixa válida por octeto',
          texto:
            'Em decimal pontuado, cada octeto assume valores inteiros de 0 (00000000) até 255 (11111111), totalizando 256 valores distintos.',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'A notação decimal pontuada existe apenas para facilitar a leitura humana. Quando você configura 192.168.10.1 em uma interface, o equipamento interpreta e compara os bits subjacentes bit a bit para decidir se o destino está na mesma rede local ou deve ser encaminhado ao gateway padrão.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Cesgranrio costuma explorar duas armadilhas básicas em IPv4: apresentar um endereço inválido com octeto superior a 255 (ex.: 192.168.256.10) e confundir o tamanho total em bits (32 bits) com o tamanho em bytes (4 bytes). Lembre-se: 4 octetos × 8 bits = 32 bits = 4 bytes.',
    },
  ],
  practiceQuestions: questoes5_1,
};
