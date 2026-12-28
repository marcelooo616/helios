import type { CesgranrioQuestion } from '../../../types/course';

export const questoes11_2: CesgranrioQuestion[] = [
  {
    id: 'q11_2_1',
    topicTag: 'Tipos de Transmissão IPv4: Unicast, Broadcast e Multicast',
    sectionId: 'mod11-sec2',
    difficulty: 'Fácil',
    statement:
      'Ao ligar uma estação recém-instalada em uma LAN corporativa configurada para DHCP, o analista captura no Wireshark o pacote inicial DHCP Discover enviado pela máquina cliente.\n\nO endereço IPv4 de destino desse pacote e o tipo de transmissão utilizado são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '224.0.0.1 e transmissão multicast de link local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O endereço 224.0.0.1 representa todos os hosts multicast, não sendo o destino do DHCP Discover em IPv4.',
      },
      {
        letter: 'B',
        text: '255.255.255.255 e transmissão broadcast limitado.',
      },
      {
        letter: 'C',
        text: '169.254.255.255 e transmissão broadcast direcionado.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          '169.254.0.0/16 é usado pelo APIPA após falha do DHCP, e não no pacote inicial Discover.',
      },
      {
        letter: 'D',
        text: '127.0.0.1 e transmissão unicast de loopback local.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          '127.0.0.1 nunca sai da pilha TCP/IP local, impedindo alcançar servidores DHCP na LAN.',
      },
      {
        letter: 'E',
        text: '239.255.255.255 e transmissão multicast administrativo.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O bloco 239.0.0.0/8 é reservado a grupos multicast privados, como streaming interno, não ao DHCP.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Como o cliente DHCP ainda não conhece sua sub-rede nem o endereço do servidor, ele envia o DHCP Discover para o endereço de broadcast limitado 255.255.255.255, que não é encaminhado por roteadores.',
  },
  {
    id: 'q11_2_2',
    topicTag: 'Tipos de Transmissão IPv4: Unicast, Broadcast e Multicast',
    sectionId: 'mod11-sec2',
    difficulty: 'Média',
    statement:
      'Durante o monitoramento de uma rede com roteamento dinâmico e alta disponibilidade, o engenheiro identifica tráfego destinado aos endereços 224.0.0.5, 224.0.0.9 e 224.0.0.10.\n\nEsses endereços multicast pertencem, respectivamente, aos protocolos:',
    options: [
      {
        letter: 'A',
        text: 'EIGRP, OSPF e RIPv2.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A ordem dos três protocolos está invertida; OSPF utiliza 224.0.0.5 e EIGRP utiliza 224.0.0.10.',
      },
      {
        letter: 'B',
        text: 'OSPF, VRRP e IGMPv3.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta apenas o OSPF (224.0.0.5); VRRP usa 224.0.0.18 e IGMPv3 usa 224.0.0.22.',
      },
      {
        letter: 'C',
        text: 'RIPv2, OSPF e EIGRP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Troca os dois primeiros endereços: 224.0.0.5 pertence ao OSPF e 224.0.0.9 ao RIPv2.',
      },
      {
        letter: 'D',
        text: 'OSPF, RIPv2 e EIGRP.',
      },
      {
        letter: 'E',
        text: 'BGP, RIPv2 e EIGRP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'BGP opera em unicast sobre TCP porta 179, não utilizando o endereço multicast 224.0.0.5.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Na faixa multicast link-local 224.0.0.0/24 (TTL = 1), 224.0.0.5 identifica todos os roteadores OSPF, 224.0.0.9 identifica os roteadores RIPv2 e 224.0.0.10 identifica os roteadores EIGRP.',
  },
  {
    id: 'q11_2_3',
    topicTag: 'Tipos de Transmissão IPv4: Unicast, Broadcast e Multicast',
    sectionId: 'mod11-sec2',
    difficulty: 'Média',
    statement:
      'Em uma auditoria de borda, o comando no ip directed-broadcast permanece ativo em um roteador que atende a sub-rede 172.18.76.0/22.\n\nSobre o broadcast direcionado e sua mitigação, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O destino 172.18.79.255 sofre bloqueio por padrão conforme a RFC 2644.',
      },
      {
        letter: 'B',
        text: 'O destino 172.18.77.255 alcança os hosts e ignora a regra da RFC 2644.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '172.18.77.255 é um endereço de host válido dentro do bloco /22 (76.0 a 79.255), e não o broadcast.',
      },
      {
        letter: 'C',
        text: 'O broadcast direcionado usa endereço de origem igual ao broadcast da rede.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O endereço IPv4 de origem em qualquer pacote deve ser sempre um endereço unicast válido.',
      },
      {
        letter: 'D',
        text: 'O endereço 255.255.255.255 permite encaminhar pacotes entre roteadores remotos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          '255.255.255.255 é o broadcast limitado, que nunca atravessa interfaces de roteadores.',
      },
      {
        letter: 'E',
        text: 'O bloqueio de broadcast direcionado desativa automaticamente o tráfego multicast.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O comando no ip directed-broadcast atua apenas sobre broadcast direcionado, sem afetar multicast.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Para o bloco 172.18.76.0/22 (salto de 4 no terceiro octeto: 76 a 79), o endereço de broadcast direcionado é 172.18.79.255. Conforme a RFC 2644, roteadores modernos bloqueiam seu encaminhamento por padrão para mitigar ataques de amplificação como o Smurf.',
  },
];
