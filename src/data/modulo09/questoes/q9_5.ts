import type { CesgranrioQuestion } from '../../../types/course';

export const questoes9_5: CesgranrioQuestion[] = [
  {
    id: 'q9_5_1',
    topicTag: 'Resolução de Endereços IPv6 e Multicast Solicited-Node',
    sectionId: 'mod9-sec5',
    difficulty: 'Média',
    statement:
      'No laboratório de redes, o host PCA (2001:DB8:ACAD::A) precisa descobrir o endereço MAC do host PCC (2001:DB8:ACAD::C) na mesma LAN IPv6.\n\nOs endereços IPv6 Solicited-Node Multicast e MAC multicast Ethernet de destino da mensagem Neighbor Solicitation (NS) enviada por PCA são:',
    options: [
      {
        letter: 'A',
        text: 'FF02::1:FF00:C e 33:33:FF:00:00:0C.',
      },
      {
        letter: 'B',
        text: 'FF02::1:FF00:C e 01:00:5E:00:00:0C.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O prefixo MAC 01:00:5E pertence exclusivamente a multicast IPv4; IPv6 multicast usa 33:33.',
      },
      {
        letter: 'C',
        text: 'FF02::1:FF00:A e 33:33:FF:00:00:0A.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Usa os últimos 24 bits do host de origem (::A) em vez do host alvo que se deseja resolver (::C).',
      },
      {
        letter: 'D',
        text: 'FF02::1 e FF:FF:FF:FF:FF:FF.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A NS de resolução usa Solicited-Node multicast específico, e IPv6 não utiliza broadcast Ethernet FF:FF:FF:FF:FF:FF.',
      },
      {
        letter: 'E',
        text: 'FF02::1:FF00:C e 33:33:00:00:00:0C.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Omite o byte FF dos últimos 32 bits (FF:00:00:0C) ao compor o endereço MAC multicast Ethernet.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Os últimos 24 bits de 2001:DB8:ACAD::C são 00:000C, gerando o IPv6 Solicited-Node FF02::1:FF00:C. A RFC 2464 mapeia os últimos 32 bits (FF:00:00:0C) após o prefixo fixo 33:33, resultando em 33:33:FF:00:00:0C.',
  },
  {
    id: 'q9_5_2',
    topicTag: 'Resolução de Endereços IPv6 e Multicast Solicited-Node',
    sectionId: 'mod9-sec5',
    difficulty: 'Média',
    statement:
      'Comparando o impacto de desempenho em uma VLAN densa com centenas de estações de trabalho, o Neighbor Discovery (IPv6) apresenta clara vantagem sobre o ARP (IPv4).\n\nA razão técnica que explica a redução do uso de CPU nas demais estações durante a resolução IPv6 é que:',
    options: [
      {
        letter: 'A',
        text: 'Os roteadores respondem às mensagens NS em nome dos hosts usando proxy multicast local.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Roteadores não substituem hosts comuns na resposta direta de NS dentro do mesmo enlace Ethernet.',
      },
      {
        letter: 'B',
        text: 'As mensagens NS são criptografadas nativamente, impedindo o acesso das placas de rede.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O ND básico não criptografa mensagens NS; o descarte ocorre por filtragem de endereço MAC multicast.',
      },
      {
        letter: 'C',
        text: 'O Neighbor Cache já vem preenchido de fábrica com todos os endereços MAC do enlace local.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O cache inicia vazio e é preenchido dinamicamente após a troca de mensagens NS/NA (ou RA).',
      },
      {
        letter: 'D',
        text: 'O switch bloqueia automaticamente mensagens NS em todas as portas da rede, exceto a do destino.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Sem recursos específicos como MLD Snooping, switches L2 encaminham multicast na VLAN; a filtragem citada ocorre na NIC.',
      },
      {
        letter: 'E',
        text: 'As placas de rede fora do grupo multicast Solicited-Node descartam o quadro sem acionar o SO.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Por utilizar multicast Solicited-Node (MAC 33:33:FF:xx:xx:xx), apenas NICs inscritas naquele grupo processam a NS. As demais descartam o quadro diretamente no hardware da placa, evitando interrupções de CPU.',
  },
  {
    id: 'q9_5_3',
    topicTag: 'Resolução de Endereços IPv6 e Multicast Solicited-Node',
    sectionId: 'mod9-sec5',
    difficulty: 'Difícil',
    statement:
      'Um analista precisa obter o MAC multicast Ethernet do IPv6 Solicited-Node do servidor 2001:DB8:10:20::1A2B:3C4D e checar os vizinhos no Cisco IOS.\n\nA combinação correta entre a quantidade de bits extraídos na etapa IPv6 e na etapa MAC, o endereço MAC resultante e o comando Cisco IOS é:',
    options: [
      {
        letter: 'A',
        text: '32 bits, 24 bits, 33:33:FF:2B:3C:4D e show ipv6 route.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte a ordem de 24 e 32 bits e cita show ipv6 route, que mostra rotas e não o Neighbor Cache.',
      },
      {
        letter: 'B',
        text: '24 bits, 32 bits, 01:00:5E:2B:3C:4D e show ipv6 neighbors.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta as quantidades de bits e o comando IOS, mas usa o prefixo Ethernet multicast IPv4 (01:00:5E).',
      },
      {
        letter: 'C',
        text: '24 bits, 32 bits, 33:33:FF:2B:3C:4D e show ipv6 neighbors.',
      },
      {
        letter: 'D',
        text: '24 bits, 32 bits, 33:33:1A:2B:3C:4D e show ipv6 neighbors.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Ignora o byte fixo FF do sufixo Solicited-Node (FF02::1:FF2B:3C4D) ao copiar os últimos 32 bits para o MAC.',
      },
      {
        letter: 'E',
        text: '24 bits, 32 bits, 33:33:FF:2B:3C:4D e show ip arp.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'show ip arp exibe apenas a tabela ARP IPv4; para vizinhos IPv6 deve-se executar show ipv6 neighbors.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Os últimos 24 bits de 2001:DB8:10:20::1A2B:3C4D são 2B:3C4D, formando o IPv6 Solicited-Node FF02::1:FF2B:3C4D. Copiando os últimos 32 bits (FF:2B:3C:4D) após 33:33 obtém-se 33:33:FF:2B:3C:4D, verificado no Cisco IOS via show ipv6 neighbors.',
  },
];
