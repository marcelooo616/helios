import type { CesgranrioQuestion } from '../../../types/course';

export const questoes3_2: CesgranrioQuestion[] = [
  {
    id: 'q3_2_1',
    topicTag: 'Protocolos e Suíte TCP/IP',
    sectionId: 'mod3-sec2',
    difficulty: 'Fácil',
    statement:
      'Em uma rede corporativa, diferentes categorias de protocolos atuam em conjunto.\n\nOs protocolos **OSPF** e **BGP** pertencem à categoria de protocolos de:',
    options: [
      {
        letter: 'A',
        text: 'Roteamento.',
      },
      {
        letter: 'B',
        text: 'Segurança de rede.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Protocolos de segurança incluem SSH e TLS, não OSPF e BGP.',
      },
      {
        letter: 'C',
        text: 'Descoberta de serviços.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Descoberta de serviços inclui DHCP e DNS para automação de rede.',
      },
      {
        letter: 'D',
        text: 'Acesso físico.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Acesso ao meio físico envolve tecnologias como Ethernet e Wi-Fi.',
      },
      {
        letter: 'E',
        text: 'Aplicação web.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Aplicação web envolve HTTP/HTTPS na camada superior.',
      },
    ],
    correctLetter: 'A',
    justification:
      'OSPF e BGP são protocolos de roteamento responsáveis por trocar rotas dinamicamente e atualizar tabelas de roteamento.',
  },
  {
    id: 'q3_2_2',
    topicTag: 'Protocolos e Suíte TCP/IP',
    sectionId: 'mod3-sec2',
    difficulty: 'Média',
    statement:
      'Ao acessar uma página web por meio da suíte TCP/IP, quatro protocolos atuam de forma integrada:\n\nI — Gerencia a requisição da página web.\nII — Segmenta os dados e garante entrega confiável.\nIII — Adiciona endereços lógicos de origem e destino.\nIV — Adiciona endereços físicos MAC e codifica bits no meio.\n\nOs protocolos correspondentes a I, II, III e IV, nessa ordem, são:',
    options: [
      {
        letter: 'A',
        text: 'TCP, HTTP, IP e Ethernet.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte HTTP (aplicação) com TCP (transporte).',
      },
      {
        letter: 'B',
        text: 'HTTP, IP, TCP e Ethernet.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte IP (endereçamento lógico) com TCP (segmentação).',
      },
      {
        letter: 'C',
        text: 'HTTP, TCP, IP e Ethernet.',
      },
      {
        letter: 'D',
        text: 'Ethernet, IP, TCP e HTTP.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Apresenta a pilha completamente invertida (de baixo para cima).',
      },
      {
        letter: 'E',
        text: 'DNS, TCP, IP e Wi-Fi.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'DNS resolve nomes, mas quem gerencia a requisição da página web é o HTTP.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A sequência exata de cima para baixo na suíte TCP/IP para acesso web é HTTP (Aplicação), TCP (Transporte), IP (Internet) e Ethernet (Acesso à Rede).',
  },
  {
    id: 'q3_2_3',
    topicTag: 'Protocolos e Suíte TCP/IP',
    sectionId: 'mod3-sec2',
    difficulty: 'Fácil',
    statement:
      'Entre as suítes de protocolos desenvolvidas ao longo da história das redes, qual é o padrão aberto universal adotado hoje na Internet e mantido pelo IETF?',
    options: [
      {
        letter: 'A',
        text: 'AppleTalk.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'AppleTalk é uma suíte proprietária legada desenvolvida pela Apple.',
      },
      {
        letter: 'B',
        text: 'Novell IPX/SPX.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Novell IPX/SPX é uma suíte legada corporativa substituída pelo TCP/IP.',
      },
      {
        letter: 'C',
        text: 'Suíte OSI padronizada pela ISO.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Embora seja um padrão aberto da ISO, a suíte OSI não é o padrão universal da Internet mantido pelo IETF.',
      },
      {
        letter: 'D',
        text: 'Suíte TCP/IP.',
      },
      {
        letter: 'E',
        text: 'NetBIOS.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'NetBIOS não é a suíte padrão da Internet mantida pelo IETF.',
      },
    ],
    correctLetter: 'D',
    justification:
      'A suíte TCP/IP (Internet Protocol Suite) é o padrão aberto universal implementado nas redes modernas e mantido pelo IETF.',
  },
];
