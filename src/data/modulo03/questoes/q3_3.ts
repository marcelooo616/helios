import type { CesgranrioQuestion } from '../../../types/course';

export const questoes3_3: CesgranrioQuestion[] = [
  {
    id: 'q3_3_1',
    topicTag: 'Organizações de Padrões Abertos',
    sectionId: 'mod3-sec3',
    difficulty: 'Fácil',
    statement:
      'Para garantir compatibilidade entre equipamentos na Internet, padrões técnicos da suíte TCP/IP são publicados em documentos **RFC**.\n\nA organização responsável por desenvolver e atualizar esses padrões é a:',
    options: [
      {
        letter: 'A',
        text: 'IEEE.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O IEEE padroniza tecnologias de acesso à rede como 802.11 (Wi-Fi) e Ethernet.',
      },
      {
        letter: 'B',
        text: 'IETF.',
      },
      {
        letter: 'C',
        text: 'TIA.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A TIA foca em padrões de telecomunicações, VoIP e conectores físicos como RJ-45.',
      },
      {
        letter: 'D',
        text: 'ITU.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A ITU atua em IPTV, banda larga e compactação de vídeo.',
      },
      {
        letter: 'E',
        text: 'EIA.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A EIA atua em padrões físicos e conectores em conjunto com a TIA, não em RFCs TCP/IP.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O IETF (Internet Engineering Task Force) mantém e desenvolve os protocolos da Internet e TCP/IP por meio dos documentos RFC.',
  },
  {
    id: 'q3_3_2',
    topicTag: 'Organizações de Padrões Abertos',
    sectionId: 'mod3-sec3',
    difficulty: 'Média',
    statement:
      'Um fabricante desenvolveu um novo ponto de acesso sem fio compatível com o padrão **802.11** (Wi-Fi) e conectores **RJ-45** para a porta Ethernet.\n\nAs organizações responsáveis por manter esses padrões de hardware e conectores são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'ICANN e IANA.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'ICANN e IANA coordenam alocação de endereços IP e nomes de domínio.',
      },
      {
        letter: 'B',
        text: 'IETF e IRTF.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'IETF e IRTF atuam nos protocolos TCP/IP e pesquisa de longo prazo da Internet.',
      },
      {
        letter: 'C',
        text: 'ISOC e IAB.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'ISOC e IAB atuam na governança e arquitetura geral da Internet.',
      },
      {
        letter: 'D',
        text: 'ITU e IETF.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'ITU trata de vídeo/IPTV/banda larga e IETF de RFCs TCP/IP.',
      },
      {
        letter: 'E',
        text: 'IEEE e TIA/EIA.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O IEEE é responsável pelo padrão 802.11 (Wi-Fi) e a TIA/EIA pelos padrões de conectores físicos como o RJ-45.',
  },
  {
    id: 'q3_3_3',
    topicTag: 'Organizações de Padrões Abertos',
    sectionId: 'mod3-sec3',
    difficulty: 'Média',
    statement:
      'No ecossistema de padrões abertos da Internet, diferentes entidades dividem responsabilidades técnicas e administrativas.\n\nA coordenação global da alocação de endereços IP, nomes de domínio (DNS) e identificadores de protocolos cabe à:',
    options: [
      {
        letter: 'A',
        text: 'ICANN e IANA.',
      },
      {
        letter: 'B',
        text: 'IEEE e ITU.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'IEEE e ITU desenvolvem padrões de hardware e telecomunicações, não alocam IPs.',
      },
      {
        letter: 'C',
        text: 'IRTF e TIA.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'IRTF faz pesquisa de longo prazo e TIA cuida de telecomunicações/conectores.',
      },
      {
        letter: 'D',
        text: 'ISOC e IETF.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'ISOC promove a Internet aberta e IETF publica RFCs, mas não realizam a alocação de blocos IP e DNS.',
      },
      {
        letter: 'E',
        text: 'IAB e EIA.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O IAB gerencia a arquitetura geral da Internet e a EIA atua em padrões físicos, não alocando DNS/IP.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A ICANN e a IANA (subordinada à ICANN) coordenam a alocação de endereços IP, nomes de domínio e identificadores de protocolos.',
  },
];
