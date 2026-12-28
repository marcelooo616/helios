import type { LessonSection } from '../../types/course';
import { questoes9_4 } from './questoes/q9_4';

export const secao9_4: LessonSection = {
  id: 'mod9-sec4',
  numero: '9.4',
  titulo: 'Neighbor Discovery (ND) e Mensagens ICMPv6',
  tempoLeituraMin: 6,
  palavrasChave: [
    'neighbor discovery',
    'ndp',
    'icmpv6',
    'rfc 4861',
    'ns',
    'na',
    'rs',
    'ra',
    'redirect',
    'slaac',
    'dad',
  ],
  resumoCurto:
    'Substituição do ARP no IPv6 pelo protocolo Neighbor Discovery (ND/NDP) sobre ICMPv6 (RFC 4861): funções essenciais e os cinco tipos de mensagem (RS, RA, NS, NA e Redirect).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O protocolo IPv6 eliminou completamente o conceito de broadcast na camada de rede e, com isso, não utiliza o protocolo ARP. Em seu lugar, as redes IPv6 empregam o protocolo Neighbor Discovery (ND ou NDP — Descoberta de Vizinhos), padronizado pela RFC 4861 e encapsulado diretamente sobre mensagens ICMPv6.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Funções Principais do Protocolo Neighbor Discovery',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Resolução de endereços (IPv6 para MAC)',
          texto:
            'Descobre o endereço de Camada 2 (MAC) de um vizinho no mesmo enlace a partir de seu endereço IPv6 conhecido, usando mensagens NS e NA.',
        },
        {
          rotulo: 'Descoberta de roteadores e autoconfiguração',
          texto:
            'Permite que hosts localizem roteadores no enlace local e obtenham informações de prefixo de rede e gateway padrão (suporte ao SLAAC — Stateless Address Autoconfiguration) por meio de RS e RA.',
        },
        {
          rotulo: 'Serviços de redirecionamento',
          texto:
            'Permite que um roteador informe ao host um melhor próximo salto (next-hop) para alcançar determinado destino IPv6 por meio da mensagem Redirect.',
        },
        {
          rotulo: 'Detecção de endereço duplicado (DAD)',
          texto:
            'Antes de ativar um novo endereço unicast IPv6, o dispositivo envia uma mensagem NS para verificar se outro host no mesmo enlace já utiliza aquele endereço.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'As Cinco Mensagens ICMPv6 do Neighbor Discovery (RFC 4861)',
    },
    {
      tipo: 'tabela',
      legenda: 'Classificação oficial das cinco mensagens do protocolo Neighbor Discovery (ICMPv6)',
      cabecalhos: ['Sigla / Mensagem', 'Tipo ICMPv6', 'Origem -> Destino', 'Endereço IPv6 de Destino Típico', 'Finalidade Principal'],
      linhas: [
        [
          'RS (Router Solicitation)',
          '133',
          'Host -> Roteadores',
          'FF02::2 (All-Routers multicast)',
          'Solicita imediatamente informações de roteador e prefixo ao iniciar na rede.',
        ],
        [
          'RA (Router Advertisement)',
          '134',
          'Roteador -> Hosts',
          'FF02::1 (All-Nodes) ou Unicast',
          'Anuncia prefixo, gateway padrão (link-local), MTU e flags SLAAC/DHCPv6.',
        ],
        [
          'NS (Neighbor Solicitation)',
          '135',
          'Dispositivo -> Dispositivo',
          'FF02::1:FFxx:xxxx (Solicited-Node)',
          'Resolve IPv6 em MAC, realiza DAD e verifica acessibilidade de vizinho (NUD).',
        ],
        [
          'NA (Neighbor Advertisement)',
          '136',
          'Dispositivo -> Dispositivo',
          'Unicast (resposta) ou FF02::1',
          'Responde à NS informando o endereço MAC ou anuncia mudança de endereço.',
        ],
        [
          'Redirect (Redirecionamento)',
          '137',
          'Roteador -> Host',
          'Unicast (host remetente)',
          'Informa ao host um melhor roteador de próximo salto para um destino específico.',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em Cisco IOS, para que um roteador envie mensagens Router Advertisement (RA) com prefixos IPv6 aos hosts da LAN e habilite o roteamento IPv6, o comando global ipv6 unicast-routing deve estar ativo. Por padrão em roteadores Cisco, esse recurso vem desabilitado.',
    },
    {
      tipo: 'callout',
      variante: 'atencao',
      titulo: 'Agrupamento por Comunicação',
      texto:
        'Separe claramente os dois pares de mensagens do ND: NS (135) e NA (136) atuam na comunicação dispositivo-para-dispositivo (substituindo diretamente o par ARP Request/Reply); já RS (133) e RA (134) atuam na comunicação host-para-roteador (descoberta de gateway e autoconfiguração SLAAC).',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A banca Cesgranrio costuma cobrar a equivalência exata entre IPv4 e IPv6: ARP Request equivale a Neighbor Solicitation (NS, tipo 135) e ARP Reply equivale a Neighbor Advertisement (NA, tipo 136). Também é muito frequente a troca intencional dos endereços multicast reservados: FF02::1 representa todos os nós (hosts e roteadores) e FF02::2 representa todos os roteadores no link local.',
    },
  ],
  practiceQuestions: questoes9_4,
};
