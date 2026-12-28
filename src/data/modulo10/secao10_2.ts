import type { LessonSection } from '../../types/course';
import { questoes10_2 } from './questoes/q10_2';

export const secao10_2: LessonSection = {
  id: 'mod10-sec2',
  numero: '10.2',
  titulo: 'Configuração de Interfaces IPv4 e IPv6 no Roteador',
  tempoLeituraMin: 7,
  palavrasChave: [
    'interface gigabitethernet',
    'description',
    'ip address',
    'ipv6 address',
    'no shutdown',
    'dual-stack',
    'administratively down',
    'syslog',
    'link-3-updown',
    'lineproto-5-updown',
  ],
  resumoCurto:
    'Como selecionar, documentar, endereçar em pilha dupla (IPv4 e IPv6) e ativar interfaces físicas de um roteador Cisco IOS, interpretando corretamente as mensagens de transição de estado geradas pelo sistema.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Para que um roteador encaminhe pacotes entre redes distintas, suas interfaces devem ser corretamente configuradas com endereços de camada de rede e ativadas administrativamente. Diferentemente das portas de um switch Catalyst (que já vêm ativas de fábrica), todas as interfaces de um roteador Cisco iniciam desabilitadas por padrão até que o administrador execute o comando no shutdown.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Passos Essenciais para Configurar uma Interface',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Selecionar a interface',
          texto:
            'No modo de configuração global, acesse a porta física informando tipo e numeração slot/porta. Ex.: interface gigabitethernet 0/0/0 (ou g0/0/0 em roteadores Cisco ISR 4000; g0/0 em modelos ISR G2 como 1941/2911).',
        },
        {
          rotulo: 'Documentar o enlace (description)',
          texto:
            'Registre a finalidade da interface com description <texto>. Esse comando não altera o encaminhamento de pacotes, mas facilita enormemente auditorias e diagnósticos ao indicar a rede ou o roteador vizinho conectado.',
        },
        {
          rotulo: 'Atribuir endereço IPv4',
          texto:
            'Utilize ip address <endereço-ipv4> <máscara-sub-rede> em notação decimal pontuada (ex.: ip address 192.168.10.1 255.255.255.0 para uma rede /24).',
        },
        {
          rotulo: 'Atribuir endereço IPv6 (dual-stack)',
          texto:
            'Uma mesma interface pode operar simultaneamente com IPv4 e IPv6. Para configurar o endereço unicast global IPv6, utilize ipv6 address <endereço-ipv6>/<prefixo> (ex.: ipv6 address 2001:db8:acad:10::1/64).',
        },
        {
          rotulo: 'Ativar a interface (no shutdown)',
          texto:
            'O comando no shutdown remove o desligamento administrativo. Para que a interface fique totalmente operacional (up/up), também é necessário haver conectividade física com outro dispositivo ligado (cabo correto e porta remota ativa).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Exemplo Prático em Pilha Dupla no Roteador R1',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A tabela abaixo documenta o plano de endereçamento dual-stack aplicado às duas interfaces GigabitEthernet do roteador R1: a interface G0/0/0 conecta a LAN interna (sub-rede /24 em IPv4 e /64 em IPv6) e a interface G0/0/1 estabelece o enlace ponto a ponto com o roteador R2 (sub-rede /30 em IPv4 e /64 em IPv6).',
    },
    {
      tipo: 'tabela',
      legenda: 'Plano de endereçamento das interfaces do roteador R1',
      cabecalhos: ['Interface', 'Descrição', 'Endereço IPv4 / Máscara', 'Endereço IPv6 Global'],
      linhas: [
        [
          'GigabitEthernet0/0/0',
          'Link to LAN',
          '192.168.10.1 255.255.255.0 (/24)',
          '2001:db8:acad:10::1/64',
        ],
        [
          'GigabitEthernet0/0/1',
          'Link to R2',
          '209.165.200.225 255.255.255.252 (/30)',
          '2001:db8:feed:224::1/64',
        ],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração das interfaces G0/0/0 e G0/0/1 no R1 com logs de transição',
      linguagem: 'cisco',
      codigo: `R1(config)# interface gigabitethernet 0/0/0
R1(config-if)# description Link to LAN
R1(config-if)# ip address 192.168.10.1 255.255.255.0
R1(config-if)# ipv6 address 2001:db8:acad:10::1/64
R1(config-if)# no shutdown
R1(config-if)# exit
*Aug  1 01:43:53.435: %LINK-3-UPDOWN: Interface GigabitEthernet0/0/0, changed state to up
*Aug  1 01:43:54.447: %LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0/0, changed state to up

R1(config)# interface gigabitethernet 0/0/1
R1(config-if)# description Link to R2
R1(config-if)# ip address 209.165.200.225 255.255.255.252
R1(config-if)# ipv6 address 2001:db8:feed:224::1/64
R1(config-if)# no shutdown
R1(config-if)# end
*Aug  1 01:45:12.118: %LINK-3-UPDOWN: Interface GigabitEthernet0/0/1, changed state to up
*Aug  1 01:45:13.126: %LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0/1, changed state to up`,
      observacao:
        'Atenção à sintaxe: para IPv4 o comando é ip address com máscara decimal pontuada; para IPv6 o comando é ipv6 address com notação de prefixo CIDR (/64). Em IPv4, a sub-rede 209.165.200.224/30 fornece apenas 2 endereços utilizáveis: .225 (R1) e .226 (R2), com broadcast em .227.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Entendendo as Mensagens Syslog e o Estado Inicial',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo de mensagens de status e comportamento padrão de interfaces',
      cabecalhos: ['Elemento', 'Camada / Escopo', 'Significado Operacional'],
      linhas: [
        [
          '%LINK-3-UPDOWN',
          'Camada 1 (Física)',
          'Indica alteração do estado físico da interface (down para up ou vice-versa).',
        ],
        [
          '%LINEPROTO-5-UPDOWN',
          'Camada 2 (Enlace)',
          'Indica alteração do protocolo de linha (quadros/keepalive ativos entre os lados do enlace).',
        ],
        [
          'Roteador Cisco (padrão)',
          'Administrativo',
          'Interfaces iniciam desligadas (shutdown / administratively down). Exigem no shutdown.',
        ],
        [
          'Switch Catalyst (padrão)',
          'Administrativo',
          'Portas de acesso L2 iniciam habilitadas (no shutdown). Permanecem down/down apenas se sem cabo.',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Ao configurar o roteador remotamente (por SSH), tenha cuidado redobrado antes de digitar shutdown ou alterar o endereço IP da interface por onde sua sessão trafega — você perderá imediatamente o acesso. Em enlaces WAN ponto a ponto IPv4, o uso da máscara /30 (255.255.255.252) evita desperdício de endereços, alocando exatamente dois hosts úteis para as duas pontas do enlace.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Duas cobranças clássicas em provas: (1) em roteadores Cisco, o comando description é meramente informativo/documental e nunca substitui o no shutdown; e (2) para configurar IPv6 em uma interface Cisco IOS, utiliza-se ipv6 address com notação de barra (/64), sendo erro de sintaxe tentar informar máscara decimal ou omitir o sufixo v6 no comando.',
    },
  ],
  practiceQuestions: questoes10_2,
};
