import type { LessonSection } from '../../types/course';
import { questoes13_3 } from './questoes/q13_3';

export const secao13_3: LessonSection = {
  id: 'mod13-sec3',
  numero: '13.3',
  titulo: 'ICMPv6 e Protocolo de Descoberta de Vizinhos (NDP)',
  tempoLeituraMin: 8,
  palavrasChave: [
    'icmpv6',
    'ndp',
    'neighbor discovery',
    'rfc 4861',
    'rs',
    'ra',
    'ns',
    'na',
    'redirect',
    'slaac',
    'dad',
    'ff02::1',
    'ff02::2',
  ],
  resumoCurto:
    'Novas mensagens do ICMPv6 utilizadas pelo Neighbor Discovery Protocol (RS, RA, NS, NA e Redirect), autoconfiguração SLAAC, resolução de endereços e DAD.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Além de manter as funções de relatório de erro e diagnóstico herdadas do IPv4, o ICMPv6 assumiu um papel estrutural muito mais amplo na operação da rede local. Ele dá suporte ao NDP (Neighbor Discovery Protocol — Protocolo de Descoberta de Vizinhos, RFC 4861), substituindo o ARP do IPv4 e viabilizando descoberta de roteadores, autoconfiguração dinâmica de endereços (SLAAC) e detecção de duplicidade.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'As Cinco Mensagens do Neighbor Discovery (NDP)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O NDP organiza suas quatro mensagens centrais em dois pares: o primeiro coordena a comunicação entre roteadores e hosts (RS e RA), e o segundo coordena a comunicação direta entre dispositivos vizinhos no mesmo enlace (NS e NA). Há ainda uma quinta mensagem, Redirect, que cumpre papel semelhante ao redirecionamento ICMPv4 ao indicar um próximo salto mais adequado.',
    },
    {
      tipo: 'tabela',
      legenda: 'Mensagens ICMPv6 do protocolo NDP (RFC 4861)',
      cabecalhos: ['Sigla', 'Nome / Tipo ICMPv6', 'Direção', 'Endereço de Destino Típico', 'Função Principal'],
      linhas: [
        ['RS', 'Router Solicitation (Type 133)', 'Host para Roteadores', 'ff02::2 (all-routers multicast)', 'Solicitar imediatamente informações de configuração e gateway padrão ao entrar na rede.'],
        ['RA', 'Router Advertisement (Type 134)', 'Roteador para Hosts', 'ff02::1 (all-nodes multicast) ou unicast', 'Anunciar gateway padrão (link-local), prefixo de rede, comprimento de prefixo, DNS/domínio e modo de autoconfiguração (SLAAC/DHCPv6).'],
        ['NS', 'Neighbor Solicitation (Type 135)', 'Dispositivo para Vizinho', 'Multicast de nó solicitado (ff02::1:ffXX:XXXX)', 'Resolver endereço MAC de um vizinho IPv6 ou verificar duplicidade de endereço (DAD).'],
        ['NA', 'Neighbor Advertisement (Type 136)', 'Vizinho para Dispositivo', 'Unicast ao solicitante (ou ff02::1 no DAD)', 'Responder a um NS com seu endereço MAC ou sinalizar que um endereço já está em uso.'],
        ['Redirect', 'Redirect Message (Type 137)', 'Roteador para Host', 'Unicast ao host de origem', 'Informar ao host um próximo salto mais eficiente para alcançar determinado destino.'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Autoconfiguração SLAAC com RS e RA',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Em uma rede IPv6, roteadores habilitados enviam mensagens RA periodicamente — tipicamente em intervalos próximos de 200 segundos — para o endereço multicast de todos os nós (ff02::1). Cada RA entrega ao host o endereço link-local do roteador (usado como gateway padrão), o prefixo da sub-rede, o comprimento do prefixo e sinalizadores indicando se o host deve se autoconfigurar via SLAAC (Stateless Address Autoconfiguration), complementar parâmetros via DHCPv6 (como DNS e nome de domínio) ou obter o endereço inteiro via DHCPv6 stateful.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando um novo host entra no segmento e não deseja esperar o próximo anúncio periódico de 200 segundos, ele envia uma mensagem RS destinada ao grupo multicast de todos os roteadores (ff02::2). Os roteadores presentes respondem com um RA contendo os parâmetros necessários para configuração imediata.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Resolução de Endereço e Detecção de Duplicidade (DAD)',
    },
    {
      tipo: 'lista',
      titulo: 'Dois usos fundamentais de Neighbor Solicitation (NS) e Neighbor Advertisement (NA)',
      itens: [
        {
          rotulo: 'Resolução de endereço (substituto do ARP)',
          texto:
            'Conhecendo o endereço IPv6 de destino no mesmo link, o host envia um NS ao endereço multicast de nó solicitado (solicited-node multicast) correspondente aos últimos 24 bits do destino. Apenas o vizinho afetado processa a solicitação e responde com um NA informando seu endereço MAC.',
        },
        {
          rotulo: 'Detecção de Endereço Duplicado (DAD)',
          texto:
            'Antes de ativar definitivamente um endereço IPv6 unicast (tanto link-local quanto global unicast), o host envia um NS contendo o endereço pretendido como alvo (com origem ::). Se nenhum outro dispositivo responder, o endereço é considerado único na rede; se algum vizinho já o utilizar, responde com um NA sinalizando o conflito. A RFC 4862 recomenda o uso do DAD para garantir unicidade, embora não seja obrigatório em todos os cenários.',
        },
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Inspecionando a tabela de vizinhos IPv6 no Cisco IOS',
      linguagem: 'text',
      codigo:
        'R1# show ipv6 neighbors\nIPv6 Address                              Age Link-layer Addr State Interface\n2001:DB8:ACAD:10::10                        0 0050.7966.6801  REACH Gi0/0/0\nFE80::250:79FF:FE66:6801                    2 0050.7966.6801  STALE Gi0/0/0\n\nR1# show ipv6 interface GigabitEthernet0/0/0\nGigabitEthernet0/0/0 is up, line protocol is up\n  IPv6 is enabled, link-local address is FE80::1\n  Joined group address(es):\n    FF02::1\n    FF02::2\n    FF02::1:FF00:1\n  ND advertised reachable time is 0 (unspecified)\n  ND advertised retransmit interval is 0 (unspecified)\n  Hosts use stateless autoconfig for addresses.',
      observacao:
        'Observe que a interface do roteador integra tanto FF02::1 (todos os nós) quanto FF02::2 (todos os roteadores) e o grupo de nó solicitado FF02::1:FF00:1.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em IPv6 não existe broadcast na camada de rede. Por isso, enquanto o ARP no IPv4 interrompe todos os hosts da LAN com quadros em broadcast, o par NS/NA usa multicast de nó solicitado, reduzindo drasticamente o processamento desnecessário em placas de rede que não são o destino da consulta.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Não troque os endereços multicast nem os pares de mensagens: RS vai do host para todos os roteadores (ff02::2) e recebe RA enviado a todos os nós (ff02::1); já NS e NA ocorrem entre vizinhos e substituem o ARP além de executarem o DAD. Lembre-se também dos números dos tipos: RS = 133, RA = 134, NS = 135, NA = 136 e Redirect = 137.',
    },
  ],
  practiceQuestions: questoes13_3,
};
