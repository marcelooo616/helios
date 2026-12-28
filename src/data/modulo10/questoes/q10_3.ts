import type { CesgranrioQuestion } from '../../../types/course';

export const questoes10_3: CesgranrioQuestion[] = [
  {
    id: 'q10_3_1',
    topicTag: 'Verificação de Interfaces e Estados Operacionais',
    sectionId: 'mod10-sec3',
    difficulty: 'Média',
    statement:
      'Ao executar show ip interface brief no roteador R1, o analista observou a seguinte linha para a interface de conexão WAN:\n\nGigabitEthernet0/0/1  209.165.200.225  YES  manual  up  down\n\nO diagnóstico mais provável para o estado apresentado e a camada afetada são:',
    options: [
      {
        letter: 'A',
        text: 'Desligamento administrativo na Camada 1, exigindo o comando no shutdown.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Quando há desligamento administrativo, Status aparece como administratively down, e não como up.',
      },
      {
        letter: 'B',
        text: 'Cabo Ethernet rompido na Camada 1, pois Protocol sempre indica falha física.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Falha física de cabo resulta em down/down; Protocol refere-se à Camada 2 (enlace), não à Camada 1.',
      },
      {
        letter: 'C',
        text: 'Ausência de rota estática padrão na Camada 3, bloqueando a subida da porta.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A existência ou ausência de rotas estáticas na tabela L3 não impede a subida de Status e Protocol.',
      },
      {
        letter: 'D',
        text: 'Falha de protocolo de enlace na Camada 2, como encapsulamento ou keepalive.',
      },
      {
        letter: 'E',
        text: 'Endereço IPv4 inválido na interface, pois o campo OK? exibe valor YES.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O valor YES na coluna OK? confirma justamente que o endereço atribuído é válido e foi aceito.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No estado up/down, a Camada 1 (Status = up) está operacional, mas a Camada 2 (Protocol = down) falhou — geralmente por incompatibilidade de encapsulamento, perda de keepalives ou ausência de clock rate em interfaces seriais.',
  },
  {
    id: 'q10_3_2',
    topicTag: 'Verificação de Interfaces e Estados Operacionais',
    sectionId: 'mod10-sec3',
    difficulty: 'Média',
    statement:
      'Para investigar lentidão na LAN, o engenheiro precisa ver o texto de description, o modo duplex, a velocidade e erros CRC da porta GigabitEthernet0/0/0.\n\nO comando Cisco IOS mais adequado para obter esses dados em uma única saída é:',
    options: [
      {
        letter: 'A',
        text: 'show interfaces gigabitethernet 0/0/0',
      },
      {
        letter: 'B',
        text: 'show ip interface gigabitethernet 0/0/0',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Mostra parâmetros L3 IPv4 (IP, broadcast, MTU, helper-address), mas omite duplex e contadores CRC.',
      },
      {
        letter: 'C',
        text: 'show ipv6 interface gigabitethernet 0/0/0',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Exibe parâmetros L3 IPv6 (link-local, GUA e grupos multicast), sem estatísticas físicas de duplex ou CRC.',
      },
      {
        letter: 'D',
        text: 'show ip route | include 0/0/0',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Filtra apenas a tabela de roteamento L3 e não exibe description, duplex, velocidade nem contadores de erro.',
      },
      {
        letter: 'E',
        text: 'show ip interface brief | include 0/0/0',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O resumo brief exibe apenas IP, OK?, Method, Status e Protocol, omitindo description, duplex e CRC.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O comando show interfaces <id> reúne as estatísticas detalhadas de Camada 1 e Camada 2: description, endereço MAC, MTU, velocidade, modo duplex, tipo de mídia (RJ45), keepalive e contadores de erros e CRC.',
  },
  {
    id: 'q10_3_3',
    topicTag: 'Verificação de Interfaces e Estados Operacionais',
    sectionId: 'mod10-sec3',
    difficulty: 'Difícil',
    statement:
      'Ao auditar show ipv6 interface g0/0/0 em um roteador dual-stack, o analista encontrou os grupos multicast FF02::1 e FF02::2, além do endereço link-local FE80::201:42FF:FE9C:5A01.\n\nSobre esses elementos exibidos pelo comando, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'FF02::1 identifica apenas roteadores IPv6 no link e FF02::2 identifica todos os nós.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Os significados estão trocados: FF02::1 abrange todos os nós no link local e FF02::2 abrange todos os roteadores.',
      },
      {
        letter: 'B',
        text: 'FE80::201:42FF:FE9C:5A01 é um endereço unicast global roteável na Internet pública.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O prefixo FE80::/10 corresponde a endereços link-local, válidos exclusivamente no segmento de rede local.',
      },
      {
        letter: 'C',
        text: 'A saída de show ip interface brief já inclui os grupos multicast FF02::1 e FF02::2.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O comando IPv4 resumido não exibe informações nem grupos multicast do protocolo IPv6.',
      },
      {
        letter: 'D',
        text: 'A presença de FF02::2 indica que o endereço GUA foi atribuído manualmente via DHCPv4.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'DHCPv4 trata apenas de IPv4; FF02::2 refere-se ao grupo multicast de todos os roteadores IPv6 no link.',
      },
      {
        letter: 'E',
        text: 'FF02::1 representa todos os nós no link e FF02::2 representa todos os roteadores no link.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Em show ipv6 interface, o grupo multicast FF02::1 alcança todos os nós IPv6 no link local, enquanto FF02::2 alcança todos os roteadores IPv6 no link local (habilitado quando o dispositivo atua como roteador IPv6).',
  },
];
