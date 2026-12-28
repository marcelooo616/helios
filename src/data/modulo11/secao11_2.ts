import type { LessonSection } from '../../types/course';
import { questoes11_2 } from './questoes/q11_2';

export const secao11_2: LessonSection = {
  id: 'mod11-sec2',
  numero: '11.2',
  titulo: 'Tipos de Transmissão IPv4: Unicast, Broadcast e Multicast',
  tempoLeituraMin: 6,
  palavrasChave: [
    'unicast',
    'broadcast',
    'broadcast limitado',
    'broadcast direcionado',
    'multicast',
    'classe d',
    '224.0.0.0/4',
    'igmp',
    '01-00-5e',
  ],
  resumoCurto:
    'Diferenças técnicas e operacionais entre transmissões um-para-um (unicast), um-para-todos (broadcast limitado e direcionado) e um-para-um-grupo (multicast na faixa 224.0.0.0/4).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Na camada de rede, o endereço IPv4 de destino determina quem deverá processar o pacote recebido na rede local ou remota. O protocolo IPv4 suporta três modos fundamentais de comunicação: unicast, broadcast e multicast. A escolha do modo impacta diretamente o uso de banda, o consumo de CPU dos hosts e o comportamento de switches e roteadores.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo entre os três tipos de transmissão IPv4',
      cabecalhos: ['Tipo de Transmissão', 'Relação', 'Destino IPv4 Típico', 'Propagado por Roteador?', 'Exemplos Reais'],
      linhas: [
        ['Unicast', 'Um para um (1:1)', 'IP individual de um host (ex.: 192.168.10.25)', 'Sim (roteamento normal)', 'HTTP/HTTPS, SSH, DNS unicast, ping'],
        ['Broadcast Limitado', 'Um para todos na LAN (1:N)', '255.255.255.255', 'Não (descartado na interface)', 'DHCP Discover, consultas locais'],
        ['Broadcast Direcionado', 'Um para todos da sub-rede (1:N)', 'Bits de host todos = 1 (ex.: 192.168.10.255/24)', 'Bloqueado por padrão (RFC 2644)', 'Diagnóstico legado / Wake-on-LAN'],
        ['Multicast', 'Um para um grupo (1:G)', '224.0.0.0 a 239.255.255.255 (/4)', 'Depende da faixa (não para 224.0.0.0/24)', 'OSPF, RIPv2, EIGRP, IPTV, VRRP'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Unicast: Comunicação Ponto a Ponto Lógica',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A transmissão unicast envia um pacote de um único host de origem para exatamente um host de destino especificado no cabeçalho IPv4. É o padrão predominante na internet e nas redes corporativas. O endereço de origem de qualquer pacote IPv4 deve sempre ser um endereço unicast válido — jamais um endereço de broadcast ou multicast.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Broadcast: Limitado vs. Direcionado',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Broadcast limitado (255.255.255.255)',
          texto:
            'Alcança todos os hosts conectados ao mesmo domínio de broadcast local. Um roteador jamais encaminha um pacote destinado a 255.255.255.255 para outra interface. É utilizado, por exemplo, na mensagem DHCP Discover quando o cliente ainda não conhece sua rede nem seu servidor.',
        },
        {
          rotulo: 'Broadcast direcionado (todos os bits de host = 1)',
          texto:
            'Refere-se a uma sub-rede específica, como 172.16.4.255 para a rede 172.16.4.0/24. Em teoria pode ser roteado até a sub-rede de destino, porém a RFC 2644 determinou que roteadores modernos desativem o encaminhamento de broadcast direcionado por padrão (no Cisco IOS: no ip directed-broadcast) para impedir ataques de amplificação DDoS como o Smurf Attack.',
        },
        {
          rotulo: 'Impacto no processamento',
          texto:
            'Em Ethernet, pacotes de broadcast IPv4 utilizam o endereço MAC de destino FF-FF-FF-FF-FF-FF. Todas as placas de rede do segmento são obrigadas a receber o quadro e interromper a CPU para inspecioná-lo nas camadas superiores.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Multicast: Entrega Eficiente para Grupos (224.0.0.0/4)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O multicast permite enviar um único fluxo de pacotes para um grupo específico de hosts interessados, reduzindo drasticamente a largura de banda consumida em comparação com múltiplos fluxos unicast ou a poluição causada pelo broadcast. Os endereços multicast ocupam a antiga Classe D (224.0.0.0 a 239.255.255.255) e são gerenciados dinamicamente entre hosts e roteadores pelo protocolo IGMP (Internet Group Management Protocol).',
    },
    {
      tipo: 'tabela',
      legenda: 'Subfaixas e endereços multicast IPv4 reservados de maior incidência em provas',
      cabecalhos: ['Endereço / Bloco', 'Escopo / Finalidade', 'Protocolo ou Grupo'],
      linhas: [
        ['224.0.0.0/24', 'Link-Local (TTL = 1, não roteado)', 'Bloco de controle de rede local'],
        ['224.0.0.1', 'Todos os hosts multicast da LAN', 'Descoberta e consultas locais'],
        ['224.0.0.2', 'Todos os roteadores multicast da LAN', 'Comunicação com roteadores locais'],
        ['224.0.0.5 / 224.0.0.6', 'Roteadores OSPF / DR e BDR', 'Protocolo de roteamento OSPF'],
        ['224.0.0.9', 'Todos os roteadores RIPv2', 'Protocolo de roteamento RIPv2'],
        ['224.0.0.10', 'Todos os roteadores EIGRP', 'Protocolo de roteamento EIGRP'],
        ['224.0.0.18', 'Roteadores redundantes', 'VRRP (Virtual Router Redundancy)'],
        ['224.0.0.22', 'Roteadores multicast', 'Relatórios de associação IGMPv3'],
        ['239.0.0.0/8', 'Administrativamente escopado (RFC 2365)', 'Equivalente privado interno para IPTV/VoIP'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Mapeamento de endereço IPv4 Multicast para MAC Ethernet e proteção IOS',
      linguagem: 'text',
      codigo: `Mapeamento IPv4 Multicast -> MAC Ethernet (RFC 1112 / IANA):
- Prefixo MAC fixo multicast IPv4:  01-00-5E (primeiros 24 bits)
- 25º bit do MAC:                   sempre 0 (faixa 01-00-5E-00-00-00 a 01-00-5E-7F-FF-FF)
- Últimos 23 bits do MAC:           copiados dos 23 bits menos significativos do IPv4

Exemplo: OSPF AllSPFRouters = 224.0.0.5
-> Últimos 23 bits em hex: 00-00-05
-> MAC multicast resultante: 01-00-5E-00-00-05

Comando Cisco IOS para manter bloqueado o broadcast direcionado:
Router(config-if)# no ip directed-broadcast`,
      observacao:
        'Como um IPv4 multicast possui 28 bits variáveis após o prefixo fixo 1110, mas o MAC Ethernet aproveita apenas os 23 bits finais, ocorre uma sobreposição de 32 endereços multicast diferentes mapeados para o mesmo MAC físico (2^5 = 32).',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em redes corporativas com IPTV ou transmissão ao vivo interna, habilitar IGMP Snooping nos switches de acesso evita que quadros multicast sejam inundados para todas as portas da VLAN como se fossem broadcast. O switch aprende quais portas realmente possuem assinantes do grupo e entrega o fluxo apenas a elas.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atenção à pegadinha clássica: pacotes multicast do bloco 224.0.0.0/24 são enviados com TTL igual a 1 e não atravessam roteadores, diferentemente do multicast roteável globalmente ou do bloco privado 239.0.0.0/8. Além disso, o protocolo IPv6 eliminou completamente o conceito de broadcast, substituindo-o por multicast.',
    },
  ],
  practiceQuestions: questoes11_2,
};
