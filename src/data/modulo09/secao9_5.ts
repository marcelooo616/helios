import type { LessonSection } from '../../types/course';
import { questoes9_5 } from './questoes/q9_5';

export const secao9_5: LessonSection = {
  id: 'mod9-sec5',
  numero: '9.5',
  titulo: 'Resolução de Endereços IPv6 e Multicast Solicited-Node',
  tempoLeituraMin: 7,
  palavrasChave: [
    'solicited-node multicast',
    'ff02::1:ff',
    '33:33',
    'neighbor cache',
    'show ipv6 neighbors',
    'rfc 2464',
    'ultimos 24 bits',
    'ultimos 32 bits',
    'ipv6 para mac',
  ],
  resumoCurto:
    'Passo a passo da resolução de endereços IPv6 com NS/NA, derivação do endereço multicast Solicited-Node (últimos 24 bits) e do MAC multicast Ethernet (33:33), inspeção do Neighbor Cache e comparativo ARP vs. ND.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A principal vantagem arquitetural do Neighbor Discovery sobre o ARP está na forma como a solicitação inicial é entregue na LAN. Em vez de usar um quadro de broadcast que interrompe o sistema operacional de todos os hosts do segmento, o IPv6 utiliza um endereço multicast especial chamado Solicited-Node Multicast, mapeado para um endereço MAC multicast exclusivo na camada Ethernet.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Derivação do Solicited-Node Multicast e do MAC Ethernet (RFC 2464)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Todo dispositivo IPv6 calcula e ingressa automaticamente em um grupo multicast Solicited-Node para cada endereço unicast ou anycast configurado em sua interface. A conversão ocorre em duas etapas determinísticas:',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Formação do IPv6 Solicited-Node (FF02::1:FF00:0000/104)',
          texto:
            'Concatena-se o prefixo fixo de 104 bits FF02:0000:0000:0000:0000:0001:FF com os últimos 24 bits (os 6 dígitos hexadecimais finais) do endereço IPv6 unicast de destino.',
        },
        {
          rotulo: 'Mapeamento para o MAC Multicast Ethernet IPv6 (RFC 2464)',
          texto:
            'Concatena-se o prefixo hexadecimal fixo 33:33 (16 bits) com os últimos 32 bits (8 dígitos hexadecimais finais) do endereço IPv6 multicast resultante.',
        },
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo passo a passo usando o destino 2001:DB8:ACAD::C',
      linguagem: 'text',
      codigo:
        '1. Endereço IPv6 unicast de destino (expandido):\n' +
        '   2001:0DB8:ACAD:0000:0000:0000:0000:000C\n\n' +
        '2. Últimos 24 bits (6 dígitos hexadecimais finais):\n' +
        '   00:000C  ->  00 00 0C\n\n' +
        '3. Endereço IPv6 Solicited-Node Multicast (FF02::1:FF + últimos 24 bits):\n' +
        '   FF02:0000:0000:0000:0000:0001:FF00:000C  (abreviado: FF02::1:FF00:C)\n\n' +
        '4. Últimos 32 bits do IPv6 multicast (8 dígitos hexadecimais finais):\n' +
        '   FF:00:00:0C\n\n' +
        '5. Endereço MAC Multicast Ethernet (prefixo 33:33 + últimos 32 bits):\n' +
        '   33:33:FF:00:00:0C',
      observacao:
        'No Ethernet para IPv6 multicast, o MAC sempre começa com 33:33 (nunca confundir com o prefixo 01:00:5E, utilizado exclusivamente para multicast IPv4).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Fluxo Completo: Ping entre PCA e PCC em IPv6',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Considere PCA (2001:DB8:ACAD::A) tentando enviar um ping (ICMPv6 Echo Request) para PCC (2001:DB8:ACAD::C) na mesma rede local, com o Neighbor Cache inicialmente vazio:',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Cache vazio e retenção do pacote',
          texto:
            'PCA consulta seu Neighbor Cache e não encontra entrada para 2001:DB8:ACAD::C. A mensagem ICMPv6 Echo Request é colocada em espera até que o MAC seja resolvido.',
        },
        {
          rotulo: 'Envio da mensagem Neighbor Solicitation (NS)',
          texto:
            'PCA envia uma mensagem ICMPv6 NS (tipo 135) encapsulada em pacote IPv6 com destino FF02::1:FF00:C (EtherType 0x86DD) e quadro Ethernet com MAC destino 33:33:FF:00:00:0C.',
        },
        {
          rotulo: 'Filtragem eficiente na placa de rede (NIC)',
          texto:
            'O switch encaminha o quadro multicast na LAN. Os hosts que não estão inscritos no grupo 33:33:FF:00:00:0C descartam o quadro diretamente no hardware da placa de rede, sem acionar a CPU nem o sistema operacional.',
        },
        {
          rotulo: 'Atualização do cache em PCC e resposta Neighbor Advertisement (NA)',
          texto:
            'PCC reconhece seu endereço, aproveita os dados de origem da NS para preencher imediatamente a entrada de PCA em seu próprio Neighbor Cache e devolve uma mensagem ICMPv6 NA (tipo 136) em unicast contendo seu MAC.',
        },
        {
          rotulo: 'Conclusão do encaminhamento',
          texto:
            'PCA recebe a NA, registra o mapeamento IPv6-para-MAC de PCC em seu Neighbor Cache, retira o ICMPv6 Echo Request de espera, preenche o MAC destino e envia o quadro com sucesso.',
        },
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Verificação do Neighbor Cache em Cisco IOS, Linux e Windows',
      linguagem: 'text',
      codigo:
        'R1# show ipv6 neighbors\n' +
        'IPv6 Address                              Age Link-layer Addr State Interface\n' +
        '2001:DB8:ACAD::A                           14 0050.7966.6801  STALE Gi0/0\n' +
        '2001:DB8:ACAD::C                            0 0050.7966.6802  REACH Gi0/0\n\n' +
        '# Linux (iproute2)\n' +
        '$ ip -6 neigh show\n\n' +
        'C:\\> netsh interface ipv6 show neighbors',
      observacao:
        'No Cisco IOS, os estados do Neighbor Cache indicam acessibilidade do vizinho: REACH (alcançável recentemente), STALE (sem confirmação recente), DELAY, PROBE e INCMP (incompleto).',
    },
    {
      tipo: 'tabela',
      legenda: 'Síntese comparativa completa: ARP (IPv4) vs. Neighbor Discovery (IPv6)',
      cabecalhos: ['Aspecto Técnico', 'ARP (IPv4)', 'Neighbor Discovery (IPv6)'],
      linhas: [
        ['RFC Principal', 'RFC 826', 'RFC 4861'],
        ['Encapsulamento', 'Direto em Ethernet (EtherType 0x0806)', 'ICMPv6 dentro de IPv6 (EtherType 0x86DD)'],
        ['Mensagem de solicitação', 'ARP Request', 'Neighbor Solicitation (NS, tipo 135)'],
        ['Destino da solicitação', 'Broadcast L2 (FF:FF:FF:FF:FF:FF)', 'Multicast Solicited-Node (33:33:FF:xx:xx:xx)'],
        ['Mensagem de resposta', 'ARP Reply (unicast)', 'Neighbor Advertisement (NA, tipo 136, unicast)'],
        ['Impacto nos outros hosts', 'Todos processam no SO (overhead de CPU)', 'Descarte na NIC se fora do grupo multicast'],
        ['Tabela / Cache local', 'Tabela ARP (show ip arp / arp -a)', 'Neighbor Cache (show ipv6 neighbors)'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Assim como no IPv4, se PCA precisar enviar um pacote IPv6 para uma rede remota (outro prefixo), o ND resolverá o endereço MAC do gateway padrão — que no IPv6 costuma ser anunciado via Router Advertisement usando o endereço link-local (FE80::) da interface do roteador.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Memorize exatamente a contagem de bits da conversão IPv6 Solicited-Node: o endereço IPv6 multicast usa o prefixo FF02::1:FF (104 bits) + os últimos 24 bits do unicast alvo; já o quadro Ethernet multicast usa o prefixo 33:33 (16 bits) + os últimos 32 bits do IPv6 multicast. Questões avançadas da Cesgranrio testam a troca entre 24 e 32 bits ou a confusão com o prefixo 01:00:5E (IPv4).',
    },
  ],
  practiceQuestions: questoes9_5,
};
