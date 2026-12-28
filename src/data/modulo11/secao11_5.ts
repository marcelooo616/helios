import type { LessonSection } from '../../types/course';
import { questoes11_5 } from './questoes/q11_5';

export const secao11_5: LessonSection = {
  id: 'mod11-sec5',
  numero: '11.5',
  titulo: 'Cálculo de Sub-redes em Tamanho Fixo (FLSM)',
  tempoLeituraMin: 9,
  palavrasChave: [
    'flsm',
    'sub-rede',
    'bits emprestados',
    'bloco magico',
    'salto',
    'limite de octeto',
    '2^s',
    '2^h - 2',
    'calculo reverso',
    'barra 30',
  ],
  resumoCurto:
    'Subdivisão nos limites dos octetos e além deles com máscara fixa (FLSM), fórmulas de sub-redes e hosts úteis, tabela completa de /25 a /30, salto de endereço e resolução passo a passo de exemplos e cálculo reverso.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'No esquema de máscara de sub-rede de tamanho fixo (FLSM — Fixed Length Subnet Mask), todas as sub-redes criadas a partir de um bloco principal compartilham exatamente o mesmo prefixo CIDR e, portanto, têm a mesma capacidade de endereços. A técnica é obtida emprestando bits da porção de host e incorporando-os à porção de rede.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Fórmulas Fundamentais e Subdivisão nos Limites de Octeto',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Quantidade de sub-redes criadas: 2^s',
          texto:
            'Em que s é o número de bits emprestados da porção de host para a porção de sub-rede.',
        },
        {
          rotulo: 'Quantidade de hosts úteis por sub-rede: 2^h - 2',
          texto:
            'Em que h = 32 - novo_prefixo representa os bits restantes de host. Subtraem-se 2 endereços (rede e broadcast).',
        },
        {
          rotulo: 'Incremento (tamanho do bloco ou salto)',
          texto:
            'No octeto em que ocorre o empréstimo de bits (octeto interessante), o salto entre redes consecutivas é igual a 256 - valor_decimal_da_máscara_nesse_octeto (ou 2^(bits_host_no_octeto)).',
        },
        {
          rotulo: 'Subdivisão nos limites de octeto (mais simples)',
          texto:
            'Em uma rede /8 (ex.: 10.0.0.0/8), avançar para /16 empresta 8 bits (2^8 = 256 sub-redes com 65.534 hosts úteis cada); avançar para /24 empresta 16 bits (2^16 = 65.536 sub-redes com 254 hosts úteis cada).',
        },
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Subdivisão completa de uma rede /24 (ex.: 192.168.1.0/24) em FLSM',
      cabecalhos: [
        'Novo Prefixo',
        'Bits Emprestados (s)',
        'Bits Host (h)',
        'Máscara Decimal',
        'Salto (4º octeto)',
        'Sub-redes (2^s)',
        'Total IPs / Úteis',
      ],
      linhas: [
        ['/25', '1', '7', '255.255.255.128', '128', '2', '128 / 126'],
        ['/26', '2', '6', '255.255.255.192', '64', '4', '64 / 62'],
        ['/27', '3', '5', '255.255.255.224', '32', '8', '32 / 30'],
        ['/28', '4', '4', '255.255.255.240', '16', '16', '16 / 14'],
        ['/29', '5', '3', '255.255.255.248', '8', '32', '8 / 6'],
        ['/30', '6', '2', '255.255.255.252', '4', '64', '4 / 2'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Exemplos Passo a Passo: Subdivisão de /24, /16 e /8',
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo 1: Dividindo 192.168.10.0/24 com máscara /26 (s = 2, h = 6)',
      linguagem: 'text',
      codigo: `Máscara /26 = 255.255.255.192  |  Salto = 256 - 192 = 64  |  4 sub-redes, 62 hosts úteis cada

Sub-rede 0: 192.168.10.0/26   | 1º host: .1   | Último: .62  | Broadcast: .63
Sub-rede 1: 192.168.10.64/26  | 1º host: .65  | Último: .126 | Broadcast: .127
Sub-rede 2: 192.168.10.128/26 | 1º host: .129 | Último: .190 | Broadcast: .191
Sub-rede 3: 192.168.10.192/26 | 1º host: .193 | Último: .254 | Broadcast: .255`,
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo 2: Subdivisão orientada à quantidade mínima de sub-redes',
      linguagem: 'text',
      codigo: `Caso A — Rede 172.16.0.0/16 precisa de pelo menos 100 sub-redes:
- 2^6 = 64 (< 100, insuficiente)
- 2^7 = 128 (>= 100, atende!) -> Emprestar s = 7 bits
- Novo prefixo: 16 + 7 = /23  -> Máscara: 255.255.254.0 (salto = 2 no 3º octeto)
- Bits de host restantes: h = 32 - 23 = 9
- Hosts úteis por sub-rede: 2^9 - 2 = 512 - 2 = 510 hosts
  • 1ª sub-rede:    172.16.0.0/23    (172.16.0.1   a 172.16.1.254   | bc 172.16.1.255)
  • 2ª sub-rede:    172.16.2.0/23    (172.16.2.1   a 172.16.3.254   | bc 172.16.3.255)
  • Última (128ª):  172.16.254.0/23  (172.16.254.1 a 172.16.255.254 | bc 172.16.255.255)

Caso B — Rede 10.0.0.0/8 precisa de pelo menos 1.000 sub-redes:
- 2^9 = 512 (< 1.000, insuficiente)
- 2^10 = 1.024 (>= 1.000, atende!) -> Emprestar s = 10 bits
- Novo prefixo: 8 + 10 = /18  -> Máscara: 255.255.192.0 (salto = 64 no 3º octeto)
- Bits de host restantes: h = 32 - 18 = 14 (atenção: sempre verifique 32 - prefixo!)
- Hosts úteis por sub-rede: 2^14 - 2 = 16.384 - 2 = 16.382 hosts
  • 1ª sub-rede:    10.0.0.0/18      (10.0.0.1     a 10.0.63.254    | bc 10.0.63.255)
  • 2ª sub-rede:    10.0.64.0/18     (10.0.64.1    a 10.0.127.254   | bc 10.0.127.255)
  • Última (1024ª): 10.255.192.0/18  (10.255.192.1 a 10.255.255.254 | bc 10.255.255.255)`,
      observacao:
        'Em /18 (255.255.192.0), o octeto 192 é o 3º octeto (8 + 8 + 2 = 18 bits de rede). Por isso o salto de 64 acontece no 3º octeto, gerando 4 sub-redes /18 para cada valor do 2º octeto (4 × 256 = 1.024 sub-redes).',
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo 3: Cálculo Reverso rápido (IP 172.20.134.197/20)',
      linguagem: 'text',
      codigo: `Dado o endereço IPv4 172.20.134.197/20:
1. Máscara /20 = 255.255.240.0 -> octeto interessante é o 3º (240)
2. Salto = 256 - 240 = 16 no 3º octeto
3. Múltiplos de 16 próximos a 134: 128 (8 × 16) e 144 (9 × 16)
4. Como 128 <= 134 < 144:
   - Endereço de Rede:   172.20.128.0/20
   - Primeiro Host Útil: 172.20.128.1
   - Último Host Útil:   172.20.143.254
   - Broadcast:          172.20.143.255`,
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em redes IPv4, o prefixo /30 (255.255.255.252) é tradicionalmente utilizado em enlaces ponto a ponto entre dois roteadores porque disponibiliza exatamente 2 endereços IP utilizáveis (uma ponta e outra), além do endereço de rede e do broadcast.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Sempre confira o octeto interessante (onde o valor da máscara difere de 255 e de 0) antes de somar o salto! Em questões de prova da Cesgranrio, dois erros clássicos derrubam candidatos: aplicar o salto no octeto errado (como usar o 2º octeto em vez do 3º em /18 ou /20) e esquecer de subtrair 2 ao calcular hosts úteis (respondendo 64 em vez de 62 para /26).',
    },
  ],
  practiceQuestions: questoes11_5,
};
