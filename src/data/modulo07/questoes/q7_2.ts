import type { CesgranrioQuestion } from '../../../types/course';

export const questoes7_2: CesgranrioQuestion[] = [
  {
    id: 'q7_2_1',
    topicTag: 'Endereçamento MAC Ethernet',
    sectionId: 'mod7-sec2',
    difficulty: 'Fácil',
    statement:
      'Durante uma auditoria de inventário de ativos Ethernet, incluindo estações de trabalho e sensores IoT cabeados, o analista precisou validar o formato dos endereços físicos.\n\nA composição estrutural correta de um endereço MAC padrão é:',
    options: [
      {
        letter: 'A',
        text: '32 bits divididos em 4 octetos decimais separados por pontos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Essa estrutura descreve um endereço IPv4 (Camada 3), e não um endereço MAC Ethernet (Camada 2).',
      },
      {
        letter: 'B',
        text: '48 bits divididos em 6 bytes para o OUI e 6 bytes para o serial.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Confunde dígitos hexadecimais com bytes: o OUI possui 6 dígitos hex (3 bytes / 24 bits), assim como o identificador do fabricante.',
      },
      {
        letter: 'C',
        text: '48 bits divididos em 3 bytes para o OUI e 3 bytes para o serial.',
      },
      {
        letter: 'D',
        text: '64 bits divididos em 4 bytes para o OUI e 4 bytes para o serial.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O endereço MAC IEEE 802.3 possui 48 bits (6 bytes), e não 64 bits (8 bytes).',
      },
      {
        letter: 'E',
        text: '48 bits atribuídos integralmente pelo IEEE sem parte do fabricante.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O IEEE atribui apenas os primeiros 24 bits (OUI); os 24 bits finais são gerenciados pelo próprio fabricante da placa.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O endereço MAC tem 48 bits (6 bytes ou 12 dígitos hexadecimais): os primeiros 24 bits (3 bytes / 6 dígitos hex) formam o OUI atribuído pelo IEEE, e os últimos 24 bits (3 bytes / 6 dígitos hex) são atribuídos pelo fabricante.',
  },
  {
    id: 'q7_2_2',
    topicTag: 'Endereçamento MAC Ethernet',
    sectionId: 'mod7-sec2',
    difficulty: 'Média',
    statement:
      'Uma placa de rede Ethernet recebe um quadro em um segmento local contendo um endereço MAC de destino que difere do seu próprio endereço físico gravado na interface.\n\nSobre o comportamento da NIC ao receber esse quadro, todas as afirmações estão corretas, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'Aceita o quadro caso o MAC de destino seja FF-FF-FF-FF-FF-FF.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta: quadros broadcast em Camada 2 são aceitos e processados por todas as interfaces da LAN.',
      },
      {
        letter: 'B',
        text: 'Descarta o quadro se o destino for unicast de outro host.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: em operação normal, a NIC descarta quadros unicast destinados a outra interface.',
      },
      {
        letter: 'C',
        text: 'Aceita o quadro se pertencer ao grupo multicast do MAC destino.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta: hosts inscritos em um grupo multicast processam quadros endereçados àquele grupo.',
      },
      {
        letter: 'D',
        text: 'Desencapsula o quadro aceito para repassar o pacote à camada 3.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: somente após validar e aceitar o quadro a interface remove o cabeçalho/trailer e sobe o pacote.',
      },
      {
        letter: 'E',
        text: 'Reencaminha o quadro unicast incorreto de volta ao remetente.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A única afirmação incorreta é a E: uma placa de rede de host nunca reencaminha de volta ao remetente um quadro unicast destinado a outra estação; ela simplesmente o descarta na Camada 2.',
  },
  {
    id: 'q7_2_3',
    topicTag: 'Endereçamento MAC Ethernet',
    sectionId: 'mod7-sec2',
    difficulty: 'Média',
    statement:
      'Na análise de tráfego capturado em um switch de acesso IPv4, o administrador observou três quadros distintos: um destinado a um servidor web único, outro a todos os hosts da VLAN e um terceiro a um grupo de streaming IPv4.\n\nRespectivamente, sobre os endereços MAC presentes nesses quadros, é correto afirmar que:',
    options: [
      {
        letter: 'A',
        text: 'A origem pode ser broadcast quando o destino for multicast 01-00-5E.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'No padrão Ethernet, o endereço MAC de origem de qualquer quadro transmitido deve ser obrigatoriamente unicast.',
      },
      {
        letter: 'B',
        text: 'A origem é sempre unicast; broadcast usa FF-FF-FF-FF-FF-FF e multicast IPv4 inicia em 01-00-5E.',
      },
      {
        letter: 'C',
        text: 'A origem é sempre unicast; broadcast usa 01-00-5E e multicast IPv4 usa FF-FF-FF-FF-FF-FF.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os endereços de broadcast e multicast: FF-FF-FF-FF-FF-FF é broadcast e o prefixo 01-00-5E pertence ao multicast IPv4.',
      },
      {
        letter: 'D',
        text: 'O unicast é resolvido pelo DHCP e o multicast IPv4 inicia em 33-33.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Em IPv4, a resolução de IP para MAC ocorre via protocolo ARP (não DHCP), e o prefixo MAC 33-33 pertence ao multicast IPv6.',
      },
      {
        letter: 'E',
        text: 'Broadcast usa 00-00-00-00-00-00 e o endereço MAC de origem acompanha o tipo do destino.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O endereço broadcast tem todos os bits em 1 (FF-FF-FF-FF-FF-FF), não em 0, e a origem é sempre unicast.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Em Ethernet, o MAC de origem deve ser sempre unicast. Para o destino, broadcast utiliza FF-FF-FF-FF-FF-FF (48 bits em 1) e multicast IPv4 utiliza o intervalo iniciado pelo prefixo 01-00-5E.',
  },
];
