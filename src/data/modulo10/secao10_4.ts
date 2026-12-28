import type { LessonSection } from '../../types/course';
import { questoes10_4 } from './questoes/q10_4';

export const secao10_4: LessonSection = {
  id: 'mod10-sec4',
  numero: '10.4',
  titulo: 'Tabelas de Roteamento IPv4 e IPv6',
  tempoLeituraMin: 6,
  palavrasChave: [
    'show ip route',
    'show ipv6 route',
    'tabela de roteamento',
    'connected',
    'local',
    'rota estatica',
    '/32',
    '/128',
    'directly connected',
    'longest prefix match',
  ],
  resumoCurto:
    'Inspeção e leitura das tabelas de roteamento IPv4 e IPv6 por meio de show ip route e show ipv6 route, compreendendo códigos de origem (C, L, S, O), rotas de host locais (/32 e /128) e a anatomia de cada entrada.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Assim que uma interface de roteador é configurada com endereço IP e transita para o estado up/up, o Cisco IOS insere automaticamente duas entradas na tabela de roteamento correspondente: uma rota diretamente conectada (C), representando toda a sub-rede alcançável naquele enlace, e uma rota local (L), representando o endereço específico da própria interface do roteador.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Saídas de show ip route e show ipv6 route no Roteador R1',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Os comandos show ip route (IPv4) e show ipv6 route (IPv6) permitem auditar quais redes o roteador conhece e por qual interface ou próximo salto encaminhará os pacotes. Repare na diferença entre as máscaras de rota local: /32 no IPv4 (todos os 32 bits fixos) e /128 no IPv6 (todos os 128 bits fixos).',
    },
    {
      tipo: 'codigo',
      titulo: 'Tabelas de roteamento IPv4 e IPv6 do roteador R1 após ativar G0/0/0 e G0/0/1',
      linguagem: 'cisco',
      codigo: `R1# show ip route
Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area
       * - candidate default

      192.168.10.0/24 is variably subnetted, 2 subnets, 2 masks
C        192.168.10.0/24 is directly connected, GigabitEthernet0/0/0
L        192.168.10.1/32 is directly connected, GigabitEthernet0/0/0
      209.165.200.0/24 is variably subnetted, 2 subnets, 2 masks
C        209.165.200.224/30 is directly connected, GigabitEthernet0/0/1
L        209.165.200.225/32 is directly connected, GigabitEthernet0/0/1

R1# show ipv6 route
IPv6 Routing Table - default - 5 entries
Codes: C - Connected, L - Local, S - Static, U - Per-user Static route
       O - OSPF, B - BGP, D - EIGRP
C   2001:DB8:ACAD:10::/64 [0/0]
     via GigabitEthernet0/0/0, directly connected
L   2001:DB8:ACAD:10::1/128 [0/0]
     via GigabitEthernet0/0/0, directly connected
C   2001:DB8:FEED:224::/64 [0/0]
     via GigabitEthernet0/0/1, directly connected
L   2001:DB8:FEED:224::1/128 [0/0]
     via GigabitEthernet0/0/1, directly connected
L   FF00::/8 [0/0]
     via Null0, receive`,
      observacao:
        'A entrada L FF00::/8 via Null0 aparece automaticamente nas tabelas de roteamento IPv6 do Cisco IOS para tratamento de tráfego multicast destinado ao próprio roteador. Em IPv6, o roteamento unicast exige também o comando global ipv6 unicast-routing para encaminhar pacotes entre interfaces.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Códigos Principais das Tabelas de Roteamento',
    },
    {
      tipo: 'tabela',
      legenda: 'Principais códigos de origem de rota no Cisco IOS',
      cabecalhos: ['Código', 'Origem da Rota', 'Prefixo Típico', 'Observação Essencial'],
      linhas: [
        [
          'C',
          'Connected (Diretamente conectada)',
          'Prefixo da sub-rede (ex.: /24, /30, /64)',
          'Criada automaticamente quando a interface com IP entra em up/up.',
        ],
        [
          'L',
          'Local (Interface do roteador)',
          '/32 (IPv4) ou /128 (IPv6)',
          'Identifica exatamente o IP atribuído à interface para pacotes destinados ao próprio roteador.',
        ],
        [
          'S',
          'Static (Estática)',
          'Qualquer prefixo definido manualmente',
          'Configurada pelo administrador; S* indica rota estática padrão (0.0.0.0/0 ou ::/0).',
        ],
        [
          'O',
          'OSPF',
          'Aprendida dinamicamente',
          'Protocolo de roteamento dinâmico de estado de enlace (distância administrativa 110).',
        ],
        [
          'D',
          'EIGRP',
          'Aprendida dinamicamente',
          'Protocolo avançado de vetor de distância (distância administrativa 90 interno).',
        ],
        [
          '*',
          'Candidate default',
          '0.0.0.0/0 (IPv4)',
          'Marca a rota candidata a gateway de último recurso quando não há correspondência mais específica.',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Anatomia de uma Entrada de Rota',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Origem da rota',
          texto:
            'Indica como o roteador aprendeu o destino (C para conectada, L para local, S para estática ou letra do protocolo dinâmico).',
        },
        {
          rotulo: 'Rede de destino e prefixo',
          texto:
            'Endereço da sub-rede ou do host específico seguido do comprimento do prefixo (ex.: 192.168.10.0/24 ou 192.168.10.1/32). Em caso de múltiplas entradas compatíveis, o roteador sempre escolhe a correspondência de prefixo mais longo (longest prefix match).',
        },
        {
          rotulo: 'Distância administrativa e métrica [AD/Métrica]',
          texto:
            'Visível nas saídas IPv6 (ex.: [0/0] para rotas conectadas e locais) e em rotas estáticas/dinâmicas IPv4. Quanto menor a distância administrativa, mais confiável é a fonte da rota.',
        },
        {
          rotulo: 'Interface de saída e próximo salto',
          texto:
            'Para rotas diretamente conectadas (C), indica diretamente a interface física pela qual o pacote deve sair (ex.: GigabitEthernet0/0/0). Para rotas remotas, informa também ou apenas o endereço de próximo salto (next-hop).',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Se um roteador não exibe a sub-rede de uma LAN em show ip route mesmo após a configuração do endereço IP, verifique primeiro show ip interface brief: quase sempre a interface está em administratively down/down (faltou no shutdown) ou down/down (problema de cabo). Rotas C e L desaparecem imediatamente da tabela se a interface sair de up/up.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Ponto recorrente nas provas de infraestrutura: o código L (Local) foi introduzido no IOS 15 para identificar o endereço exato da interface do roteador com máscara /32 no IPv4 e /128 no IPv6, não devendo ser confundido com C (Connected), que representa toda a sub-rede (/24, /30 ou /64). Além disso, em IPv6, a entrada L FF00::/8 aponta para Null0.',
    },
  ],
  practiceQuestions: questoes10_4,
};
