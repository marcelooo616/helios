import type { CesgranrioQuestion } from '../../types/course';

export const simulado3: CesgranrioQuestion[] = [
  {
    id: 'sim3_1',
    topicTag: 'As Regras da Comunicação',
    sectionId: 'mod3-sec1',
    difficulty: 'Fácil',
    statement:
      'Toda comunicação em redes de computadores baseia-se em três elementos fundamentais (remetente, receptor e meio) regidos por protocolos.\n\nQuando um protocolo divide um arquivo de 1 GB em partes menores antes de transmiti-lo, evitando que um único fluxo monopolize toda a largura de banda e reduzindo o impacto de eventuais erros, ele está aplicando o requisito de:',
    options: [
      {
        letter: 'A',
        text: 'Codificação de sinais físicos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Codificação converte bits em sinais elétricos, ópticos ou eletromagnéticos.',
      },
      {
        letter: 'B',
        text: 'Segmentação (tamanho da mensagem).',
      },
      {
        letter: 'C',
        text: 'Unicast de entrega direta.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Unicast define entrega um-para-um, não a divisão do tamanho da mensagem.',
      },
      {
        letter: 'D',
        text: 'Desencapsulamento reverso.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Desencapsulamento remove cabeçalhos na etapa final de recepção no destino.',
      },
      {
        letter: 'E',
        text: 'Controle de tempo limite (timeout).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Timeout define quanto tempo aguardar uma confirmação de recebimento.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A segmentação divide mensagens grandes em partes menores, permitindo compartilhamento do meio e evitando retransmissão integral em caso de falha.',
  },
  {
    id: 'sim3_3',
    topicTag: 'Protocolos e Suíte TCP/IP',
    sectionId: 'mod3-sec2',
    difficulty: 'Fácil',
    statement:
      'Em uma arquitetura corporativa baseada na suíte TCP/IP, os protocolos são agrupados por funções específicas.\n\nQual par pertence à categoria de **descoberta de serviços**, automatizando a atribuição de IP e a resolução de nomes?',
    options: [
      {
        letter: 'A',
        text: 'DHCP e DNS.',
      },
      {
        letter: 'B',
        text: 'OSPF e BGP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'OSPF e BGP são protocolos de roteamento dinâmico.',
      },
      {
        letter: 'C',
        text: 'SSH e TLS.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'SSH e TLS atuam em segurança de rede (criptografia e autenticação).',
      },
      {
        letter: 'D',
        text: 'TCP e HTTP.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'TCP e HTTP são protocolos de comunicação de transporte e acesso web.',
      },
      {
        letter: 'E',
        text: 'IP e Ethernet.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'IP e Ethernet atuam no endereçamento lógico e acesso ao meio físico.',
      },
    ],
    correctLetter: 'A',
    justification:
      'DHCP atribui endereços IP dinamicamente e DNS resolve nomes de domínio em endereços IP, ambos atuando na descoberta/automação de serviços.',
  },
  {
    id: 'sim3_4',
    topicTag: 'Modelos de Referência (OSI vs. TCP/IP)',
    sectionId: 'mod3-sec4',
    difficulty: 'Fácil',
    statement:
      'No mapeamento entre o Modelo OSI (7 camadas) e o Modelo TCP/IP (4 camadas), as camadas **Física** e **Enlace de Dados** do Modelo OSI correspondem, no Modelo TCP/IP, à:',
    options: [
      {
        letter: 'A',
        text: 'Camada de Aplicação.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Aplicação agrupa Aplicação, Apresentação e Sessão do OSI.',
      },
      {
        letter: 'B',
        text: 'Camada de Transporte.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Transporte tem correspondência direta com a Camada 4 do OSI.',
      },
      {
        letter: 'C',
        text: 'Camada de Internet.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Internet corresponde à Camada 3 (Rede) do OSI.',
      },
      {
        letter: 'D',
        text: 'Camada de Acesso à Rede.',
      },
      {
        letter: 'E',
        text: 'Camada de Sessão.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Sessão é uma camada do Modelo OSI, não do Modelo TCP/IP.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No modelo TCP/IP, a camada de Acesso à Rede agrupa as funções das camadas Física (1) e Enlace de Dados (2) do Modelo OSI.',
  },
  {
    id: 'sim3_5',
    topicTag: 'Encapsulamento, Desencapsulamento e PDUs',
    sectionId: 'mod3-sec5',
    difficulty: 'Fácil',
    statement:
      'Na pilha de protocolos TCP/IP, qual camada encapsula o pacote IP adicionando um **cabeçalho e um trailer** (incluindo verificação de erros) para formar a PDU chamada **Quadro**?',
    options: [
      {
        letter: 'A',
        text: 'Camada de Aplicação na pilha TCP/IP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A camada de Aplicação trabalha com a PDU Dados.',
      },
      {
        letter: 'B',
        text: 'Camada de Transporte na pilha TCP/IP.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'A camada de Transporte atua antes da Rede e forma a PDU Segmento.',
      },
      {
        letter: 'C',
        text: 'Camada de Acesso à Rede (Enlace OSI).',
      },
      {
        letter: 'D',
        text: 'Camada de Internet (Rede no OSI).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'A camada de Internet/Rede encapsula segmentos em Pacotes.',
      },
      {
        letter: 'E',
        text: 'Camada de Apresentação (no OSI).',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Apresentação formata dados para a aplicação, sem gerar quadros.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A Camada de Enlace de Dados (Acesso à Rede no TCP/IP) encapsula o pacote em um Quadro, adicionando cabeçalho e trailer.',
  },
  {
    id: 'sim3_6',
    topicTag: 'Organizações de Padrões Abertos',
    sectionId: 'mod3-sec3',
    difficulty: 'Média',
    statement:
      'Para garantir interoperabilidade entre roteadores, switches e placas de rede de fabricantes distintos, diversas organizações mantêm padrões abertos. Associe corretamente a organização à sua atribuição principal:\n\n1. IETF\n2. ICANN / IANA\n3. IEEE\n4. TIA / EIA\n\nA sequência correta de atribuições para 1, 2, 3 e 4 é:',
    options: [
      {
        letter: 'A',
        text: 'Protocolos TCP/IP e RFCs; alocação de IPs e domínios; padrões 802.11 (Wi-Fi); conectores físicos como RJ-45.',
      },
      {
        letter: 'B',
        text: 'Padrões 802.11 (Wi-Fi); protocolos TCP/IP e RFCs; conectores RJ-45; alocação de IPs e domínios.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Embaralha as atribuições de IEEE, IETF, TIA/EIA e ICANN.',
      },
      {
        letter: 'C',
        text: 'Alocação de IPs e domínios; padrões 802.11 (Wi-Fi); protocolos TCP/IP e RFCs; compactação de vídeo IPTV.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Atribui funções da ICANN ao IETF e da ITU à TIA/EIA.',
      },
      {
        letter: 'D',
        text: 'Protocolos TCP/IP e RFCs; pesquisa de longo prazo; alocação de IPs e domínios; padrões 802.11 (Wi-Fi).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o IETF, mas atribui pesquisa de longo prazo (IRTF) à ICANN/IANA.',
      },
      {
        letter: 'E',
        text: 'Conectores RJ-45; alocação de IPs e domínios; protocolos TCP/IP e RFCs; padrões 802.11 (Wi-Fi).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte IETF com TIA/EIA e IEEE com IETF.',
      },
    ],
    correctLetter: 'A',
    justification:
      'IETF = RFCs/TCP-IP; ICANN/IANA = IPs e domínios; IEEE = padrões 802.x (Wi-Fi); TIA/EIA = telecomunicações e conectores RJ-45.',
  },
  {
    id: 'sim3_2',
    topicTag: 'As Regras da Comunicação',
    sectionId: 'mod3-sec1',
    difficulty: 'Fácil',
    statement:
      'Associe as três opções de entrega de mensagens em rede às suas respectivas definições:\n\nI — Comunicação de um remetente para um único destinatário.\nII — Comunicação de um remetente para um grupo específico de destinatários interessados.\nIII — Comunicação de um remetente para todos os dispositivos da rede local.\n\nOs termos correspondentes a I, II e III, nessa ordem, são:',
    options: [
      {
        letter: 'A',
        text: 'Broadcast, Multicast e Unicast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte completamente a ordem de Unicast e Broadcast.',
      },
      {
        letter: 'B',
        text: 'Unicast, Broadcast e Multicast.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Troca as posições intermediária e final entre Multicast e Broadcast.',
      },
      {
        letter: 'C',
        text: 'Multicast, Unicast e Broadcast.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta apenas Broadcast em III, mas troca Unicast por Multicast.',
      },
      {
        letter: 'D',
        text: 'Multicast, Broadcast e Unicast.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Permuta incorretamente as três definições de escopo de entrega.',
      },
      {
        letter: 'E',
        text: 'Unicast, Multicast e Broadcast.',
      },
    ],
    correctLetter: 'E',
    justification: 'Unicast = 1 para 1; Multicast = 1 para vários (grupo); Broadcast = 1 para todos.',
  },
  {
    id: 'sim3_7',
    topicTag: 'Protocolos e Suíte TCP/IP',
    sectionId: 'mod3-sec2',
    difficulty: 'Média',
    statement:
      'Em relação às funções desempenhadas pelos protocolos de rede durante a transmissão de dados, analise as funções abaixo:\n\nI — Rotular cada segmento para permitir a remontagem na ordem correta no destino.\nII — Garantir a retransmissão de partes perdidas da mensagem.\nIII — Verificar a integridade dos dados transportados no quadro Ethernet.\n\nEssas funções correspondem, respectivamente, a:',
    options: [
      {
        letter: 'A',
        text: 'Endereçamento, roteamento e codificação.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Nenhuma das três descrições trata de endereçamento IP, roteamento ou codificação física.',
      },
      {
        letter: 'B',
        text: 'Confiabilidade, sequenciamento e endereçamento.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte I (sequenciamento) com II (confiabilidade) e erra III.',
      },
      {
        letter: 'C',
        text: 'Multiplexação, encapsulamento e broadcast.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Descreve conceitos distintos das funções listadas.',
      },
      {
        letter: 'D',
        text: 'Sequenciamento, confiabilidade e checagem de erro.',
      },
      {
        letter: 'E',
        text: 'Controle de fluxo, timeout e método de acesso.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Esses três itens pertencem à temporização da mensagem, não às funções listadas.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Rotular segmentos = sequenciamento; reenviar partes perdidas = confiabilidade; verificar integridade no quadro = checagem de erro.',
  },
  {
    id: 'sim3_8',
    topicTag: 'Modelos de Referência (OSI vs. TCP/IP)',
    sectionId: 'mod3-sec4',
    difficulty: 'Média',
    statement:
      'Um engenheiro de redes desenvolveu uma nova tecnologia de transmissão óptica na camada física capaz de dobrar a taxa de transferência em enlaces locais.\n\nGraças ao uso de modelos de referência em camadas, qual será o impacto dessa inovação sobre os protocolos **HTTP** e **IP**?',
    options: [
      {
        letter: 'A',
        text: 'Ambos precisarão ser reescritos pela IETF para reconhecer o novo padrão de transmissão óptica.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A divisão em camadas existe justamente para evitar esse acoplamento.',
      },
      {
        letter: 'B',
        text: 'Não haverá impacto estrutural, pois as camadas superiores operam independentemente do meio físico.',
      },
      {
        letter: 'C',
        text: 'Apenas o protocolo IP precisará ser substituído pelo modelo conceitual OSI nos roteadores de borda.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O OSI é modelo conceitual e o IP independe do meio físico.',
      },
      {
        letter: 'D',
        text: 'O protocolo HTTP deixará de utilizar o TCP, comunicando-se diretamente com a nova camada física.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'As camadas superiores continuam utilizando os serviços da camada imediatamente inferior.',
      },
      {
        letter: 'E',
        text: 'Os equipamentos perderão interoperabilidade com switches Ethernet e pontos de acesso de terceiros.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Padrões abertos em camadas preservam a interoperabilidade.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Modelos em camadas isolam funções: inovações na camada física não exigem alterações nos protocolos de rede (IP) ou aplicação (HTTP).',
  },
  {
    id: 'sim3_9',
    topicTag: 'Encapsulamento, Desencapsulamento e PDUs',
    sectionId: 'mod3-sec5',
    difficulty: 'Média',
    statement:
      'Um servidor web está enviando uma página HTML para o navegador de um cliente.\n\nNo momento em que o cliente recebe o fluxo de bits pela placa de rede e inicia o **desencapsulamento**, qual é a ordem exata em que os cabeçalhos são removidos até a exibição da página?',
    options: [
      {
        letter: 'A',
        text: 'HTTP → TCP → IP → Ethernet.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Essa é a ordem de encapsulamento na origem (de cima para baixo).',
      },
      {
        letter: 'B',
        text: 'IP → Ethernet → TCP → HTTP.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O quadro Ethernet envolve o pacote IP; não é possível ler o IP antes de remover o cabeçalho Ethernet.',
      },
      {
        letter: 'C',
        text: 'Ethernet → TCP → IP → HTTP.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O pacote IP envolve o segmento TCP; o cabeçalho IP é removido antes do TCP.',
      },
      {
        letter: 'D',
        text: 'TCP → IP → Ethernet → HTTP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Desrespeita a pilha de baixo para cima no destino.',
      },
      {
        letter: 'E',
        text: 'Ethernet → IP → TCP → HTTP.',
      },
    ],
    correctLetter: 'E',
    justification:
      'No destino, o desencapsulamento ocorre de baixo para cima: primeiro remove-se Ethernet (Quadro), depois IP (Pacote), depois TCP (Segmento) até entregar os dados ao HTTP.',
  },
  {
    id: 'sim3_10',
    topicTag: 'Acesso aos Dados: Endereçamento Camada 2 vs. Camada 3',
    sectionId: 'mod3-sec6',
    difficulty: 'Média',
    statement:
      'Considere uma rede local onde o PC1 (192.168.1.110, MAC AA-AA) envia um arquivo para o Servidor FTP (192.168.1.9, MAC CC-CC), ambos na mesma rede 192.168.1.0/24, conectados a um switch e a um roteador R1 (192.168.1.1, MAC 11-11).\n\nNo quadro Ethernet enviado pelo PC1, os endereços **MAC de origem** e **MAC de destino** serão, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'AA-AA e 11-11.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O MAC do gateway (11-11) só é usado quando o destino está em outra rede.',
      },
      {
        letter: 'B',
        text: 'CC-CC e AA-AA.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Inverte quem envia (origem) e quem recebe (destino) na transmissão.',
      },
      {
        letter: 'C',
        text: 'AA-AA e CC-CC.',
      },
      {
        letter: 'D',
        text: '11-11 e CC-CC.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O quadro é gerado pelo PC1 (AA-AA), não pelo roteador R1.',
      },
      {
        letter: 'E',
        text: '192.168.1.110 e 192.168.1.9.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Esses são os endereços IP (Camada 3), não os endereços MAC (Camada 2).',
      },
    ],
    correctLetter: 'C',
    justification:
      'Como ambos os hosts compartilham a mesma porção de rede (192.168.1), o quadro vai diretamente do MAC de origem (AA-AA) para o MAC do destino final (CC-CC).',
  },
  {
    id: 'sim3_11',
    topicTag: 'Organizações de Padrões Abertos',
    sectionId: 'mod3-sec3',
    difficulty: 'Média',
    statement:
      'Sobre as entidades envolvidas na governança e padronização da Internet, assinale a alternativa **INCORRETA**.',
    options: [
      {
        letter: 'A',
        text: 'A Internet Society (ISOC) promove o desenvolvimento aberto e a evolução global dos protocolos da Internet.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta sobre o papel institucional da ISOC.',
      },
      {
        letter: 'B',
        text: 'O IRTF (Internet Research Task Force) coordena a alocação global de endereços IP e a venda comercial de domínios DNS.',
      },
      {
        letter: 'C',
        text: 'O IAB (Internet Architecture Board) atua como comitê responsável pelo gerenciamento e arquitetura geral dos padrões da Internet.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Afirmação correta sobre o papel arquitetural do IAB.',
      },
      {
        letter: 'D',
        text: 'A ITU desenvolve padrões para tecnologias como IPTV, banda larga e compactação de vídeo.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Afirmação correta sobre a atuação técnica da ITU.',
      },
      {
        letter: 'E',
        text: 'Padrões abertos permitem que protocolos sejam implementados independentemente de fabricante, promovendo interoperabilidade.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Afirmação correta sobre o benefício fundamental de padrões abertos.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A afirmação é INCORRETA: o IRTF foca em pesquisa e desenvolvimento de padrões da Internet a longo prazo; quem coordena a alocação global de IPs e nomes de domínio (DNS) é a ICANN/IANA.',
  },
  {
    id: 'sim3_12',
    topicTag: 'Modelos de Referência (OSI vs. TCP/IP)',
    sectionId: 'mod3-sec4',
    difficulty: 'Média',
    statement:
      'No Modelo OSI, diferentes camadas tratam da representação dos dados e do gerenciamento da comunicação entre aplicações.\n\nRespectivamente, as camadas que formatam os dados e controlam o diálogo são:',
    options: [
      {
        letter: 'A',
        text: 'Apresentação (Camada 6) e Sessão (Camada 5).',
      },
      {
        letter: 'B',
        text: 'Sessão (Camada 5) e Apresentação (Camada 6).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte a ordem das funções entre Camada 6 e Camada 5.',
      },
      {
        letter: 'C',
        text: 'Aplicação (Camada 7) e Transporte (Camada 4).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Aplicação provê serviços de rede ao usuário e Transporte garante confiabilidade/fluxo.',
      },
      {
        letter: 'D',
        text: 'Transporte (Camada 4) e Rede (Camada 3).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Transporte segmenta/controla fluxo e Rede realiza endereçamento lógico.',
      },
      {
        letter: 'E',
        text: 'Apresentação (Camada 6) e Enlace de Dados (Camada 2).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta Apresentação, mas atribui controle de diálogo à Camada 2.',
      },
    ],
    correctLetter: 'A',
    justification:
      'No Modelo OSI, a Camada 6 (Apresentação) cuida da formatação dos dados e a Camada 5 (Sessão) controla o diálogo e conexões.',
  },
  {
    id: 'sim3_13',
    topicTag: 'Acesso aos Dados: Endereçamento Camada 2 vs. Camada 3',
    sectionId: 'mod3-sec6',
    difficulty: 'Difícil',
    statement:
      'Um pacote é enviado pelo PC1 (192.168.1.110, MAC AA) para um Servidor Web remoto (172.16.1.99, MAC FF), atravessando os roteadores R1 e R2.\n\nNo enlace intermediário **entre a saída de R1 (10.0.0.1, MAC 22) e a entrada de R2 (10.0.0.2, MAC 33)**, os cabeçalhos de Camada 3 (IP) e Camada 2 (MAC) conterão, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'IP Origem 10.0.0.1, IP Destino 10.0.0.2 | MAC Origem AA, MAC Destino FF.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte completamente a regra: muda os IPs e mantém os MACs fixos.',
      },
      {
        letter: 'B',
        text: 'IP Origem 192.168.1.110, IP Destino 172.16.1.99 | MAC Origem AA, MAC Destino FF.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta os IPs fixos, mas mantém os MACs das pontas em vez dos MACs do salto R1→R2.',
      },
      {
        letter: 'C',
        text: 'IP Origem 192.168.1.110, IP Destino 172.16.1.99 | MAC Origem AA, MAC Destino 33.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Mantém o MAC de origem do PC1 (AA) em vez do MAC da interface de saída de R1 (22).',
      },
      {
        letter: 'D',
        text: 'IP Origem 10.0.0.1, IP Destino 172.16.1.99 | MAC Origem 22, MAC Destino 33.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta os MACs do salto, mas altera incorretamente o IP de origem para o IP de R1.',
      },
      {
        letter: 'E',
        text: 'IP Origem 192.168.1.110, IP Destino 172.16.1.99 | MAC Origem 22, MAC Destino 33.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Os IPs de origem e destino nunca mudam ao longo do trajeto, enquanto o quadro de Camada 2 é reconstruído por R1 usando seu próprio MAC de saída (22) como origem e o MAC de entrada de R2 (33) como destino.',
  },
  {
    id: 'sim3_14',
    topicTag: 'Encapsulamento, Desencapsulamento e PDUs',
    sectionId: 'mod3-sec5',
    difficulty: 'Difícil',
    statement:
      'Durante a análise de um tráfego capturado em uma rede corporativa, um analista de infraestrutura afirma quatro proposições sobre encapsulamento e segmentação:\n\nI — A segmentação permite a multiplexação de múltiplos fluxos de aplicações no mesmo meio.\nII — O cabeçalho IP (metadados) é adicionado antes da criação do segmento TCP.\nIII — O endereço MAC gravado na NIC tem escopo local, sendo alterado a cada salto entre redes distintas.\nIV — Ao receber um quadro destinado a outra rede, o roteador desencapsula a Camada 2, consulta sua tabela de roteamento pela Camada 3 e encapsula o pacote em um novo quadro.\n\nEstão corretas **APENAS** as proposições:',
    options: [
      {
        letter: 'A',
        text: 'I e II.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'II está incorreta (TCP é adicionado antes do IP) e omite III e IV.',
      },
      {
        letter: 'B',
        text: 'II e III.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inclui a afirmação incorreta II.',
      },
      {
        letter: 'C',
        text: 'I, III e IV.',
      },
      {
        letter: 'D',
        text: 'I, II e IV.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Inclui II, que inverte a ordem de encapsulamento Transporte → Rede.',
      },
      {
        letter: 'E',
        text: 'Todas (I, II, III e IV).',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A proposição II está falsa: primeiro cria-se o segmento TCP (Camada 4) e depois adiciona-se o cabeçalho IP (Camada 3).',
      },
    ],
    correctLetter: 'C',
    justification:
      'I, III e IV estão corretas. II é falsa porque no encapsulamento (de cima para baixo) o segmento TCP é formado na Camada 4 antes de receber o cabeçalho IP na Camada 3.',
  },
  {
    id: 'sim3_15',
    topicTag: 'Acesso aos Dados: Endereçamento Camada 2 vs. Camada 3',
    sectionId: 'mod3-sec6',
    difficulty: 'Difícil',
    statement:
      'Um técnico configurou manualmente o endereço IP e a máscara de sub-rede em um novo servidor (192.168.10.50/24), porém esqueceu de preencher o campo **Gateway Padrão**.\n\nAo realizar testes de conectividade, o comportamento esperado desse servidor será:',
    options: [
      {
        letter: 'A',
        text: 'Perderá toda conectividade IP, falhando tanto com a sub-rede 192.168.10.0/24 quanto com redes externas.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A comunicação na mesma LAN não depende do gateway padrão.',
      },
      {
        letter: 'B',
        text: 'Alcançará servidores em redes remotas diretamente por meio da tabela de endereços MAC do switch local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Endereços MAC têm escopo local e não alcançam redes remotas sem um roteador/gateway.',
      },
      {
        letter: 'C',
        text: 'Passará a encaminhar tráfego externo via IPv6, pois esse protocolo dispensa gateway padrão em redes IP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Tanto IPv4 quanto IPv6 precisam de gateway padrão para alcançar redes remotas.',
      },
      {
        letter: 'D',
        text: 'Alcançará normalmente os hosts da rede 192.168.10.0/24, mas falhará ao tentar alcançar redes remotas.',
      },
      {
        letter: 'E',
        text: 'Propagará os pacotes em broadcast pela Internet até localizar automaticamente o servidor de destino.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Broadcast fica restrito à rede local e não atravessa roteadores pela Internet.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Com IP e máscara corretos, o host resolve e alcança qualquer dispositivo na mesma rede local via MAC direto, mas sem Gateway Padrão não consegue encaminhar quadros para redes remotas.',
  },
];
