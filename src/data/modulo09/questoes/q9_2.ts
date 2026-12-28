import type { CesgranrioQuestion } from '../../../types/course';

export const questoes9_2: CesgranrioQuestion[] = [
  {
    id: 'q9_2_1',
    topicTag: 'Protocolo ARP: Solicitação, Resposta e Encapsulamento',
    sectionId: 'mod9-sec2',
    difficulty: 'Fácil',
    statement:
      'Um host IPv4 com cache ARP vazio precisa enviar um ping para outro dispositivo pertencente à mesma rede local Ethernet.\n\nO modo de entrega L2 utilizado pelo ARP Request e pelo ARP Reply são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'Multicast e broadcast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O ARP IPv4 não usa multicast para solicitação nem broadcast para a resposta.',
      },
      {
        letter: 'B',
        text: 'Broadcast e broadcast.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Generaliza o uso de broadcast; somente a solicitação é broadcast, pois a resposta vai direto ao solicitante.',
      },
      {
        letter: 'C',
        text: 'Unicast e broadcast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte diretamente os tipos de transmissão das mensagens ARP Request e ARP Reply.',
      },
      {
        letter: 'D',
        text: 'Anycast e unicast.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Anycast não é empregado pelo protocolo ARP na descoberta de endereços MAC em LANs Ethernet.',
      },
      {
        letter: 'E',
        text: 'Broadcast e unicast.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O ARP Request é enviado em broadcast (FF-FF-FF-FF-FF-FF) para alcançar todos os hosts da rede local, enquanto o ARP Reply é devolvido em unicast exclusivamente para o MAC do solicitante.',
  },
  {
    id: 'q9_2_2',
    topicTag: 'Protocolo ARP: Solicitação, Resposta e Encapsulamento',
    sectionId: 'mod9-sec2',
    difficulty: 'Média',
    statement:
      'Durante a inspeção de um incidente no Wireshark, um analista de infraestrutura filtra quadros Ethernet que transportam mensagens do protocolo ARP.\n\nEm relação ao encapsulamento e ao campo EtherType desses quadros, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O ARP utiliza UDP na porta 67 e é identificado pelo EtherType 0x0800.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A porta UDP 67 pertence ao DHCP e o EtherType 0x0800 identifica pacotes IPv4, não ARP.',
      },
      {
        letter: 'B',
        text: 'O ARP roda dentro de pacotes IPv4 e usa o mesmo EtherType 0x86DD do IPv6.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O ARP não possui cabeçalho IPv4 e o EtherType 0x86DD pertence exclusivamente ao IPv6.',
      },
      {
        letter: 'C',
        text: 'O ARP encapsula direto no Ethernet com EtherType 0x0806 e opcode 1 no Request.',
      },
      {
        letter: 'D',
        text: 'O ARP utiliza TCP para garantir entrega confiável do mapeamento entre hosts.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O ARP opera sem cabeçalho IP ou camada de transporte, encapsulado diretamente sobre o enlace Ethernet.',
      },
      {
        letter: 'E',
        text: 'O ARP atravessa roteadores normalmente usando EtherType 0x0806 e opcode 2 no Request.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta o EtherType 0x0806, mas o ARP não atravessa roteadores e o Request usa opcode 1 (Reply usa 2).',
      },
    ],
    correctLetter: 'C',
    justification:
      'Conforme a RFC 826, mensagens ARP são encapsuladas diretamente em quadros Ethernet com EtherType 0x0806, sem cabeçalho IP ou TCP/UDP, utilizando opcode 1 para Request e opcode 2 para Reply.',
  },
  {
    id: 'q9_2_3',
    topicTag: 'Protocolo ARP: Solicitação, Resposta e Encapsulamento',
    sectionId: 'mod9-sec2',
    difficulty: 'Difícil',
    statement:
      'No segmento local 192.168.1.0/24, o host PC1 (192.168.1.5) envia um ping para o host remoto 172.16.20.10. O gateway padrão é 192.168.1.1 (G0/0 do roteador R1).\n\nCom a tabela ARP de PC1 inicialmente vazia, analise as etapas:\n\nI — PC1 retém temporariamente o pacote ICMP enquanto aguarda a resolução de Camada 2.\nII — PC1 envia um ARP Request em broadcast tendo como Target IP o endereço 172.16.20.10.\nIII — O switch inunda o ARP Request por todas as portas da VLAN, exceto a de entrada.\nIV — O roteador R1 responde com ARP Reply em unicast contendo o MAC da interface G0/0.\n\nEstão corretas **APENAS** as afirmações:',
    options: [
      {
        letter: 'A',
        text: 'I e II.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A etapa II está incorreta porque o ARP Request busca o IP do gateway padrão (192.168.1.1), não o IP remoto.',
      },
      {
        letter: 'B',
        text: 'I, III e IV.',
      },
      {
        letter: 'C',
        text: 'II e IV.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Inclui a etapa II falsa e omite as etapas I e III que descrevem corretamente o buffer e o flooding.',
      },
      {
        letter: 'D',
        text: 'I, II e III.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Considera verdadeira a etapa II (Target IP remoto), mas o ARP nunca consulta IPs fora da rede local.',
      },
      {
        letter: 'E',
        text: 'II, III e IV.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Descarta a retenção válida do pacote ICMP (I) e aceita o Target IP remoto incorreto em II.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Para alcançar um destino remoto (172.16.20.10), o host retém o pacote ICMP (I), envia ARP Request pelo IP do gateway padrão 192.168.1.1 (tornando II incorreta), o switch faz flooding na VLAN exceto na porta de entrada (III) e R1 responde em unicast com o MAC de G0/0 (IV).',
  },
];
