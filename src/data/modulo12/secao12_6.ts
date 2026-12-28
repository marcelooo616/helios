import type { LessonSection } from '../../types/course';
import { questoes12_6 } from './questoes/q12_6';

export const secao12_6: LessonSection = {
  id: 'mod12-sec6',
  numero: '12.6',
  titulo: 'Sub-redes IPv6 Utilizando o ID de Sub-rede',
  tempoLeituraMin: 8,
  palavrasChave: [
    'sub-rede ipv6',
    'id de sub-rede',
    '/48',
    '/52',
    '/56',
    '/60',
    '/64',
    '65536 sub-redes',
    'nibble',
    'alocacao hierarquica',
  ],
  resumoCurto:
    'Planejamento de sub-redes IPv6 usando o campo ID de Sub-rede sem precisar emprestar bits do ID de Interface, tabela de contagem 2^n (/48 a /64), alocação em topologia corporativa e configuração CLI Cisco IOS.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'No IPv4, criar sub-redes exige emprestar bits da porção de host, reduzindo continuamente o número de hosts disponíveis e forçando cálculos binários complexos com VLSM. O IPv6 foi projetado desde o início com um campo dedicado — o **ID de Sub-rede** — posicionado entre o Prefixo de Roteamento Global e o ID de Interface (fixado em 64 bits). Assim, o administrador cria milhares de sub-redes apenas incrementando valores hexadecimais, sem sacrificar o espaço de hosts.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Quantidade de Sub-redes /64 por Tamanho de Prefixo',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O número de sub-redes /64 disponíveis em um bloco IPv6 é dado por **2^n**, onde **n = 64 - tamanho_do_prefixo** representa a quantidade de bits reservada para o ID de Sub-rede. Sempre que o limite cai em múltiplos de 4 bits (um *nibble* = 1 dígito hexadecimal), a divisão fica perfeitamente alinhada à escrita hexadecimal:',
    },
    {
      tipo: 'tabela',
      legenda: 'Capacidade de sub-redes /64 a partir de diferentes prefixos globais',
      cabecalhos: ['Prefixo Recebido', 'Bits para Sub-rede (n)', 'Dígitos Hex (Nibbles)', 'Quantidade de Sub-redes /64 (2^n)'],
      linhas: [
        ['/48 (típico corporativo)', '16 bits (64 − 48)', '4 dígitos (4º hexteto inteiro)', '65.536 sub-redes (0000 a ffff)'],
        ['/52', '12 bits (64 − 52)', '3 dígitos hex', '4.096 sub-redes (000 a fff)'],
        ['/56 (típico ISP residencial)', '8 bits (64 − 56)', '2 dígitos hex', '256 sub-redes (00 a ff)'],
        ['/60', '4 bits (64 − 60)', '1 dígito hex', '16 sub-redes (0 a f)'],
        ['/62', '2 bits (64 − 62)', 'Meio nibble (não alinhado)', '4 sub-redes'],
        ['/64 (mínimo recomendado LAN)', '0 bits (64 − 64)', 'Nenhum', '1 única sub-rede'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Exemplo Prático de Alocação e Configuração em Roteadores',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Considere uma organização que recebeu do provedor o bloco **2001:db8:acad::/48**. O administrador possui todo o 4º hexteto (16 bits) para endereçar até 65.536 sub-redes /64 de forma legível, mantendo um plano de endereçamento organizado por departamento ou enlace:',
    },
    {
      tipo: 'tabela',
      legenda: 'Plano de alocação de 5 sub-redes /64 a partir de 2001:db8:acad::/48',
      cabecalhos: ['Segmento de Rede', 'Prefixo da Sub-rede /64', 'Interface / Roteador', 'Endereço da Interface'],
      linhas: [
        ['LAN A (Engenharia)', '2001:db8:acad:0001::/64', 'R1 — G0/0/0', '2001:db8:acad:1::1/64'],
        ['LAN B (Operações)', '2001:db8:acad:0002::/64', 'R1 — G0/0/1', '2001:db8:acad:2::1/64'],
        ['Enlace WAN R1–R2', '2001:db8:acad:0003::/64', 'R1 / R2 — S0/1/0', '2001:db8:acad:3::1/64 e ::2/64'],
        ['LAN C (TI / Data Center)', '2001:db8:acad:0004::/64', 'R2 — G0/0/0', '2001:db8:acad:4::1/64'],
        ['LAN D (Administrativo)', '2001:db8:acad:0005::/64', 'R2 — G0/0/1', '2001:db8:acad:5::1/64'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração das sub-redes no roteador R1 e verificação de rotas conectadas',
      linguagem: 'cisco',
      codigo:
        'R1(config)# ipv6 unicast-routing\n' +
        'R1(config)# interface gigabitethernet 0/0/0\n' +
        'R1(config-if)# ipv6 address 2001:db8:acad:1::1/64\n' +
        'R1(config-if)# ipv6 address fe80::1:1 link-local\n' +
        'R1(config-if)# no shutdown\n' +
        '!\n' +
        'R1(config)# interface gigabitethernet 0/0/1\n' +
        'R1(config-if)# ipv6 address 2001:db8:acad:2::1/64\n' +
        'R1(config-if)# ipv6 address fe80::1:2 link-local\n' +
        'R1(config-if)# no shutdown\n' +
        '!\n' +
        'R1(config)# interface serial 0/1/0\n' +
        'R1(config-if)# ipv6 address 2001:db8:acad:3::1/64\n' +
        'R1(config-if)# ipv6 address fe80::1:3 link-local\n' +
        'R1(config-if)# no shutdown\n' +
        '!\n' +
        'R1# show ipv6 route connected\n' +
        'C   2001:DB8:ACAD:1::/64 [0/0]\n' +
        '     via GigabitEthernet0/0/0, directly connected\n' +
        'C   2001:DB8:ACAD:2::/64 [0/0]\n' +
        '     via GigabitEthernet0/0/1, directly connected\n' +
        'C   2001:DB8:ACAD:3::/64 [0/0]\n' +
        '     via Serial0/1/0, directly connected',
      observacao:
        'Cada sub-rede /64 comporta 2^64 endereços de interface (~18 quintilhões). Não há endereço de broadcast IPv6, nem necessidade de subtrair 2 endereços (como em 2^h - 2 do IPv4) na estimativa prática de sub-redes.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em projetos reais de infraestrutura, alinhar o prefixo em limites de nibble (/48, /52, /56, /60, /64) reduz drasticamente erros humanos na leitura de ACLs, tabelas de roteamento e firewall. Embora enlaces ponto a ponto possam usar /127 (RFC 6164) em provedores para mitigar ataques de esgotamento de cache NDP, o currículo base do CCNA recomenda /64 para todas as sub-redes LAN e frequentemente usa /64 também em exemplos didáticos de enlaces WAN.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Questões da Cesgranrio frequentemente testam a conta rápida de sub-redes IPv6: dado um bloco /56 e sub-redes /64, quantas sub-redes existem? Faça 64 − 56 = 8 bits → 2^8 = 256 sub-redes. Para /52 → /64: 12 bits → 4.096. Para /48 → /64: 16 bits → 65.536. Não caia na armadilha de subtrair 2 do total de sub-redes ou de multiplicar 4 por 4 errado!',
    },
  ],
  practiceQuestions: questoes12_6,
};
