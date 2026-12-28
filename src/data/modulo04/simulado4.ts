import type { CesgranrioQuestion } from '../../types/course';

export const simulado4: CesgranrioQuestion[] = [
  {
    id: 'sim4_1',
    topicTag: 'Propósito e Características da Camada Física',
    sectionId: 'mod4-sec1',
    difficulty: 'Fácil',
    statement:
      'No processo de transmissão de dados em redes de computadores, a Camada Física (Camada 1 do Modelo OSI) organiza seus padrões em três áreas funcionais principais.\n\nAssinale a alternativa que lista corretamente essas **três áreas funcionais**.',
    options: [
      {
        letter: 'A',
        text: 'Roteamento dinâmico, endereçamento IP e controle de sessão.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Roteamento e IP são da Camada 3; controle de sessão é da Camada 5.',
      },
      {
        letter: 'B',
        text: 'Componentes físicos, codificação e sinalização.',
      },
      {
        letter: 'C',
        text: 'Segmentação, multiplexação e checagem de erros de quadro.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Segmentação/multiplexação são da Camada 4; checagem de quadro é da Camada 2.',
      },
      {
        letter: 'D',
        text: 'Criptografia, autenticação e controle de fluxo TCP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Criptografia e controle de fluxo pertencem às camadas superiores.',
      },
      {
        letter: 'E',
        text: 'Unicast, multicast e broadcast em redes locais.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'São opções de entrega de mensagens, não as três áreas da Camada Física.',
      },
    ],
    correctLetter: 'B',
    justification:
      'As três áreas funcionais da Camada Física são: componentes físicos (NICs, cabos, conectores), codificação e sinalização.',
  },
  {
    id: 'sim4_2',
    topicTag: 'Métricas de Desempenho',
    sectionId: 'mod4-sec2',
    difficulty: 'Fácil',
    statement:
      'Um analista de redes precisa apresentar à diretoria o conceito de **Latência** em um relatório de desempenho de enlaces corporativos.\n\nA definição técnica correta para Latência é:',
    options: [
      {
        letter: 'A',
        text: 'A capacidade teórica máxima de bits por segundo que o cabo suporta.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Define Largura de Banda (Bandwidth), não Latência.',
      },
      {
        letter: 'B',
        text: 'A quantidade de dados úteis transferidos descontando cabeçalhos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Define Goodput, não Latência.',
      },
      {
        letter: 'C',
        text: 'O volume total de bits que atravessa um enlace em um segundo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Define Throughput (taxa de transferência), não Latência.',
      },
      {
        letter: 'D',
        text: 'O tempo total, incluindo atrasos, que o dado leva para viajar da origem ao destino.',
      },
      {
        letter: 'E',
        text: 'A perda de sinal causada por interferência eletromagnética no cobre.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Descreve atenuação/interferência EMI, não Latência.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Latência é a quantidade de tempo total, incluindo os atrasos do meio físico, necessária para um dado viajar de um ponto a outro.',
  },
  {
    id: 'sim4_3',
    topicTag: 'Cabeamento de Cobre',
    sectionId: 'mod4-sec3',
    difficulty: 'Fácil',
    statement:
      'O cabeamento de cobre permanece como o meio físico mais utilizado em redes locais corporativas devido ao seu custo-benefício, facilidade de instalação e baixa resistência à corrente elétrica.\n\nContudo, esse meio apresenta três limitações técnicas clássicas, que são:',
    options: [
      {
        letter: 'A',
        text: 'Dispersão modal, curvatura mecânica e custo de emissores laser.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Essas limitações pertencem ao cabeamento de fibra óptica.',
      },
      {
        letter: 'B',
        text: 'Atenuação por distância, interferência EMI/RFI e diafonia (crosstalk).',
      },
      {
        letter: 'C',
        text: 'Operação half-duplex, interferência de aquários e exposição no ar.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Essas limitações são características dos meios sem fio (wireless).',
      },
      {
        letter: 'D',
        text: 'Incompatibilidade com RJ-45, ausência de categorias e uso de LED.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O cobre UTP utiliza RJ-45 e possui diversas categorias padronizadas.',
      },
      {
        letter: 'E',
        text: 'Necessidade exclusiva de conectores ópticos e blindagem de vidro.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Mistura cobre com elementos físicos exclusivos da fibra óptica.',
      },
    ],
    correctLetter: 'B',
    justification:
      'As principais limitações do cabeamento de cobre são a atenuação do sinal pela distância, interferência externa (EMI/RFI) e diafonia (crosstalk).',
  },
  {
    id: 'sim4_4',
    topicTag: 'Cabeamento de Fibra Óptica',
    sectionId: 'mod4-sec5',
    difficulty: 'Fácil',
    statement:
      'Ao comparar a fibra óptica **Monomodo (SMF)** com a fibra **Multimodo (MMF)**, qual alternativa apresenta corretamente as características do núcleo e do alcance de cada uma?',
    options: [
      {
        letter: 'A',
        text: 'Monomodo tem núcleo fino (~9 mícrons) para longas distâncias; Multimodo tem núcleo maior (50 a 62,5 mícrons) para até 550 m.',
      },
      {
        letter: 'B',
        text: 'Monomodo tem núcleo de 62,5 mícrons para até 550 m; Multimodo tem núcleo de 9 mícrons para longas distâncias.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte completamente os diâmetros de núcleo e alcances entre SMF e MMF.',
      },
      {
        letter: 'C',
        text: 'Ambas possuem núcleo de 125 mícrons e utilizam exclusivamente LED como fonte emissora.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: '125 mícrons é o revestimento (cladding) e a SMF utiliza laser.',
      },
      {
        letter: 'D',
        text: 'Monomodo usa pulsos elétricos em longas distâncias; Multimodo usa pulsos de luz em curtas distâncias.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta a multimodo, mas erra ao afirmar que a monomodo usa pulsos elétricos.',
      },
      {
        letter: 'E',
        text: 'Multimodo possui menor dispersão de luz que a Monomodo, sendo usada em cabos submarinos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A multimodo tem maior dispersão; cabos submarinos usam fibra monomodo.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A fibra Monomodo possui núcleo de ~9 mícrons (menor dispersão, longas distâncias) e a Multimodo possui núcleo de 50 a 62,5 mícrons (maior dispersão, até ~550 m).',
  },
  {
    id: 'sim4_5',
    topicTag: 'Meios Sem Fio (Wireless)',
    sectionId: 'mod4-sec6',
    difficulty: 'Fácil',
    statement:
      'Associe os padrões sem fio abaixo às suas respectivas aplicações principais:\n\nI — IEEE 802.11 (Wi-Fi)\nII — Bluetooth\nIII — IEEE 802.16 (WiMAX)\nIV — Zigbee\n\nA correspondência correta para I, II, III e IV, nessa ordem, é:',
    options: [
      {
        letter: 'A',
        text: 'IoT de baixo consumo; WLAN; banda larga ponto-multiponto; rede pessoal (WPAN).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Embaralha todas as quatro associações de padrões sem fio.',
      },
      {
        letter: 'B',
        text: 'WLAN; banda larga ponto-multiponto; rede pessoal (WPAN); IoT de baixo consumo.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Inverte as associações intermediárias entre Bluetooth (II) e WiMAX (III).',
      },
      {
        letter: 'C',
        text: 'Rede pessoal (WPAN); WLAN; IoT de baixo consumo; banda larga ponto-multiponto.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte Wi-Fi com Bluetooth e WiMAX com Zigbee.',
      },
      {
        letter: 'D',
        text: 'WLAN; rede pessoal (WPAN); IoT de baixo consumo; banda larga ponto-multiponto.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta I e II, mas inverte WiMAX (III) com Zigbee (IV).',
      },
      {
        letter: 'E',
        text: 'WLAN; rede pessoal (WPAN); banda larga ponto-multiponto; IoT de baixo consumo.',
      },
    ],
    correctLetter: 'E',
    justification:
      '802.11 (Wi-Fi) = WLAN; Bluetooth = WPAN; 802.16 (WiMAX) = acesso banda larga ponto-multiponto; Zigbee = IoT de baixo consumo energético.',
  },
  {
    id: 'sim4_6',
    topicTag: 'Padrões UTP, Categorias e Terminações',
    sectionId: 'mod4-sec4',
    difficulty: 'Média',
    statement:
      'No projeto de cabeamento estruturado de um escritório, duas organizações distintas atuam sobre o cabo UTP: uma define categorias, comprimentos, conectores e testes, enquanto outra estabelece os padrões elétricos de desempenho.\n\nEssas duas organizações são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'IETF e ICANN.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'IETF cuida de RFCs/TCP-IP e ICANN da alocação de IPs e domínios.',
      },
      {
        letter: 'B',
        text: 'IEEE e TIA/EIA.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte a ordem das atribuições entre TIA/EIA e IEEE.',
      },
      {
        letter: 'C',
        text: 'TIA/EIA e IEEE.',
      },
      {
        letter: 'D',
        text: 'ITU e ISOC.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'ITU trata de vídeo/IPTV e ISOC da governança aberta da Internet.',
      },
      {
        letter: 'E',
        text: 'IANA e IAB.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'IANA e IAB atuam em endereçamento lógico e arquitetura da Internet.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A TIA/EIA (norma 568) padroniza categorias, comprimentos, conectores e terminações do UTP, enquanto o IEEE define os padrões elétricos de desempenho.',
  },
  {
    id: 'sim4_7',
    topicTag: 'Propósito e Características da Camada Física',
    sectionId: 'mod4-sec1',
    difficulty: 'Média',
    statement:
      'Considere os três principais tipos de meios físicos utilizados em redes de computadores e a forma de **sinalização** empregada por cada um para representar os bits 0 e 1:\n\n1. Cabeamento de cobre\n2. Cabeamento de fibra óptica\n3. Meio sem fio (Wireless)\n\nAs formas de sinalização correspondentes a 1, 2 e 3, nessa ordem, são:',
    options: [
      {
        letter: 'A',
        text: 'Pulsos de luz; sinais elétricos; modulação de micro-ondas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte cobre (sinais elétricos) com fibra óptica (pulsos de luz).',
      },
      {
        letter: 'B',
        text: 'Sinais elétricos; modulação de micro-ondas; pulsos de luz.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte fibra óptica com meio sem fio.',
      },
      {
        letter: 'C',
        text: 'Modulação de micro-ondas; pulsos de luz; sinais elétricos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Apresenta a sequência completamente invertida.',
      },
      {
        letter: 'D',
        text: 'Sinais elétricos; pulsos de luz; modulação de rádio/micro-ondas.',
      },
      {
        letter: 'E',
        text: 'Sinais elétricos; sinais elétricos blindados; pulsos de luz.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o cobre, mas atribui sinais elétricos à fibra e luz ao wireless.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Cobre utiliza sinais elétricos (variação de tensão), fibra óptica utiliza pulsos de luz e wireless utiliza modulação de ondas eletromagnéticas (rádio/micro-ondas).',
  },
  {
    id: 'sim4_8',
    topicTag: 'Métricas de Desempenho',
    sectionId: 'mod4-sec2',
    difficulty: 'Média',
    statement:
      'Uma rede Ethernet opera com largura de banda nominal de **1 Gbps**. Em termos exatos de capacidade teórica de transporte de dados, essa velocidade equivale a:',
    options: [
      {
        letter: 'A',
        text: '1 bilhão de bits por segundo.',
      },
      {
        letter: 'B',
        text: '100 milhões de bits por segundo.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: '100 milhões de bps equivale a 100 Mbps, não a 1 Gbps (erro de escala).',
      },
      {
        letter: 'C',
        text: '1 bilhão de bytes por segundo.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Troca bits por bytes (1 byte = 8 bits), multiplicando a taxa por 8.',
      },
      {
        letter: 'D',
        text: '1 milhão de bits por segundo.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: '1 milhão de bps equivale a 1 Mbps, não a 1 Gbps (erro de escala).',
      },
      {
        letter: 'E',
        text: '10 bilhões de bits por segundo.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: '10 bilhões de bps equivale a 10 Gbps, deslocando a ordem de grandeza.',
      },
    ],
    correctLetter: 'A',
    justification:
      '1 Gbps (Gigabit por segundo) corresponde exatamente à capacidade teórica de 1 bilhão de bits por segundo.',
  },
  {
    id: 'sim4_9',
    topicTag: 'Cabeamento de Cobre',
    sectionId: 'mod4-sec3',
    difficulty: 'Média',
    statement:
      'Durante uma auditoria técnica do cabeamento estruturado de um prédio corporativo, um analista avaliou as propriedades físicas dos cabos metálicos empregados.\n\nEm relação aos tipos de cabeamento de cobre (**UTP**, **STP** e **Coaxial**), assinale a alternativa **INCORRETA**.',
    options: [
      {
        letter: 'A',
        text: 'O cabo UTP utiliza código de cores nos quatro pares para identificação e isolamento elétrico entre fios.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta sobre a construção do cabo UTP.',
      },
      {
        letter: 'B',
        text: 'O cabo STP oferece maior proteção contra ruídos que o UTP, porém é mais caro e mais difícil de instalar.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Afirmação correta sobre o custo-benefício do cabo STP.',
      },
      {
        letter: 'C',
        text: 'No cabo coaxial, a malha de cobre trançada atua simultaneamente como segundo fio do circuito e blindagem.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Afirmação correta sobre o papel da malha metálica no coaxial.',
      },
      {
        letter: 'D',
        text: 'O cabo STP necessita de conectores blindados e aterramento adequado para evitar o efeito de antena.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Afirmação correta sobre a instalação adequada do cabo STP.',
      },
      {
        letter: 'E',
        text: 'O cabo UTP possui blindagem metálica trançada em cada par para eliminar totalmente a interferência eletromagnética.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A afirmação é INCORRETA: o cabo UTP (Unshielded Twisted Pair) NÃO possui blindagem metálica; quem possui blindagem nos pares é o cabo STP.',
  },
  {
    id: 'sim4_10',
    topicTag: 'Padrões UTP, Categorias e Terminações',
    sectionId: 'mod4-sec4',
    difficulty: 'Média',
    statement:
      'Um técnico recebeu a tarefa de crimpar cabos UTP para uma bancada de testes com equipamentos legados (sem Auto-MDIX). Ele precisa conectar:\n\nI — Um computador (PC) a uma porta de um Switch.\nII — Um Switch a um Roteador.\nIII — Um Roteador diretamente a outro Roteador.\n\nOs tipos de cabos UTP exigidos para I, II e III, nessa ordem, são:',
    options: [
      {
        letter: 'A',
        text: 'Cruzado, cruzado e direto.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte completamente a regra de equipamentos iguais vs. diferentes.',
      },
      {
        letter: 'B',
        text: 'Direto, cruzado e cruzado.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Switch e Roteador são equipamentos diferentes, exigindo cabo direto.',
      },
      {
        letter: 'C',
        text: 'Direto, direto e cruzado.',
      },
      {
        letter: 'D',
        text: 'Rollover, direto e cruzado.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Rollover é usado para porta Console Cisco, não para conexão de dados PC↔Switch.',
      },
      {
        letter: 'E',
        text: 'Direto, direto e direto.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Sem Auto-MDIX, dois roteadores (equipamentos iguais) exigem cabo cruzado.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Equipamentos diferentes (PC↔Switch e Switch↔Roteador) usam cabo direto; equipamentos iguais legados (Roteador↔Roteador) usam cabo cruzado (crossover).',
  },
  {
    id: 'sim4_11',
    topicTag: 'Cabeamento de Fibra Óptica',
    sectionId: 'mod4-sec5',
    difficulty: 'Média',
    statement:
      'O uso de fibra óptica expandiu-se fortemente nos últimos anos, impulsionado pelo barateamento de emissores e equipamentos de fusão/terminação.\n\nAssinale a alternativa que apresenta **APENAS** cenários típicos de aplicação da fibra óptica.',
    options: [
      {
        letter: 'A',
        text: 'Conexão de porta Console Cisco e sensores IoT a bateria.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Console usa rollover de cobre e sensores IoT a bateria usam Zigbee.',
      },
      {
        letter: 'B',
        text: 'Data centers, backbones corporativos, FTTH e cabos submarinos.',
      },
      {
        letter: 'C',
        text: 'Antenas Wi-Fi residenciais, cabos coaxiais de TV e Bluetooth.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Antenas/TV usam coaxial e Bluetooth é comunicação sem fio WPAN.',
      },
      {
        letter: 'D',
        text: 'Backbones corporativos, telefonia analógica Cat 3 e redes WiMAX.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta backbones, mas Cat 3 é cobre e WiMAX é wireless.',
      },
      {
        letter: 'E',
        text: 'Cabos submarinos, conexões P2P via Bluetooth e FTTH.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta cabos submarinos e FTTH, mas Bluetooth é sem fio.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A fibra óptica é amplamente empregada em data centers, backbones corporativos, banda larga residencial (FTTH) e cabos submarinos transoceânicos.',
  },
  {
    id: 'sim4_12',
    topicTag: 'Meios Sem Fio (Wireless)',
    sectionId: 'mod4-sec6',
    difficulty: 'Média',
    statement:
      'Para integrar usuários móveis com notebooks a uma rede local corporativa via Wi-Fi (IEEE 802.11), dois componentes físicos indispensáveis na arquitetura WLAN são:',
    options: [
      {
        letter: 'A',
        text: 'Um Access Point ligado à rede cabeada e um adaptador sem fio no notebook.',
      },
      {
        letter: 'B',
        text: 'Um switch de Camada 2 sem rádio e um cabo crossover ligado ao notebook.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Sem Access Point e interface sem fio, a conexão é apenas cabeada.',
      },
      {
        letter: 'C',
        text: 'Um roteador sem módulo Wi-Fi e uma placa Ethernet cabeada no notebook.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Roteador sem rádio e placa cabeada não estabelecem conexão IEEE 802.11.',
      },
      {
        letter: 'D',
        text: 'Um Access Point isolado da LAN e um adaptador Ethernet RJ-45 no notebook.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'O Access Point precisa estar ligado à infraestrutura cabeada e o cliente requer NIC sem fio.',
      },
      {
        letter: 'E',
        text: 'Um transceptor óptico multimodo e um cabo direto Cat 6 no notebook.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Transceptores ópticos e cabos Cat 6 compõem enlaces cabeados, não WLAN.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Uma WLAN exige um Access Point (concentrador de sinal ligado à rede cabeada via UTP) e uma placa/adaptador de rede sem fio no dispositivo cliente.',
  },
  {
    id: 'sim4_13',
    topicTag: 'Métricas de Desempenho',
    sectionId: 'mod4-sec2',
    difficulty: 'Difícil',
    statement:
      'Uma filial está interligada à matriz por uma sequência de três enlaces: LAN local de 1 Gbps, enlace WAN de 50 Mbps e backbone da matriz de 10 Gbps. Durante uma transferência de backup, o overhead de protocolos e retransmissões consumiu 8 Mbps.\n\nConsiderando o limite físico do trajeto, o **Throughput máximo teórico** e o **Goodput aproximado** dessa transferência serão, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '1 Gbps e 992 Mbps.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Ignora o gargalo do enlace WAN de 50 Mbps.',
      },
      {
        letter: 'B',
        text: '50 Mbps e 58 Mbps.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Soma o overhead em vez de subtrair para calcular o Goodput.',
      },
      {
        letter: 'C',
        text: '50 Mbps e 42 Mbps.',
      },
      {
        letter: 'D',
        text: '10 Gbps e 50 Mbps.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Usa o maior enlace como Throughput e o gargalo como Goodput.',
      },
      {
        letter: 'E',
        text: '42 Mbps e 50 Mbps.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte os valores de Throughput e Goodput (Goodput nunca supera Throughput).',
      },
    ],
    correctLetter: 'C',
    justification:
      'O gargalo do caminho é o enlace WAN de 50 Mbps (limite do Throughput). Subtraindo os 8 Mbps de overhead, o Goodput resulta em 42 Mbps.',
  },
  {
    id: 'sim4_14',
    topicTag: 'Cabeamento de Fibra Óptica',
    sectionId: 'mod4-sec5',
    difficulty: 'Difícil',
    statement:
      'Um analista precisa escolher o meio físico para dois cenários distintos em uma refinaria:\n\nCenário I — Interligar dois galpões a 400 metros de distância em área com forte interferência eletromagnética, buscando menor custo de transceptores.\nCenário II — Interligar a refinaria a um terminal portuário a 18 km de distância com altíssima largura de banda.\n\nAs escolhas tecnicamente mais adequadas para os Cenários I e II são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'Cabo UTP Cat 6 e Fibra Multimodo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'UTP limita-se a 100 m e sofre EMI; Multimodo limita-se a ~550 m.',
      },
      {
        letter: 'B',
        text: 'Cabo STP aterrado e Fibra Multimodo.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'STP também não alcança 400 m sem repetição e Multimodo não alcança 18 km.',
      },
      {
        letter: 'C',
        text: 'Fibra Monomodo e Cabo Coaxial.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Cabo coaxial não atende 18 km com altíssima banda corporativa.',
      },
      {
        letter: 'D',
        text: 'Fibra Multimodo e Fibra Monomodo.',
      },
      {
        letter: 'E',
        text: 'Wi-Fi 802.11 e Bluetooth.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Nenhum dos dois padrões sem fio atende 18 km nem ambientes de alta interferência crítica.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Ambos exigem imunidade a EMI e superam 100 m: 400 m com menor custo de emissores (LED) encaixa-se em Multimodo (até 550 m), e 18 km exige Monomodo (laser).',
  },
  {
    id: 'sim4_15',
    topicTag: 'Propósito e Características da Camada Física',
    sectionId: 'mod4-sec1',
    difficulty: 'Difícil',
    statement:
      'Analise as quatro afirmações técnicas sobre a Camada Física e os meios de transmissão:\n\nI — A fibra óptica utiliza fios de vidro imunes a EMI/RFI, mas está sujeita à atenuação mecânica por curvatura inadequada.\nII — O cabo STP sem aterramento adequado pode atuar como antena e degradar a qualidade do sinal.\nIII — O Goodput pode superar o Throughput quando a rede utiliza multiplexação em enlaces Gigabit.\nIV — Redes Wi-Fi operam em meio compartilhado half-duplex, dividindo a largura de banda entre os usuários do mesmo Access Point.\n\nEstão corretas **APENAS** as afirmações:',
    options: [
      {
        letter: 'A',
        text: 'I e II.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Omite a afirmação IV, que também está correta.',
      },
      {
        letter: 'B',
        text: 'I, II e III.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Inclui III, que é falsa: Goodput nunca pode superar o Throughput.',
      },
      {
        letter: 'C',
        text: 'II, III e IV.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Inclui III (falsa) e omite I (verdadeira).',
      },
      {
        letter: 'D',
        text: 'Todas (I, II, III e IV).',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A afirmação III está incorreta porque Goodput = Throughput - Overhead.',
      },
      {
        letter: 'E',
        text: 'I, II e IV.',
      },
    ],
    correctLetter: 'E',
    justification:
      'I, II e IV estão corretas. III é falsa porque o Goodput desconta o overhead de protocolos, sendo sempre menor ou igual ao Throughput.',
  },
];
