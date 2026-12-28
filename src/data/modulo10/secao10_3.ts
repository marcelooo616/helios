import type { LessonSection } from '../../types/course';
import { questoes10_3 } from './questoes/q10_3';

export const secao10_3: LessonSection = {
  id: 'mod10-sec3',
  numero: '10.3',
  titulo: 'Verificação de Interfaces e Estados Operacionais',
  tempoLeituraMin: 8,
  palavrasChave: [
    'show ip interface brief',
    'show ipv6 interface brief',
    'show interfaces',
    'show ip interface',
    'show ipv6 interface',
    'status',
    'protocol',
    'link-local',
    'duplex',
    'troubleshooting',
  ],
  resumoCurto:
    'Domínio dos principais comandos Cisco IOS de verificação resumida e detalhada de interfaces IPv4 e IPv6, além da matriz de diagnóstico dos estados Status e Protocol (Camadas 1 e 2).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Configurar as interfaces não encerra o trabalho do analista de infraestrutura: é indispensável validar se os endereços foram aceitos corretamente, se os cabos e protocolos de enlace subiram e se não há erros de transmissão ou incompatibilidades de duplex e velocidade. O Cisco IOS disponibiliza comandos de verificação em diferentes níveis de granularidade, tanto para IPv4 quanto para IPv6.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Resumo Rápido: show ip interface brief e show ipv6 interface brief',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Os comandos com a palavra-chave brief exibem uma visão tabular consolidada de todas as interfaces do roteador, sendo o ponto de partida padrão em qualquer rotina de diagnóstico (troubleshooting). No IPv6, além do endereço unicast global (GUA) configurado, a saída destaca o endereço link-local (FE80::) gerado automaticamente.',
    },
    {
      tipo: 'codigo',
      titulo: 'Verificação resumida de interfaces IPv4 e IPv6 no R1',
      linguagem: 'cisco',
      codigo: `R1# show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0/0   192.168.10.1    YES manual up                    up
GigabitEthernet0/0/1   209.165.200.225 YES manual up                    up
Vlan1                  unassigned      YES unset  administratively down down

R1# show ipv6 interface brief
GigabitEthernet0/0/0   [up/up]
    FE80::201:42FF:FE9C:5A01
    2001:DB8:ACAD:10::1
GigabitEthernet0/0/1   [up/up]
    FE80::201:42FF:FE9C:5A02
    2001:DB8:FEED:224::1
Vlan1                  [administratively down/down]
    unassigned`,
      observacao:
        'Em show ip interface brief, a coluna Method indica como o IP foi atribuído (manual, DHCP, NVRAM ou unset) e OK? confirma se o endereço é válido. Status reflete a Camada 1 (Física) e Protocol reflete a Camada 2 (Enlace).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Matriz de Diagnóstico dos Estados Status / Protocol',
    },
    {
      tipo: 'tabela',
      legenda: 'Interpretação das quatro combinações possíveis entre Status (L1) e Protocol (L2)',
      cabecalhos: ['Status (Camada 1)', 'Protocol (Camada 2)', 'Causa Mais Provável', 'Ação Corretiva'],
      linhas: [
        [
          'administratively down',
          'down',
          'Interface desligada manualmente ou em estado padrão de fábrica (shutdown).',
          'Acessar a interface e executar o comando no shutdown.',
        ],
        [
          'down',
          'down',
          'Problema físico: cabo desconectado, partido, tipo incorreto ou porta vizinha desligada.',
          'Verificar cabeamento, transceptor/conector RJ45 e energia/status do equipamento vizinho.',
        ],
        [
          'up',
          'down',
          'Problema na camada de enlace (L2): encapsulamento incompatível, falha de keepalive ou clock rate ausente em serial.',
          'Conferir encapsulamento, keepalives e parâmetros de enlace em ambas as pontas.',
        ],
        [
          'up',
          'up',
          'Camada física e protocolo de enlace operando normalmente.',
          'Prosseguir para validação de camada de rede (IP, máscara, ACLs e roteamento).',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Estatísticas Detalhadas e Comandos Específicos por Protocolo',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando o resumo brief não basta para isolar o problema, o administrador recorre aos comandos detalhados: show interfaces exibe estatísticas de Camada 1 e 2 (incluindo a description configurada, tipo de mídia, velocidade e modo duplex), enquanto show ip interface e show ipv6 interface focam nos parâmetros de Camada 3.',
    },
    {
      tipo: 'codigo',
      titulo: 'Inspeção detalhada de G0/0/0 com show interfaces, show ip interface e show ipv6 interface',
      linguagem: 'cisco',
      codigo: `R1# show interfaces gigabitethernet 0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
  Hardware is ISR4321-2x1GE, address is a0f8.4910.4210 (bia a0f8.4910.4210)
  Description: Link to LAN
  Internet address is 192.168.10.1/24
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
  Encapsulation ARPA, loopback not set
  Keepalive set (10 sec)
  Full Duplex, 100Mbps, link type is auto, media type is RJ45
  5 minute input rate 0 bits/sec, 0 packets/sec
  0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored

R1# show ip interface gigabitethernet 0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
  Internet address is 192.168.10.1/24
  Broadcast address is 255.255.255.255
  Address determined by setup command
  MTU is 1500 bytes
  Helper address is not set
  Directed broadcast forwarding is disabled
  Split horizon is enabled

R1# show ipv6 interface gigabitethernet 0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
  IPv6 is enabled, link-local address is FE80::201:42FF:FE9C:5A01
  Description: Link to LAN
  Global unicast address(es):
    2001:DB8:ACAD:10::1, subnet is 2001:DB8:ACAD:10::/64
  Joined group address(es):
    FF02::1
    FF02::2
    FF02::1:FF00:1
    FF02::1:FF9C:5A01`,
      observacao:
        'Em show ipv6 interface, FF02::1 identifica todos os nós IPv6 no link local e FF02::2 identifica todos os roteadores no link local (presente apenas quando o roteamento IPv6 está ativo no dispositivo).',
    },
    {
      tipo: 'tabela',
      legenda: 'Guia rápido de seleção de comandos de verificação de interfaces',
      cabecalhos: ['Comando', 'Escopo Principal', 'Informações em Destaque'],
      linhas: [
        [
          'show ip interface brief',
          'Resumo IPv4 de todas as interfaces',
          'IP, OK?, Method, Status (L1) e Protocol (L2). Não exibe a máscara nem a description.',
        ],
        [
          'show ipv6 interface brief',
          'Resumo IPv6 de todas as interfaces',
          'Status [up/up], endereço link-local (FE80::) e endereços GUA.',
        ],
        [
          'show interfaces [id]',
          'Estatísticas físicas e de enlace (L1/L2)',
          'Description, MAC, MTU, duplex, velocidade, mídia (RJ45), keepalive e contadores de erros/CRC.',
        ],
        [
          'show ip interface [id]',
          'Parâmetros IPv4 detalhados (L3)',
          'IP/prefixo, broadcast, MTU, helper-address, ACLs e split horizon.',
        ],
        [
          'show ipv6 interface [id]',
          'Parâmetros IPv6 detalhados (L3)',
          'Description, link-local, GUA/sub-rede, grupos multicast (FF02::1, FF02::2, solicited-node).',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Ao investigar lentidão ou perda intermitente de pacotes em um enlace Ethernet, comece por show ip interface brief para descartar queda administrativa. Em seguida, use show interfaces <id> para verificar incompatibilidade de duplex (ex.: um lado em Full Duplex e outro em Half Duplex), contadores de erros CRC ou colisões crescentes.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atenção a duas distinções que a Cesgranrio adora cobrar: (1) show ip interface brief NÃO mostra a máscara de sub-rede nem o texto do comando description — para ver a description ou detalhes de duplex/mídia/erros, deve-se usar show interfaces; e (2) o estado up/down aponta falha de Camada 2 (protocolo de linha), enquanto down/down indica falha física de Camada 1.',
    },
  ],
  practiceQuestions: questoes10_3,
};
