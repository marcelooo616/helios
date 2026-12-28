import type { CesgranrioQuestion } from '../../../types/course';

export const questoes9_4: CesgranrioQuestion[] = [
  {
    id: 'q9_4_1',
    topicTag: 'Neighbor Discovery (ND) e Mensagens ICMPv6',
    sectionId: 'mod9-sec4',
    difficulty: 'Fácil',
    statement:
      'Ao migrar uma rede corporativa de IPv4 para IPv6, o arquiteto explica à equipe que o protocolo ARP deixou de ser utilizado e foi substituído pelo Neighbor Discovery (ND).\n\nSobre o protocolo de transporte/controle que suporta o ND e as mensagens equivalentes ao ARP Request e ARP Reply, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Opera sobre UDP e usa as mensagens Router Solicitation (RS) e Router Advertisement (RA).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O ND usa ICMPv6 (não UDP) e RS/RA destinam-se à descoberta de roteadores, não à resolução IPv6-MAC.',
      },
      {
        letter: 'B',
        text: 'Opera sobre ICMPv6 e usa as mensagens Redirect e Router Solicitation (RS).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta o uso de ICMPv6, mas Redirect informa melhor salto e RS descobre roteadores.',
      },
      {
        letter: 'C',
        text: 'Opera sobre ICMPv6 e usa Neighbor Solicitation (NS) e Neighbor Advertisement (NA).',
      },
      {
        letter: 'D',
        text: 'Opera direto em Ethernet (0x0806) e usa Neighbor Solicitation (NS) e Redirect.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'EtherType 0x0806 é do ARP IPv4; mensagens ND são encapsuladas em ICMPv6/IPv6 (EtherType 0x86DD).',
      },
      {
        letter: 'E',
        text: 'Opera sobre TCP e usa as mensagens Router Advertisement (RA) e Neighbor Solicitation (NS).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O ND não depende de TCP e RA não substitui a resposta de resolução de endereço entre vizinhos.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O Neighbor Discovery (RFC 4861) funciona sobre ICMPv6. O par Neighbor Solicitation (NS, tipo 135) e Neighbor Advertisement (NA, tipo 136) substitui diretamente o par ARP Request e ARP Reply.',
  },
  {
    id: 'q9_4_2',
    topicTag: 'Neighbor Discovery (ND) e Mensagens ICMPv6',
    sectionId: 'mod9-sec4',
    difficulty: 'Média',
    statement:
      'Um roteador Cisco recém-implantado em uma rede IPv6 deve responder às solicitações de hosts que buscam obter prefixos e gateway padrão automaticamente via SLAAC.\n\nOs tipos ICMPv6 das mensagens RS e RA e seus endereços multicast típicos de destino são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'RS tipo 135 (FF02::1) e RA tipo 136 (FF02::2).',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Tipos 135 e 136 pertencem a NS e NA, além de inverter os grupos multicast all-nodes e all-routers.',
      },
      {
        letter: 'B',
        text: 'RS tipo 133 (FF02::2) e RA tipo 134 (FF02::1).',
      },
      {
        letter: 'C',
        text: 'RS tipo 133 (FF02::1) e RA tipo 134 (FF02::2).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Acerta os tipos 133 e 134, mas inverte os destinos multicast: RS vai para roteadores (FF02::2) e RA para nós (FF02::1).',
      },
      {
        letter: 'D',
        text: 'RS tipo 134 (FF02::2) e RA tipo 133 (FF02::1).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Acerta os endereços multicast, mas inverte os números de tipo ICMPv6 de RS (133) e RA (134).',
      },
      {
        letter: 'E',
        text: 'RS tipo 137 (FF02::2) e RA tipo 134 (FF02::1).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O tipo 137 corresponde à mensagem ICMPv6 Redirect, e não à mensagem Router Solicitation (133).',
      },
    ],
    correctLetter: 'B',
    justification:
      'Conforme a RFC 4861, hosts enviam Router Solicitation (RS, ICMPv6 tipo 133) para o grupo multicast all-routers (FF02::2), e roteadores anunciam Router Advertisement (RA, tipo 134) para all-nodes (FF02::1) ou em unicast.',
  },
  {
    id: 'q9_4_3',
    topicTag: 'Neighbor Discovery (ND) e Mensagens ICMPv6',
    sectionId: 'mod9-sec4',
    difficulty: 'Média',
    statement:
      'Na operação de um segmento IPv6 corporativo com autoconfiguração SLAAC, o protocolo Neighbor Discovery executa funções que vão além da simples resolução de endereços.\n\nSobre as mensagens ICMPv6 do ND, assinale a afirmação **INCORRETA**:',
    options: [
      {
        letter: 'A',
        text: 'A mensagem Redirect (tipo 137) é enviada pelo roteador para indicar um melhor próximo salto.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação verdadeira segundo a RFC 4861; o enunciado pede a única afirmação incorreta.',
      },
      {
        letter: 'B',
        text: 'A mensagem NS pode ser usada na detecção de endereço duplicado (DAD) antes de ativar um IP.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta; o mecanismo DAD utiliza mensagens Neighbor Solicitation para checar unicidade no link.',
      },
      {
        letter: 'C',
        text: 'No Cisco IOS, o comando ipv6 unicast-routing habilita o roteamento e o envio de mensagens RA.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Afirmação correta; por padrão em roteadores Cisco, o roteamento IPv6 e os anúncios RA vêm desativados.',
      },
      {
        letter: 'D',
        text: 'A mensagem RS é transmitida em broadcast para todos os dispositivos e roteadores da sub-rede.',
      },
      {
        letter: 'E',
        text: 'A mensagem RA informa o prefixo da rede e o endereço link-local do roteador como gateway padrão.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta; os anúncios RA entregam prefixo, MTU, flags e o gateway padrão link-local.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O IPv6 não possui broadcast. A mensagem Router Solicitation (RS) é enviada exclusivamente ao endereço multicast de todos os roteadores (FF02::2), e não a todos os dispositivos via broadcast.',
  },
];
