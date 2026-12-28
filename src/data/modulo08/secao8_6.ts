import type { LessonSection } from '../../types/course';
import { questoes8_6 } from './questoes/q8_6';

export const secao8_6: LessonSection = {
  id: 'mod8-sec6',
  numero: '8.6',
  titulo: 'Tabelas de Roteamento do Roteador, Rotas Estáticas e Dinâmicas',
  tempoLeituraMin: 8,
  palavrasChave: [
    'tabela de roteamento',
    'show ip route',
    'diretamente conectada',
    'rota estatica',
    'rota dinamica',
    'rota padrao',
    'ospf',
    'codigos ios',
    'gateway de ultimo recurso',
  ],
  resumoCurto:
    'Os três tipos de entradas em tabelas de roteamento, comparativo entre roteamento estático e dinâmico e interpretação completa do comando Cisco IOS show ip route.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A tabela de roteamento de um roteador armazena todas as redes conhecidas e indica para qual próximo salto ou interface de saída os pacotes devem ser encaminhados. No Cisco IOS, ela é consultada pelo comando show ip route (IPv4) ou show ipv6 route (IPv6).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Os Três Tipos de Entradas na Tabela de Roteamento',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Redes diretamente conectadas (C e L)',
          texto:
            'Adicionadas automaticamente pelo roteador assim que uma interface recebe um endereço IP válido e é ativada (status up/up). O código C representa a rede conectada e o código L identifica o endereço IP exato da interface local (/32 no IPv4).',
        },
        {
          rotulo: 'Redes remotas (S, O, D, R)',
          texto:
            'Redes às quais o roteador não está conectado diretamente. Podem ser aprendidas manualmente por meio de rotas estáticas (S) ou automaticamente por protocolos de roteamento dinâmico (como OSPF — código O).',
        },
        {
          rotulo: 'Rota padrão / Default Route (S* ou 0.0.0.0/0)',
          texto:
            'Atua como gateway de último recurso (gateway of last resort). É utilizada somente quando nenhuma outra entrada mais específica da tabela corresponde ao IP de destino do pacote.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Roteamento Estático vs. Roteamento Dinâmico',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo operacional entre roteamento estático e dinâmico',
      cabecalhos: ['Critério', 'Roteamento Estático', 'Roteamento Dinâmico'],
      linhas: [
        [
          'Configuração',
          'Manual, rota por rota, pelo administrador.',
          'Automática, por troca de mensagens entre roteadores.',
        ],
        [
          'Alteração de topologia',
          'Exige ajuste manual pelo administrador.',
          'Descobre mudanças e recalcula rotas automaticamente.',
        ],
        [
          'Falha de enlace / roteador',
          'Não comuta sozinho para caminho alternativo (sem failover automático).',
          'Encontra e ativa novo melhor caminho automaticamente.',
        ],
        [
          'Cenário recomendado',
          'Redes pequenas, caminhos únicos ou rota padrão combinada com dinâmico.',
          'Redes médias e grandes, com múltiplos caminhos redundantes.',
        ],
        [
          'Risco de erro humano',
          'Elevado em redes grandes devido ao grande volume de comandos manuais.',
          'Menor após configuração inicial padronizada.',
        ],
        [
          'Propagação de rota padrão',
          'Configurada individualmente em cada roteador.',
          'Pode compartilhar automaticamente a rota padrão estática configurada na borda.',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Interpretando a Saída do Comando show ip route (Cisco IOS)',
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo real de saída do comando show ip route no roteador R1',
      linguagem: 'cisco',
      codigo:
        'R1# show ip route\n' +
        'Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP\n' +
        '       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area\n' +
        '       * - candidate default, U - per-user static route\n\n' +
        'Gateway of last resort is 209.165.200.226 to network 0.0.0.0\n\n' +
        'S*    0.0.0.0/0 [1/0] via 209.165.200.226\n' +
        '      10.0.0.0/24 is subnetted, 1 subnets\n' +
        'O        10.1.1.0 [110/2] via 209.165.200.226, 00:15:32, GigabitEthernet0/0/1\n' +
        '      192.168.10.0/24 is variably subnetted, 2 subnets, 2 masks\n' +
        'C        192.168.10.0/24 is directly connected, GigabitEthernet0/0/0\n' +
        'L        192.168.10.1/32 is directly connected, GigabitEthernet0/0/0\n' +
        '      209.165.200.0/24 is variably subnetted, 2 subnets, 2 masks\n' +
        'C        209.165.200.224/30 is directly connected, GigabitEthernet0/0/1\n' +
        'L        209.165.200.225/32 is directly connected, GigabitEthernet0/0/1',
      observacao:
        'Na linha "O 10.1.1.0 [110/2] via 209.165.200.226", o código O indica OSPF, 110 é a distância administrativa, 2 é a métrica e 209.165.200.226 é o endereço do próximo salto.',
    },
    {
      tipo: 'tabela',
      legenda: 'Principais códigos da coluna esquerda no show ip route (Cisco IOS)',
      cabecalhos: ['Código', 'Significado', 'Tipo de Origem'],
      linhas: [
        ['C', 'Connected (diretamente conectada)', 'Automática (interface IP up/up)'],
        ['L', 'Local (IP exato da interface, /32 em IPv4)', 'Automática (interface IP up/up)'],
        ['S', 'Static (rota estática)', 'Manual (configurada pelo administrador)'],
        ['S*', 'Static candidate default (rota padrão 0.0.0.0/0)', 'Manual (gateway de último recurso)'],
        ['O', 'OSPF (Open Shortest Path First)', 'Dinâmica (protocolo de roteamento)'],
        ['D / R', 'EIGRP (D) e RIP (R)', 'Dinâmica (outros protocolos reais do Cisco IOS)'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em redes corporativas reais, raramente se escolhe apenas um tipo de roteamento. A arquitetura mais comum combina roteamento dinâmico (como OSPF) no núcleo e entre filiais com uma rota estática padrão (S* 0.0.0.0/0) apontando para o provedor de Internet na borda — podendo essa rota padrão ser redistribuída dinamicamente aos roteadores internos.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Em questões de leitura de CLI Cisco IOS, a Cesgranrio cobra com frequência a diferença entre os códigos C e L: C aponta a rede/sub-rede inteira (ex.: 192.168.10.0/24), enquanto L aponta exclusivamente o endereço IP atribuído à interface do próprio roteador com máscara /32 (ex.: 192.168.10.1/32). Também é clássico confundir S* (rota padrão estática) com falha de roteamento.',
    },
  ],
  practiceQuestions: questoes8_6,
};
