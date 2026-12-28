import type { CesgranrioQuestion } from '../../types/course';

export const simulado7: CesgranrioQuestion[] = [
  {
    id: 'sim7_1',
    topicTag: 'Quadro Ethernet e Padrão IEEE 802.3',
    sectionId: 'mod7-sec1',
    difficulty: 'Fácil',
    statement:
      'Um analista de infraestrutura inspeciona os campos de um quadro Ethernet II trafegando em uma rede local corporativa IPv4.\n\nO campo que identifica qual protocolo de camada superior está encapsulado na carga útil e o seu tamanho oficial no quadro são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'Preâmbulo, com tamanho fixo de 7 bytes.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O Preâmbulo (7 bytes) realiza sincronismo de clock, sem identificar o protocolo de camada superior.',
      },
      {
        letter: 'B',
        text: 'SFD (delimitador), com tamanho de 1 byte.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O SFD delimita o início dos campos endereçáveis do quadro, não indicando o protocolo encapsulado.',
      },
      {
        letter: 'C',
        text: 'FCS (trailer CRC), com tamanho de 4 bytes.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O FCS contém o valor CRC para verificação de integridade, e não a identificação do protocolo de camada 3.',
      },
      {
        letter: 'D',
        text: 'Tipo (EtherType), com tamanho de 2 bytes.',
      },
      {
        letter: 'E',
        text: 'Tipo (EtherType), com tamanho de 6 bytes.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O tamanho de 6 bytes pertence aos endereços MAC de origem e destino; o campo Tipo/Comprimento possui 2 bytes.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O campo Tipo/Comprimento (EtherType) ocupa 2 bytes e identifica o protocolo de camada superior encapsulado no quadro Ethernet II, como 0x0800 para IPv4, 0x86DD para IPv6 e 0x0806 para ARP.',
  },
  {
    id: 'sim7_2',
    topicTag: 'Endereçamento MAC Ethernet',
    sectionId: 'mod7-sec2',
    difficulty: 'Média',
    statement:
      'Ao correlacionar logs de um switch Cisco IOS com registros de um servidor Linux e de uma estação Windows, o analista encontrou o endereço físico 0060.2f3a.07bc.\n\nA identificação correta do OUI atribuído pelo IEEE e da representação equivalente no formato Windows é:',
    options: [
      {
        letter: 'A',
        text: 'OUI igual a 00-60-2F e endereço completo 00-60-2F-3A-07-BC.',
      },
      {
        letter: 'B',
        text: 'OUI igual a 3A-07-BC e endereço completo 00-60-2F-3A-07-BC.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O OUI corresponde aos primeiros 24 bits (00-60-2F), enquanto 3A-07-BC é o identificador atribuído pelo fabricante.',
      },
      {
        letter: 'C',
        text: 'OUI igual a 00-60 e endereço completo 00-60-2F-3A-07-BC.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O OUI possui 24 bits (3 bytes / 6 dígitos hexadecimais), e não apenas 16 bits (4 dígitos hex).',
      },
      {
        letter: 'D',
        text: 'OUI igual a 00-60-2F-3A e endereço completo 00:60:2F:3A:07:BC.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O OUI tem exatamente 3 bytes (00-60-2F), não 4 bytes, e dois-pontos é o separador típico de Linux/RFC, não do Windows.',
      },
      {
        letter: 'E',
        text: 'OUI igual a 00-60-2F e endereço em notação decimal pontuada.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Endereços MAC são representados em hexadecimal (12 dígitos), nunca em decimal pontuado como o IPv4.',
      },
    ],
    correctLetter: 'A',
    justification:
      'As notações com pontos (Cisco IOS), hifens (Windows) e dois-pontos (Linux/RFC) representam os mesmos 48 bits. Os 6 primeiros dígitos hexadecimais (00-60-2F, 24 bits) correspondem ao OUI registrado pelo IEEE.',
  },
  {
    id: 'sim7_3',
    topicTag: 'Tabela de Endereços MAC e Encaminhamento',
    sectionId: 'mod7-sec3',
    difficulty: 'Fácil',
    statement:
      'Uma empresa substituiu um hub Ethernet antigo de 16 portas por um switch gerenciável de Camada 2 em um setor administrativo.\n\nNo que se refere à redução de tráfego desnecessário na rede local, a vantagem direta trazida pela tabela CAM do switch é:',
    options: [
      {
        letter: 'A',
        text: 'Bloquear totalmente quadros de broadcast ARP dentro da VLAN.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Switches inundam quadros de broadcast dentro da mesma VLAN; quem delimita domínios de broadcast são roteadores ou VLANs distintas.',
      },
      {
        letter: 'B',
        text: 'Substituir o protocolo TCP no controle de retransmissão de pacotes.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O switch opera na Camada 2 (enlace), não substituindo funções de transporte confiável do protocolo TCP (Camada 4).',
      },
      {
        letter: 'C',
        text: 'Encaminhar quadros unicast conhecidos apenas pela porta de destino associada.',
      },
      {
        letter: 'D',
        text: 'Encaminhar todos os quadros recebidos para todas as demais portas ativas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Esse comportamento descreve um hub legado (repetidor), exatamente o oposto da filtragem realizada pela tabela CAM do switch.',
      },
      {
        letter: 'E',
        text: 'Realizar roteamento dinâmico entre sub-redes usando apenas o MAC de origem.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Roteamento entre sub-redes pertence à Camada 3 (roteadores/IP), não à tabela MAC de um switch L2.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A tabela CAM (tabela MAC) permite que o switch filtre o tráfego e encaminhe quadros unicast conhecidos exclusivamente para a porta onde o dispositivo de destino foi aprendido, ao contrário do hub que repete tudo para todas as portas.',
  },
  {
    id: 'sim7_4',
    topicTag: 'Métodos de Encaminhamento e Buffering de Memória',
    sectionId: 'mod7-sec4',
    difficulty: 'Média',
    statement:
      'Em uma planta industrial com elevada interferência eletromagnética, um switch configurado em modo fast-forward começou a encaminhar quadros corrompidos para servidores distantes, consumindo banda útil.\n\nA explicação técnica para essa ocorrência e a mudança recomendada são:',
    options: [
      {
        letter: 'A',
        text: 'O fast-forward lê 64 bytes e ignora o MAC de destino; alterar para fragment-free com FCS.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A leitura de 64 bytes pertence ao fragment-free, e nenhuma variante cut-through verifica o campo FCS.',
      },
      {
        letter: 'B',
        text: 'O fast-forward sempre descarta quadros com erro de CRC; alterar para hub em half-duplex.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Fast-forward não verifica CRC, e retornar a um hub degradaria ainda mais a rede com colisões.',
      },
      {
        letter: 'C',
        text: 'O fast-forward usa buffer compartilhado excessivo; limitar cada porta ao mínimo de memória.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O problema decorre da ausência de checagem de CRC no método de encaminhamento, não de excesso de buffer.',
      },
      {
        letter: 'D',
        text: 'O fast-forward aguarda o quadro inteiro antes de enviar; desativar o cálculo do FCS.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Aguardar o quadro inteiro caracteriza store-and-forward, e desativar a validação agravaria o problema.',
      },
      {
        letter: 'E',
        text: 'O fast-forward encaminha após ler o MAC destino sem checar CRC; migrar para store-and-forward.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O modo fast-forward inicia o encaminhamento assim que lê os 6 bytes do MAC de destino, sem calcular o CRC/FCS, propagando quadros com erro. Migrar para store-and-forward garante a validação completa do FCS antes do encaminhamento.',
  },
  {
    id: 'sim7_5',
    topicTag: 'Duplex, Velocidade e Auto-MDIX',
    sectionId: 'mod7-sec5',
    difficulty: 'Fácil',
    statement:
      'Um switch Gigabit Ethernet em autonegociação estabelece enlace com uma placa de rede de estação legada que suporta no máximo 100 Mbps full-duplex e 100 Mbps half-duplex.\n\nSeguindo a ordem decrescente padrão de preferência da autonegociação IEEE, o enlace será negociado em:',
    options: [
      {
        letter: 'A',
        text: '1000 Mbps half-duplex, por ser a capacidade máxima do switch.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A estação não suporta 1000 Mbps; a autonegociação sempre escolhe o maior denominador comum entre ambas as pontas.',
      },
      {
        letter: 'B',
        text: '100 Mbps full-duplex, por ser o melhor modo comum suportado.',
      },
      {
        letter: 'C',
        text: '100 Mbps half-duplex, priorizando compatibilidade antes do full-duplex.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Para uma mesma velocidade, full-duplex tem prioridade sobre half-duplex na ordem de negociação.',
      },
      {
        letter: 'D',
        text: '10 Mbps full-duplex, por segurança inicial do protocolo IEEE.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'A negociação inicia pela maior capacidade comum (100 Mbps full-duplex), e não pela menor velocidade disponível.',
      },
      {
        letter: 'E',
        text: '1000 Mbps full-duplex, reduzindo posteriormente apenas se houver colisão.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Não é possível operar a 1 Gbps se uma das interfaces só suporta até 100 Mbps.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Na autonegociação, as pontas selecionam a melhor opção comum na ordem: 1000 full, 1000 half, 100 full, 100 half, 10 full e 10 half. Como a estação chega até 100 full, o enlace opera em 100 Mbps full-duplex.',
  },
  {
    id: 'sim7_6',
    topicTag: 'Quadro Ethernet e Padrão IEEE 802.3',
    sectionId: 'mod7-sec1',
    difficulty: 'Difícil',
    statement:
      'Um analista de captura de pacotes analisa quadros Ethernet de um enlace tronco VLAN (IEEE 802.1Q) e de uma porta de acesso comum sem marcação VLAN.\n\nJulgue as afirmativas abaixo:\n\nI — Um quadro Ethernet sem tag VLAN cujo payload da camada superior tem apenas 26 bytes recebe 20 bytes de padding para atingir o mínimo de 64 bytes.\nII — A inclusão do cabeçalho de marcação VLAN IEEE 802.1Q eleva o tamanho máximo clássico do quadro Ethernet de 1.518 para 1.522 bytes.\nIII — A contagem oficial de 64 bytes mínimos inclui os 7 bytes de Preâmbulo e o 1 byte de SFD.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I, apenas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Exclui incorretamente a afirmativa II, que apresenta corretamente os 4 bytes adicionais da tag 802.1Q.',
      },
      {
        letter: 'B',
        text: 'II e III, apenas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A afirmativa III é falsa porque Preâmbulo e SFD não entram na contagem oficial de 64 a 1.518 bytes.',
      },
      {
        letter: 'C',
        text: 'I e III, apenas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A afirmativa III está errada; a contagem de 64 bytes começa no MAC de destino e vai até o FCS.',
      },
      {
        letter: 'D',
        text: 'I, II e III.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Considera equivocadamente verdadeira a afirmativa III, que inclui os 8 bytes de Preâmbulo e SFD na contagem do quadro.',
      },
      {
        letter: 'E',
        text: 'I e II, apenas.',
      },
    ],
    correctLetter: 'E',
    justification:
      'I está correta: payload mínimo é 46 bytes, logo 26 + 20 = 46 bytes (e 18 + 46 = 64 bytes). II está correta: a tag 802.1Q adiciona 4 bytes (1.518 + 4 = 1.522). III está errada: Preâmbulo e SFD ficam fora dessa contagem.',
  },
  {
    id: 'sim7_7',
    topicTag: 'Tabela de Endereços MAC e Encaminhamento',
    sectionId: 'mod7-sec3',
    difficulty: 'Média',
    statement:
      'Durante uma inspeção de topologia lógica em um switch Cisco Catalyst, o administrador executou o comando show mac address-table e observou quatro endereços MAC dinâmicos distintos (aabb.1111.0001 até aabb.1111.0004) mapeados para a mesma porta Gi0/24.\n\nA interpretação operacional correta para essa saída é:',
    options: [
      {
        letter: 'A',
        text: 'Ocorreu corrupção obrigatória de memória CAM, exigindo reinicialização imediata.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Vários MACs em uma única porta é comportamento completamente normal sempre que há outro switch, hub ou uplink conectado.',
      },
      {
        letter: 'B',
        text: 'A porta Gi0/24 provavelmente interliga um uplink para outro switch ou hub contendo vários hosts.',
      },
      {
        letter: 'C',
        text: 'Os quatro endereços MAC pertencem necessariamente a um único grupo multicast IPv4.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Endereços multicast IPv4 iniciam em 01-00-5E; os MACs exibidos são unicast aprendidos dinamicamente como origem.',
      },
      {
        letter: 'D',
        text: 'A porta Gi0/24 está em half-duplex e converteu os pacotes em entradas estáticas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O modo duplex não altera entradas dinâmicas para estáticas nem cria múltiplos MACs em uma porta.',
      },
      {
        letter: 'E',
        text: 'O temporizador de envelhecimento foi reduzido para zero, impedindo a limpeza das entradas.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'As entradas permanecem dinâmicas com seu temporizador padrão (300 s), independentemente da quantidade de MACs na porta.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Em switches Ethernet, uma mesma porta pode registrar diversos endereços MAC distintos na tabela CAM quando está conectada a um link de uplink para outro switch, um hub ou um servidor com máquinas virtuais.',
  },
  {
    id: 'sim7_8',
    topicTag: 'Endereçamento MAC Ethernet',
    sectionId: 'mod7-sec2',
    difficulty: 'Difícil',
    statement:
      'Um engenheiro revisa filtros de tráfego de Camada 2 em um ambiente dual-stack (IPv4 e IPv6) com protocolo Spanning Tree (STP) habilitado nos switches.\n\nAnalise as afirmações sobre endereços MAC especiais:\n\nI — O endereço FF-FF-FF-FF-FF-FF possui todos os 48 bits iguais a 1 e representa broadcast na LAN.\nII — Quadros multicast IPv4 usam MAC de destino iniciado em 01-00-5E, enquanto multicast IPv6 inicia em 33-33.\nIII — Um quadro multicast enviado a partir de um host pode utilizar 01-00-5E-00-00-01 como seu próprio MAC de origem.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I, apenas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Exclui a afirmativa II, que distingue corretamente os prefixos MAC multicast de IPv4 e IPv6.',
      },
      {
        letter: 'B',
        text: 'II e III, apenas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A afirmativa III é falsa porque o MAC de origem de qualquer quadro Ethernet deve ser sempre unicast.',
      },
      {
        letter: 'C',
        text: 'I e III, apenas.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Aceita incorretamente o uso de endereço multicast no campo MAC de origem (item III).',
      },
      {
        letter: 'D',
        text: 'I e II, apenas.',
      },
      {
        letter: 'E',
        text: 'I, II e III.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A III viola a regra fundamental do Ethernet segundo a qual o MAC de origem é obrigatoriamente unicast.',
      },
    ],
    correctLetter: 'D',
    justification:
      'I e II estão corretas: FF-FF-FF-FF-FF-FF corresponde a 48 bits em 1 (broadcast), e os prefixos multicast são 01-00-5E (IPv4) e 33-33 (IPv6). III está incorreta porque o MAC de origem deve ser sempre unicast.',
  },
  {
    id: 'sim7_9',
    topicTag: 'Métodos de Encaminhamento e Buffering de Memória',
    sectionId: 'mod7-sec4',
    difficulty: 'Fácil',
    statement:
      'Ao comparar fichas técnicas de dois switches Ethernet, o analista identificou que o modelo mais simples utiliza arquitetura de buffer de memória baseada em porta.\n\nUma limitação clássica desse tipo de arquitetura em situações de congestionamento pontual é:',
    options: [
      {
        letter: 'A',
        text: 'Descartar quadros de uma fila cheia mesmo com memória ociosa em outras portas.',
      },
      {
        letter: 'B',
        text: 'Impedir a aprendizagem dinâmica de endereços MAC na tabela CAM.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A arquitetura de buffer não impede a construção dinâmica da tabela de endereços MAC.',
      },
      {
        letter: 'C',
        text: 'Forçar todas as portas do switch a operarem exclusivamente em half-duplex.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O modo duplex das interfaces é independente da organização interna do buffer de memória.',
      },
      {
        letter: 'D',
        text: 'Alocar automaticamente toda a memória livre do switch para a porta mais rápida.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Essa flexibilidade pertence ao buffer de memória compartilhada, não ao buffer baseado em porta.',
      },
      {
        letter: 'E',
        text: 'Converter quadros store-and-forward em quadros fast-forward durante rajadas.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O tipo de buffer não altera automaticamente o método de encaminhamento configurado no switch.',
      },
    ],
    correctLetter: 'A',
    justification:
      'No buffering baseado em porta, cada porta possui filas fixas e independentes. Se uma fila fica cheia devido a congestionamento (head-of-line blocking), quadros são descartados mesmo que outras portas tenham memória disponível.',
  },
  {
    id: 'sim7_10',
    topicTag: 'Duplex, Velocidade e Auto-MDIX',
    sectionId: 'mod7-sec5',
    difficulty: 'Média',
    statement:
      'Em um projeto de rede convergente com telefonia IP (VoIP) e switches Cisco Catalyst, o arquiteto orientou fixar manualmente velocidade e duplex nas portas dos telefones e servidores de voz, mantendo Auto-MDIX apenas onde aplicável.\n\nSobre essa prática e a operação do Auto-MDIX em switches Cisco modernos, é correto afirmar que:',
    options: [
      {
        letter: 'A',
        text: 'O Auto-MDIX funciona somente quando ambas as pontas estão em 10 Mbps half-duplex fixos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Auto-MDIX não exige 10/half fixo; na verdade, em muitos modelos ele depende de velocidade e duplex em auto.',
      },
      {
        letter: 'B',
        text: 'Fixar full-duplex no switch e deixar o telefone IP em autonegociação evita colisões tardias.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Essa combinação assimétrica é exatamente a causa clássica de duplex mismatch e colisões tardias.',
      },
      {
        letter: 'C',
        text: 'Ambos os lados devem usar o mesmo ajuste fixo, pois o Auto-MDIX costuma exigir modo auto.',
      },
      {
        letter: 'D',
        text: 'Em redes VoIP é proibido configurar velocidade e duplex manualmente em switches Cisco IOS.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'É justamente uma prática comum fixar ambos em redes VoIP para evitar atrasos ou falhas de negociação.',
      },
      {
        letter: 'E',
        text: 'O comando speed auto reativa sozinho o Auto-MDIX mesmo após a execução de no mdix auto.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Para reativar o recurso após no mdix auto, é necessário executar mdix auto (com speed auto e duplex auto).',
      },
    ],
    correctLetter: 'C',
    justification:
      'Ao optar por configuração manual em VoIP/servidores, ambas as pontas devem compartilhar exatamente o mesmo valor de velocidade e duplex para evitar mismatch. Além disso, o Auto-MDIX em diversos Catalyst requer speed auto e duplex auto para operar.',
  },
  {
    id: 'sim7_11',
    topicTag: 'Endereçamento MAC Ethernet',
    sectionId: 'mod7-sec2',
    difficulty: 'Média',
    statement:
      'Durante uma aula técnica sobre endereçamento de Camada 2 em redes locais corporativas e dispositivos IoT cabeados, o instrutor listou cinco afirmações.\n\nAssinale a única afirmação **INCORRETA**:',
    options: [
      {
        letter: 'A',
        text: 'Qualquer dispositivo IoT com interface Ethernet possui um endereço MAC associado.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta: toda interface Ethernet ativa em uma LAN precisa de um endereço MAC para transmitir e receber quadros.',
      },
      {
        letter: 'B',
        text: 'O prefixo 0x é utilizado em documentação para distinguir números hexadecimais de decimais.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: o prefixo 0x evita ambiguidade entre notações como 10 em decimal e 0x10 em hexadecimal.',
      },
      {
        letter: 'C',
        text: 'O protocolo ARP mapeia endereços IPv4 em endereços MAC na rede local.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta: ARP (Address Resolution Protocol) resolve IP para MAC em segmentos Ethernet IPv4.',
      },
      {
        letter: 'D',
        text: 'Um endereço MAC de 48 bits equivale a 6 bytes ou 12 dígitos hexadecimais.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Afirmação correta: 48 ÷ 8 = 6 bytes e 48 ÷ 4 = 12 dígitos hexadecimais.',
      },
      {
        letter: 'E',
        text: 'O endereço MAC de broadcast pode ser gravado como endereço de origem de uma NIC.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A única afirmação incorreta é a E: o endereço de broadcast (FF-FF-FF-FF-FF-FF) só pode aparecer como destino de um quadro; o endereço MAC de origem deve ser obrigatoriamente unicast.',
  },
  {
    id: 'sim7_12',
    topicTag: 'Quadro Ethernet e Padrão IEEE 802.3',
    sectionId: 'mod7-sec1',
    difficulty: 'Média',
    statement:
      'Uma equipe de armazenamento em rede (NAS/iSCSI) em switches Gigabit Ethernet deseja otimizar a transferência de grandes volumes de arquivos usando quadros com tamanho total superior a 1.518 bytes sem tag VLAN.\n\nEsses quadros são tecnicamente conhecidos como:',
    options: [
      {
        letter: 'A',
        text: 'Fragmentos de colisão (runts), que são encaminhados somente em half-duplex.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Runts ou fragmentos de colisão são quadros menores que 64 bytes (sempre descartados), não maiores que 1.518 bytes.',
      },
      {
        letter: 'B',
        text: 'Quadros jumbo (ou baby giant), suportados pela maioria dos switches Fast/Gigabit atuais.',
      },
      {
        letter: 'C',
        text: 'Preâmbulos estendidos, que substituem automaticamente o campo FCS do quadro.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O Preâmbulo permanece fixo em 7 bytes e o FCS em 4 bytes; o aumento ocorre no payload.',
      },
      {
        letter: 'D',
        text: 'Quadros CSMA/CD, obrigatórios em enlaces ponto a ponto de 100 Gbps Ethernet.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Enlaces modernos de 100 Gbps em full-duplex não utilizam CSMA/CD.',
      },
      {
        letter: 'E',
        text: 'Quadros LLC 802.2, que dispensam os campos de endereço MAC de origem e destino.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Mesmo com payloads maiores, os campos de endereço MAC de origem e destino continuam obrigatórios no quadro Ethernet.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Quadros que excedem o limite clássico IEEE 802.3 de 1.518 bytes (ou 1.522 bytes com tag 802.1Q) são chamados de jumbo frames ou baby giants, sendo frequentemente suportados e configuráveis em switches Fast e Gigabit Ethernet.',
  },
  {
    id: 'sim7_13',
    topicTag: 'Métodos de Encaminhamento e Buffering de Memória',
    sectionId: 'mod7-sec4',
    difficulty: 'Difícil',
    statement:
      'Em um ambiente de campus onde estações Fast Ethernet (100 Mbps) enviam dados para um servidor conectado a uma porta uplink Gigabit Ethernet (1 Gbps), o arquiteto revisa o comportamento dos métodos de comutação.\n\nJulgue as afirmativas técnicas a seguir:\n\nI — O store-and-forward é o método adequado para comutar quadros entre portas de entrada e saída com velocidades diferentes.\nII — O fragment-free descarta fragmentos de colisão menores que 64 bytes, mas não detecta erros de CRC ocorridos após o byte 64.\nIII — O fast-forward apresenta maior latência que o store-and-forward devido ao cálculo completo do CRC antes do envio.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I, apenas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O item II também é verdadeiro: fragment-free lê apenas os 64 primeiros bytes, filtrando runts sem checar o FCS final.',
      },
      {
        letter: 'B',
        text: 'II e III, apenas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O item III está incorreto porque o fast-forward tem a menor latência e não realiza cálculo de CRC.',
      },
      {
        letter: 'C',
        text: 'I e III, apenas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O item III inverte a relação de latência entre fast-forward e store-and-forward.',
      },
      {
        letter: 'D',
        text: 'I e II, apenas.',
      },
      {
        letter: 'E',
        text: 'I, II e III.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Trata incorretamente o item III como verdadeiro; quem calcula o CRC completo e possui maior latência é o store-and-forward.',
      },
    ],
    correctLetter: 'D',
    justification:
      'I está correta porque o store-and-forward armazena o quadro inteiro em buffer, viabilizando comutação entre velocidades distintas. II está correta pois fragment-free lê só os 64 primeiros bytes. III está incorreta pois fast-forward tem a menor latência e não calcula CRC.',
  },
  {
    id: 'sim7_14',
    topicTag: 'Duplex, Velocidade e Auto-MDIX',
    sectionId: 'mod7-sec5',
    difficulty: 'Média',
    statement:
      'Ao preparar um guia rápido de cabeamento e interfaces Ethernet para novos técnicos de campo, o coordenador incluiu cinco diretrizes.\n\nTodas as diretrizes estão corretas, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'Em dispositivos sem Auto-MDIX, a ligação switch-switch exige obrigatoriamente cabo direto.',
      },
      {
        letter: 'B',
        text: 'Em dispositivos sem Auto-MDIX, a ligação switch-PC utiliza tradicionalmente cabo direto.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Diretriz correta: dispositivos diferentes (switch para PC ou roteador) utilizavam cabo direto sem Auto-MDIX.',
      },
      {
        letter: 'C',
        text: 'Com Auto-MDIX habilitado, o switch detecta e adapta automaticamente cabos diretos ou crossover.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Diretriz correta: o Auto-MDIX inverte eletronicamente os pares de transmissão/recepção conforme o cabo conectado.',
      },
      {
        letter: 'D',
        text: 'Em modo half-duplex ocorre transmissão bidirecional alternada, com risco de colisões.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Diretriz correta: half-duplex não permite envio e recepção simultâneos no mesmo enlace.',
      },
      {
        letter: 'E',
        text: 'O comando show controllers ethernet-controller permite inspecionar detalhes físicos da porta.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Diretriz correta: trata-se de comando real do Cisco IOS para verificar o estado físico e Auto-MDIX da interface.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A exceção é a alternativa A: sem o recurso Auto-MDIX, a interligação entre equipamentos semelhantes (como switch com switch) exige cabo crossover (cruzado), e não cabo direto.',
  },
  {
    id: 'sim7_15',
    topicTag: 'Tabela de Endereços MAC e Encaminhamento',
    sectionId: 'mod7-sec3',
    difficulty: 'Fácil',
    statement:
      'Dois computadores antigos (PC1 e PC2) ainda estão ligados a um pequeno hub conectado à porta Fa0/5 de um switch Ethernet. Quando PC1 envia um quadro unicast para PC2, o switch recebe o quadro na porta Fa0/5 e verifica na tabela CAM que tanto o MAC de origem quanto o de destino estão registrados nessa mesma porta.\n\nNessa situação específica de filtragem local, o switch irá:',
    options: [
      {
        letter: 'A',
        text: 'Devolver o quadro pela própria porta Fa0/5 para alcançar o PC2.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Um switch nunca encaminha um quadro recebido de volta pela mesma porta de entrada; o hub já entregou o quadro ao PC2.',
      },
      {
        letter: 'B',
        text: 'Inundar o quadro por todas as demais portas da VLAN para confirmar o destino.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'A inundação ocorre apenas para unicast desconhecido, broadcast ou multicast; aqui o destino já é conhecido em Fa0/5.',
      },
      {
        letter: 'C',
        text: 'Descartar o quadro recebido, pois ambos os hosts já compartilham o segmento da porta Fa0/5.',
      },
      {
        letter: 'D',
        text: 'Apagar imediatamente o MAC do PC2 da tabela CAM e aguardar novo broadcast.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A entrada de PC2 permanece válida na tabela CAM até expirar por inatividade (300 s); apenas o quadro é filtrado/descartado.',
      },
      {
        letter: 'E',
        text: 'Alterar o endereço MAC de destino para FF-FF-FF-FF-FF-FF antes de retransmitir.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Switches de Camada 2 não reescrevem o endereço MAC de destino para broadcast.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Quando o MAC de destino está associado à mesma porta pela qual o quadro entrou (Fa0/5), o switch aplica filtragem local e descarta o quadro, pois a comunicação entre PC1 e PC2 já ocorreu no segmento conectado àquela porta.',
  },
];
