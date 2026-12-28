import type { CesgranrioQuestion } from '../../../types/course';

export const questoes12_5: CesgranrioQuestion[] = [
  {
    id: 'q12_5_1',
    topicTag: 'Endereços Multicast IPv6 Bem Conhecidos e Nó Solicitado',
    sectionId: 'mod12-sec5',
    difficulty: 'Fácil',
    statement:
      'Ao habilitar o comando global ipv6 unicast-routing em um roteador Cisco IOS, a interface conectada à LAN ingressa automaticamente em um grupo multicast reservado para receber mensagens RS (Router Solicitation) enviadas por estações.\n\nO endereço multicast IPv6 bem conhecido correspondente a todos os roteadores no enlace local é:',
    options: [
      {
        letter: 'A',
        text: 'FF02::1',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'FF02::1 representa o grupo de todos os nós (hosts e roteadores), não apenas dos roteadores.',
      },
      {
        letter: 'B',
        text: 'FE80::2',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'FE80::2 é um endereço unicast Link-Local comum, não um endereço multicast (prefixo FF00::/8).',
      },
      {
        letter: 'C',
        text: 'FF02::5',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'FF02::5 é reservado especificamente para todos os roteadores executando o protocolo OSPFv3.',
      },
      {
        letter: 'D',
        text: 'FF02::1:2',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'FF02::1:2 identifica todos os servidores e agentes de relay DHCPv6 no escopo de link local.',
      },
      {
        letter: 'E',
        text: 'FF02::2',
      },
    ],
    correctLetter: 'E',
    justification:
      'O endereço multicast bem conhecido FF02::2 representa todos os roteadores IPv6 no link local. Um roteador Cisco IOS ingressa automaticamente nesse grupo ao ativar o comando ipv6 unicast-routing.',
  },
  {
    id: 'q12_5_2',
    topicTag: 'Endereços Multicast IPv6 Bem Conhecidos e Nó Solicitado',
    sectionId: 'mod12-sec5',
    difficulty: 'Média',
    statement:
      'Uma interface de servidor recebe a configuração do endereço unicast IPv6 global 2001:db8:acad:1::abcd:1234.\n\nPara viabilizar a resolução de endereços e o DAD, o endereço multicast de nó solicitado (Solicited-Node) associado a esse unicast é:',
    options: [
      {
        letter: 'A',
        text: 'FF02::1:FFAB:CD12',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Copia os dígitos errados do penúltimo hexteto em vez dos 24 bits finais (últimos 6 dígitos hex: cd1234).',
      },
      {
        letter: 'B',
        text: 'FF02::1:FFCD:1234',
      },
      {
        letter: 'C',
        text: 'FF02::1:FF00:1234',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Considera apenas os últimos 16 bits (1234) em vez dos 24 bits menos significativos (cd1234).',
      },
      {
        letter: 'D',
        text: 'FE80::1:FFCD:1234',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Emprega o prefixo Link-Local unicast FE80:: em vez do prefixo multicast FF02::1:FF00:0/104.',
      },
      {
        letter: 'E',
        text: 'FF02::2:FFCD:1234',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Troca o dígito 1 por 2 no grupo fixo do prefixo de nó solicitado (o correto é FF02::1:FF00:0/104).',
      },
    ],
    correctLetter: 'B',
    justification:
      'O endereço multicast de nó solicitado combina o prefixo fixo FF02::1:FF00:0/104 com os 24 bits finais (6 dígitos hexadecimais) do endereço unicast. Em abcd:1234, os últimos 24 bits são cd1234, gerando FF02::1:FFCD:1234.',
  },
  {
    id: 'q12_5_3',
    topicTag: 'Endereços Multicast IPv6 Bem Conhecidos e Nó Solicitado',
    sectionId: 'mod12-sec5',
    difficulty: 'Média',
    statement:
      'Ao comparar a eficiência da resolução de vizinhos IPv6 (Solicited-Node) com o broadcast ARP do IPv4 em um segmento Ethernet com centenas de estações, um engenheiro analisa o quadro de camada 2 enviado.\n\nA vantagem arquitetural do multicast de nó solicitado decorre do fato de que:',
    options: [
      {
        letter: 'A',
        text: 'permite usar o endereço multicast como origem no cabeçalho IPv6 de resposta.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Endereços multicast IPv6 só podem ser utilizados como destino, nunca como endereço de origem.',
      },
      {
        letter: 'B',
        text: 'envia o quadro com destino MAC FF-FF-FF-FF-FF-FF para acelerar a leitura.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'FF-FF-FF-FF-FF-FF é broadcast Ethernet; o multicast IPv6 mapeia para MACs iniciados em 33-33-.',
      },
      {
        letter: 'C',
        text: 'mapeia os 23 bits finais ao prefixo 01-00-5E- utilizado também no IPv4.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O prefixo 01-00-5E- com 23 bits pertence ao multicast IPv4; no IPv6 usa-se 33-33- com 32 bits finais.',
      },
      {
        letter: 'D',
        text: 'mapeia para o MAC 33-33- permitindo filtragem em camada 2 pela própria NIC.',
      },
      {
        letter: 'E',
        text: 'dispensa qualquer validação de camada 3 mesmo havendo colisão nos 24 bits.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Se dois nós coincidirem nos 24 bits finais, ambos aceitam o quadro em L2 e a camada 3 resolve pelo IPv6 completo.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O endereço Solicited-Node é mapeado para o MAC multicast Ethernet 33-33-FF-xx-xx-xx (prefixo 33-33- + 32 bits finais do IPv6 multicast). Assim, as NICs cujo final não coincide descartam o quadro na camada 2 sem interromper a CPU nem a camada 3.',
  },
];
