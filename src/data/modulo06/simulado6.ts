import type { CesgranrioQuestion } from '../../types/course';

export const simulado6: CesgranrioQuestion[] = [
  {
    id: 'sim6_1',
    topicTag: 'Finalidade da Camada de Enlace e Subcamadas LLC e MAC',
    sectionId: 'mod6-sec1',
    difficulty: 'Fácil',
    statement:
      'Em um projeto de modernização de rede de campus, a equipe avalia o componente de hardware que implementa diretamente as funções da camada de enlace de dados para cada tecnologia física instalada nos computadores.\n\nO componente responsável por preparar os dados para o meio físico específico é:',
    options: [
      {
        letter: 'A',
        text: 'A placa de rede (NIC) correspondente à tecnologia do meio utilizado.',
      },
      {
        letter: 'B',
        text: 'O módulo de memória RAM usado para armazenar as tabelas de roteamento.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A memória RAM armazena dados em processamento do sistema operacional, não implementa funções da camada de enlace para um meio físico.',
      },
      {
        letter: 'C',
        text: 'O servidor DNS responsável pela resolução lógica de nomes de domínio.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O DNS atua na camada de aplicação resolvendo nomes para endereços IP, sem preparar quadros para o meio físico.',
      },
      {
        letter: 'D',
        text: 'O protocolo TCP encarregado da entrega confiável ponta a ponta em software.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O TCP opera na camada de transporte e não trata particularidades elétricas ou de acesso ao meio físico.',
      },
      {
        letter: 'E',
        text: 'A fonte de alimentação que estabiliza a energia elétrica do gabinete.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A fonte fornece energia elétrica aos componentes, sem encapsular quadros ou controlar acesso ao meio de rede.',
      },
    ],
    correctLetter: 'A',
    justification:
      'As funções da camada de enlace de dados são implementadas pela placa de rede (NIC — Network Interface Card). Como cada meio possui características próprias, utilizam-se NICs distintas para Ethernet, Wi-Fi e Bluetooth.',
  },
  {
    id: 'sim6_2',
    topicTag: 'Topologias de Rede Física e Lógica em WANs e LANs',
    sectionId: 'mod6-sec2',
    difficulty: 'Fácil',
    statement:
      'Ao assumir a operação de uma filial recém-implantada, um analista recebe um diagrama que exibe as interfaces de cada roteador, as sub-redes IP configuradas e os fluxos virtuais de comunicação entre departamentos.\n\nEsse tipo de documentação corresponde à topologia:',
    options: [
      {
        letter: 'A',
        text: 'Física de cabeamento estruturado em salas e racks.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A topologia física mapeia localização de equipamentos, racks e cabos, não interfaces IP e fluxos virtuais.',
      },
      {
        letter: 'B',
        text: 'Em barramento coaxial com conectores T passivos.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Barramento coaxial é uma topologia física legada de LAN, sem relação com o diagrama lógico de interfaces IP.',
      },
      {
        letter: 'C',
        text: 'De energia redundante para bastidores de servidores.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Topologia elétrica descreve alimentação de racks, não o encaminhamento lógico de dados entre sub-redes.',
      },
      {
        letter: 'D',
        text: 'Lógica da rede, representando caminhos e conexões virtuais.',
      },
      {
        letter: 'E',
        text: 'Mecânica dos patch panels e bandejas de fibra óptica.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Patch panels e bandejas fazem parte da documentação física, não da visão lógica de interfaces e IPs.',
      },
    ],
    correctLetter: 'D',
    justification:
      'A topologia lógica descreve as conexões virtuais, as interfaces envolvidas, o endereçamento IP e a forma como os dados circulam logicamente pela rede.',
  },
  {
    id: 'sim6_3',
    topicTag: 'Modos de Comunicação (Half-Duplex e Full-Duplex) e Controle de Acesso ao Meio',
    sectionId: 'mod6-sec3',
    difficulty: 'Fácil',
    statement:
      'Durante a análise de desempenho de uma rede local legada que ainda utiliza um hub Ethernet, o analista nota lentidão e colisões frequentes quando várias estações tentam acessar um servidor de arquivos.\n\nO modo de comunicação imposto por um hub Ethernet compartilhado é o:',
    options: [
      {
        letter: 'A',
        text: 'Full-duplex, permitindo transmissão e recepção simultâneas em todas as portas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Full-duplex é bidirecional simultâneo e típico de switches Ethernet modernos, não de hubs compartilhados.',
      },
      {
        letter: 'B',
        text: 'Half-duplex, permitindo apenas transmissão ou recepção de cada vez no meio.',
      },
      {
        letter: 'C',
        text: 'Simplex, bloqueando permanentemente o retorno de quadros ao transmissor.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Simplex permite tráfego apenas em uma direção; hubs permitem bidirecionalidade, porém alternada.',
      },
      {
        letter: 'D',
        text: 'Determinístico por token, reservando janelas fixas para cada porta do hub.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Hubs Ethernet usam contenção (CSMA/CD), e não passagem determinística de token ou janelas fixas.',
      },
      {
        letter: 'E',
        text: 'Multiplexado por frequência óptica, eliminando qualquer risco de colisão.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Hubs Ethernet legados operam em sinal elétrico compartilhado e sofrem colisões frequentes.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Hubs Ethernet compartilham um único meio físico e operam em modo half-duplex (bidirecional alternado), no qual cada estação pode transmitir ou receber por vez, estando sujeita a colisões.',
  },
  {
    id: 'sim6_4',
    topicTag: 'Formato e Campos do Quadro de Enlace de Dados',
    sectionId: 'mod6-sec4',
    difficulty: 'Fácil',
    statement:
      'Em um protocolo genérico de camada de enlace, uma estação transmissora precisa garantir que um servidor sobrecarregado não perca dados por receber quadros em velocidade superior à sua capacidade de processamento.\n\nNo formato geral do quadro de camada 2, esse ajuste está associado ao campo de:',
    options: [
      {
        letter: 'A',
        text: 'Endereçamento físico de origem e destino local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O campo de endereçamento identifica as interfaces remetente e destinatária no enlace, não controla o ritmo de envio.',
      },
      {
        letter: 'B',
        text: 'Tipo do protocolo encapsulado da camada de rede.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O campo Tipo indica se a carga útil contém IPv4, IPv6 ou outro protocolo L3, sem gerenciar controle de fluxo.',
      },
      {
        letter: 'C',
        text: 'Detecção de erros localizado no trailer final.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O trailer verifica se houve corrupção de bits no trânsito, não regula a taxa de transmissão entre nós.',
      },
      {
        letter: 'D',
        text: 'Delimitação de início e fim da transmissão física.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Os delimitadores apenas sinalizam onde o quadro começa e termina no meio físico.',
      },
      {
        letter: 'E',
        text: 'Controle, que inclui serviços como controle de fluxo.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O campo de Controle no cabeçalho do quadro de camada 2 identifica serviços de controle do enlace, incluindo o controle de fluxo para evitar que o transmissor sobrecarregue o receptor.',
  },
  {
    id: 'sim6_5',
    topicTag: 'Endereços de Camada 2 e Encaminhamento Salto a Salto',
    sectionId: 'mod6-sec5',
    difficulty: 'Fácil',
    statement:
      'Um estudante de redes pergunta por que não basta o endereço MAC para enviar um pacote da sua casa até um servidor hospedado em outro continente através de múltiplos roteadores.\n\nO motivo técnico correto é que o endereço de camada 2 (MAC) é utilizado exclusivamente para:',
    options: [
      {
        letter: 'A',
        text: 'Roteamento hierárquico global em backbones da internet.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O roteamento hierárquico global é função dos endereços lógicos IP (Camada 3), não do endereço MAC.',
      },
      {
        letter: 'B',
        text: 'Identificar aplicações e sessões simultâneas em um servidor.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Aplicações e sessões são identificadas pelas portas TCP/UDP na camada de transporte.',
      },
      {
        letter: 'C',
        text: 'Entrega local de quadros dentro de um mesmo segmento de rede.',
      },
      {
        letter: 'D',
        text: 'Resolver automaticamente nomes DNS sem servidores dedicados.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O endereço MAC não possui função de resolução de nomes DNS na camada de aplicação.',
      },
      {
        letter: 'E',
        text: 'Substituir o cabeçalho IPv4 em enlaces WAN de longa distância.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O pacote IP permanece necessário para o roteamento fim a fim; o MAC atua apenas em cada enlace local.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O endereço físico de camada 2 (MAC) tem escopo restrito ao enlace local, sendo empregado apenas para entregar o quadro de uma interface à próxima dentro do mesmo segmento de rede.',
  },
  {
    id: 'sim6_6',
    topicTag: 'Finalidade da Camada de Enlace e Subcamadas LLC e MAC',
    sectionId: 'mod6-sec1',
    difficulty: 'Média',
    statement:
      'Um desenvolvedor de drivers de rede está explicando como o sistema operacional consegue enviar pacotes IPv4 e IPv6 tanto por uma placa Ethernet quanto por um adaptador Wi-Fi sem reescrever o código da camada de rede.\n\nA subcamada da camada de enlace definida pelo IEEE 802.2 que garante essa interface entre o software de rede e o hardware é a:',
    options: [
      {
        letter: 'A',
        text: 'MAC, encarregada exclusivamente de converter sinais elétricos em luz.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A MAC trata encapsulamento, endereçamento físico e acesso ao meio; a conversão física pertence à camada 1.',
      },
      {
        letter: 'B',
        text: 'PHY, responsável por gerar endereços lógicos dinâmicos via DHCP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'PHY refere-se à camada física, e DHCP é um protocolo de camada de aplicação para entrega de IPs.',
      },
      {
        letter: 'C',
        text: 'WAN, responsável pela padronização de cabos coaxiais em escritórios.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'WAN é um tipo de rede de longa distância, não uma subcamada IEEE 802 de interface com software.',
      },
      {
        letter: 'D',
        text: 'LLC, que promove a comunicação entre camadas superiores e o hardware.',
      },
      {
        letter: 'E',
        text: 'WPAN, dedicada ao controle de fluxo em links seriais de longa distância.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'WPAN designa redes pessoais sem fio (IEEE 802.15), não a subcamada lógica de enlace IEEE 802.2.',
      },
    ],
    correctLetter: 'D',
    justification:
      'A subcamada LLC (Logical Link Control — IEEE 802.2) atua como ponte entre o software de rede das camadas superiores e o hardware específico da subcamada MAC e da camada física.',
  },
  {
    id: 'sim6_7',
    topicTag: 'Modos de Comunicação (Half-Duplex e Full-Duplex) e Controle de Acesso ao Meio',
    sectionId: 'mod6-sec3',
    difficulty: 'Média',
    statement:
      'Considere os cenários de operação de três redes distintas avaliadas em uma auditoria técnica:\n\nI — Rede local Ethernet com fio legada baseada em hubs.\nII — Rede local sem fio corporativa padrão IEEE 802.11.\nIII — Rede determinística legada Token Ring.\n\nOs mecanismos de controle de acesso ao meio associados respectivamente a I, II e III são:',
    options: [
      {
        letter: 'A',
        text: 'CSMA/CD, CSMA/CA e acesso controlado determinístico.',
      },
      {
        letter: 'B',
        text: 'CSMA/CA, CSMA/CD e acesso controlado determinístico.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os mecanismos de Ethernet legada (CSMA/CD) e de Wi-Fi 802.11 (CSMA/CA).',
      },
      {
        letter: 'C',
        text: 'Acesso controlado, CSMA/CD e CSMA/CA.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Desloca a associação correta entre as três tecnologias de rede avaliadas.',
      },
      {
        letter: 'D',
        text: 'CSMA/CD, full-duplex dedicado e CSMA/CA.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Redes IEEE 802.11 operam em half-duplex com CSMA/CA, e Token Ring não adota CSMA/CA.',
      },
      {
        letter: 'E',
        text: 'HDLC, CSMA/CA e CSMA/CD sem contenção.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'HDLC é protocolo WAN serial, e CSMA/CD é um método baseado em contenção, não livre dela.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Ethernet legada (half-duplex com hub) usa CSMA/CD (detecção de colisão), Wi-Fi IEEE 802.11 usa CSMA/CA (prevenção de colisão) e Token Ring exemplifica o acesso controlado determinístico.',
  },
  {
    id: 'sim6_8',
    topicTag: 'Topologias de Rede Física e Lógica em WANs e LANs',
    sectionId: 'mod6-sec2',
    difficulty: 'Média',
    statement:
      'Uma empresa possui seis centros regionais distribuídos no país e avalia uma topologia WAN em malha completa (full mesh) para interligá-los com redundância máxima entre todos os pares.\n\nA quantidade de enlaces ponto a ponto necessários para formar essa malha completa é:',
    options: [
      {
        letter: 'A',
        text: '6 enlaces, correspondendo exatamente ao número de sites.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Seis enlaces fecham apenas um anel simples, e não uma malha completa entre todos os pares de sites.',
      },
      {
        letter: 'B',
        text: '5 enlaces, formando uma estrutura hub-and-spoke central.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Cinco enlaces (n - 1) correspondem à topologia hub-and-spoke, não à malha completa.',
      },
      {
        letter: 'C',
        text: '30 enlaces, calculados pela multiplicação n × (n - 1).',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Esquece de dividir por 2, contando cada enlace bidirecional em duplicidade.',
      },
      {
        letter: 'D',
        text: '12 enlaces, correspondendo ao dobro da quantidade de sites.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O cálculo 2 × n não corresponde à fórmula combinatória de uma malha completa.',
      },
      {
        letter: 'E',
        text: '15 enlaces, calculados pela fórmula n × (n - 1) / 2.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Em uma topologia em malha completa (full mesh) com n nós, o total de enlaces bidirecionais é dado por n × (n - 1) / 2. Para n = 6: 6 × 5 / 2 = 15 enlaces.',
  },
  {
    id: 'sim6_9',
    topicTag: 'Formato e Campos do Quadro de Enlace de Dados',
    sectionId: 'mod6-sec4',
    difficulty: 'Média',
    statement:
      'Um switch gerenciável recebeu uma rajada de quadros com falha no cálculo de integridade em uma interface Ethernet devido a interferência eletromagnética no cabo de par trançado.\n\nAo detectar que o quadro chegou corrompido por meio do trailer de detecção de erros, a ação padrão da camada de enlace é:',
    options: [
      {
        letter: 'A',
        text: 'Encaminhar o quadro normalmente e pedir correção ao DNS.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Quadros corrompidos não são encaminhados, e o DNS não realiza correção de erros de camada 2.',
      },
      {
        letter: 'B',
        text: 'Rejeitar e descartar imediatamente o quadro corrompido.',
      },
      {
        letter: 'C',
        text: 'Reescrever os bits inválidos usando o campo Tipo do cabeçalho.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O campo Tipo apenas identifica o protocolo L3 encapsulado; ele não corrige bits corrompidos.',
      },
      {
        letter: 'D',
        text: 'Converter o quadro para full-duplex antes de entregá-lo ao IP.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O modo duplex define o sentido de transmissão do enlace, não corrige erros detectados em um quadro.',
      },
      {
        letter: 'E',
        text: 'Preservar apenas o trailer e encaminhar o payload sem cabeçalho.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Sem garantia de integridade do quadro inteiro, tanto cabeçalho quanto payload são descartados.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O mecanismo de detecção de erros no trailer (FCS/CRC) permite identificar quadros corrompidos em trânsito. Quando a verificação falha, a interface receptora rejeita e descarta o quadro.',
  },
  {
    id: 'sim6_10',
    topicTag: 'Endereços de Camada 2 e Encaminhamento Salto a Salto',
    sectionId: 'mod6-sec5',
    difficulty: 'Média',
    statement:
      'Em um ambiente corporativo com PC1 conectado ao roteador R1, que por sua vez se liga ao roteador R2 conectado ao servidor web, um pacote IP já passou por R1 e agora trafega no enlace intermediário entre R1 e R2.\n\nNesse segundo salto, os endereços MAC de origem e destino presentes no cabeçalho do quadro são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'Interface de saída do R1 e interface de entrada do R2.',
      },
      {
        letter: 'B',
        text: 'Interface do PC1 e interface do servidor web remoto.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Esses pertencem às pontas da comunicação IP; no enlace R1-R2 os endereços MAC são os das interfaces dos próprios roteadores.',
      },
      {
        letter: 'C',
        text: 'Interface do PC1 e interface de entrada do R1.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Corresponde ao primeiro salto (PC1 até R1), já concluído antes do envio ao enlace R1-R2.',
      },
      {
        letter: 'D',
        text: 'Interface de saída do R2 e interface do servidor web.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Corresponde ao terceiro e último salto (R2 até o servidor web), não ao salto intermediário.',
      },
      {
        letter: 'E',
        text: 'Interface de entrada do R2 e interface de saída do R1.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Inverte a ordem entre origem (R1) e destino (R2) no segundo salto.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A cada salto, o roteador cria um novo quadro L2 usando o MAC de sua interface de saída como origem e o MAC da interface do próximo salto como destino. Entre R1 e R2: origem = R1 (saída), destino = R2 (entrada).',
  },
  {
    id: 'sim6_11',
    topicTag: 'Modos de Comunicação (Half-Duplex e Full-Duplex) e Controle de Acesso ao Meio',
    sectionId: 'mod6-sec3',
    difficulty: 'Média',
    statement:
      'Durante a solução de problemas em um enlace Ethernet entre um servidor e um switch gerenciável, o analista executa um comando de inspeção da interface e observa o modo de operação negociado.\n\nSobre o comportamento de redes Ethernet modernas com switches em full-duplex em comparação às redes Ethernet antigas com hubs em half-duplex, é correto afirmar que:',
    options: [
      {
        letter: 'A',
        text: 'Switches modernos exigem CSMA/CD ativo em todas as portas full-duplex.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Em portas full-duplex ponto a ponto não há colisão, dispensando o uso do CSMA/CD.',
      },
      {
        letter: 'B',
        text: 'Hubs oferecem o dobro de vazão útil porque transmitem sem alternância.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Hubs alternam envio e recepção (half-duplex) e sofrem colisões; switches full-duplex oferecem transmissão simultânea.',
      },
      {
        letter: 'C',
        text: 'Enlaces comutados full-duplex eliminam colisões ao separar envio e recepção.',
      },
      {
        letter: 'D',
        text: 'O modo full-duplex é obrigatório em todas as redes locais sem fio 802.11.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Redes Wi-Fi IEEE 802.11 utilizam meio de rádio compartilhado e operam em modo half-duplex.',
      },
      {
        letter: 'E',
        text: 'O modo half-duplex permite que o switch envie pacotes IP sem cabeçalho MAC.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Independentemente do modo duplex, quadros Ethernet sempre exigem cabeçalho de camada 2.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Em switches Ethernet modernos operando em full-duplex, cada estação possui um enlace dedicado permitindo transmissão e recepção simultâneas, o que elimina o domínio de colisão e dispensa o CSMA/CD.',
  },
  {
    id: 'sim6_12',
    topicTag: 'Finalidade da Camada de Enlace e Subcamadas LLC e MAC',
    sectionId: 'mod6-sec1',
    difficulty: 'Média',
    statement:
      'Uma empresa implanta sensores industriais sem fio de curto alcance (Bluetooth/RFID) integrados a um gateway que também possui interface Wi-Fi e conexão Ethernet cabeada até o datacenter.\n\nNo conjunto de normas IEEE 802, os padrões que correspondem respectivamente à rede pessoal sem fio (WPAN), à rede local sem fio (WLAN) e à Ethernet cabeada são:',
    options: [
      {
        letter: 'A',
        text: '802.3, 802.11 e 802.15.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Apresenta a ordem inversa da solicitada pelo enunciado (coloca Ethernet primeiro e WPAN por último).',
      },
      {
        letter: 'B',
        text: '802.11, 802.15 e 802.3.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Troca os dois primeiros padrões, atribuindo WLAN a WPAN e vice-versa.',
      },
      {
        letter: 'C',
        text: '802.15, 802.2 e 802.3.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Substitui o padrão WLAN (802.11) pelo padrão da subcamada lógica LLC (802.2).',
      },
      {
        letter: 'D',
        text: '802.15, 802.3 e 802.11.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Inverte as posições finais entre Ethernet cabeada (802.3) e WLAN sem fio (802.11).',
      },
      {
        letter: 'E',
        text: '802.15, 802.11 e 802.3.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O padrão IEEE 802.15 abrange redes pessoais sem fio (WPAN, como Bluetooth e RFID/Zigbee), o IEEE 802.11 define WLAN (Wi-Fi) e o IEEE 802.3 especifica Ethernet cabeada.',
  },
  {
    id: 'sim6_13',
    topicTag: 'Topologias de Rede Física e Lógica em WANs e LANs',
    sectionId: 'mod6-sec2',
    difficulty: 'Difícil',
    statement:
      'Um arquiteto de infraestrutura analisa um projeto de expansão de campus e matrizes com quatro premissas técnicas distintas:\n\nI — A topologia LAN em estrela estendida interliga dois ou mais nós centrais de redes em estrela.\nII — A topologia WAN hub-and-spoke centraliza o tráfego das filiais em um nó principal, gerando ponto único de falha.\nIII — A topologia LAN em anel é exclusiva de redes Wi-Fi modernas para evitar colisões em rádio.\nIV — A topologia WAN ponto a ponto exige o mesmo custo elevado de cabeamento de uma malha completa.\n\nEstão corretas **APENAS** as premissas:',
    options: [
      {
        letter: 'A',
        text: 'I e III.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A premissa III é falsa: anel não é usado em Wi-Fi, mas sim em redes legadas Token Ring e backbones ópticos.',
      },
      {
        letter: 'B',
        text: 'I e II.',
      },
      {
        letter: 'C',
        text: 'II e IV.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A premissa IV é falsa: ponto a ponto é a topologia WAN mais simples e de menor custo, ao contrário da malha completa.',
      },
      {
        letter: 'D',
        text: 'I, II e III.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Inclui incorretamente a premissa III, que associa de forma equivocada a topologia em anel às redes Wi-Fi.',
      },
      {
        letter: 'E',
        text: 'II, III e IV.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Considera verdadeiras duas premissas falsas (III e IV) e exclui incorretamente a premissa I.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Apenas I e II são verdadeiras: a estrela estendida interconecta estrelas por seus nós centrais e a hub-and-spoke centraliza enlaces no hub (ponto único de falha). III é falsa (anel era Token Ring/backbone óptico) e IV é falsa (ponto a ponto é simples, enquanto malha tem alto custo).',
  },
  {
    id: 'sim6_14',
    topicTag: 'Formato e Campos do Quadro de Enlace de Dados',
    sectionId: 'mod6-sec4',
    difficulty: 'Difícil',
    statement:
      'Durante uma auditoria de pacotes em enlaces heterogêneos (Ethernet, IEEE 802.11, PPP e HDLC), um engenheiro analisa o papel dos campos genéricos de um quadro de enlace de dados.\n\nAssinale a alternativa **INCORRETA** a respeito da estrutura e dos campos desses quadros:',
    options: [
      {
        letter: 'A',
        text: 'Diferentes protocolos L2 adotam formatos de quadro distintos, mas mantêm cabeçalho, dados e trailer.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta: cada tecnologia define seus campos específicos mantendo essa organização estrutural comum.',
      },
      {
        letter: 'B',
        text: 'Os delimitadores de início e fim sinalizam ao receptor onde o quadro começa e termina no meio.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta: esses campos garantem a sincronização e identificação dos limites do quadro.',
      },
      {
        letter: 'C',
        text: 'O campo de detecção de erros garante criptografia confidencial do pacote L3 dentro do payload.',
      },
      {
        letter: 'D',
        text: 'O campo Tipo permite identificar qual protocolo de camada 3 está encapsulado na área de dados.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: o campo Tipo distingue protocolos como IPv4 e IPv6 durante o desencapsulamento.',
      },
      {
        letter: 'E',
        text: 'O campo Controle pode transportar informações para controle de fluxo entre transmissor e receptor.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Afirmação correta: o controle de fluxo evita que uma estação rápida sobrecarregue a capacidade do receptor.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A alternativa C é incorreta porque o campo de detecção de erros no trailer (FCS/CRC) verifica apenas a integridade contra corrupção de bits em trânsito; ele não oferece criptografia nem confidencialidade aos dados.',
  },
  {
    id: 'sim6_15',
    topicTag: 'Endereços de Camada 2 e Encaminhamento Salto a Salto',
    sectionId: 'mod6-sec5',
    difficulty: 'Difícil',
    statement:
      'Uma requisição HTTP sai de PC1 (IP 192.168.1.110, MAC AA-AA) via Ethernet para o roteador R1, atravessa um link WAN entre R1 e R2 e chega por Ethernet ao servidor web (IP 172.16.1.99, MAC DD-DD). Suponha que não há NAT no trajeto.\n\nNo instante em que o quadro deixa a interface Ethernet de saída do roteador R2 rumo ao servidor web, os campos de IP origem, IP destino e MAC destino são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'IP da saída de R2, 172.16.1.99 e MAC de entrada de R2.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O IP de origem não muda para o IP de R2 (sem NAT), e o MAC destino deve ser o do servidor web (DD-DD).',
      },
      {
        letter: 'B',
        text: '192.168.1.110, 172.16.1.99 e AA-AA.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Acerta os endereços IP originais, mas usa o MAC do PC1 (AA-AA) como destino em vez do MAC do servidor (DD-DD).',
      },
      {
        letter: 'C',
        text: 'IP de entrada de R1, 172.16.1.99 e DD-DD.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta o IP de destino e o MAC destino, mas altera indevidamente o IP de origem para o de R1.',
      },
      {
        letter: 'D',
        text: '192.168.1.110, 172.16.1.99 e DD-DD.',
      },
      {
        letter: 'E',
        text: '172.16.1.99, 192.168.1.110 e DD-DD.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Inverte os endereços IP de origem e destino da requisição HTTP que parte de PC1 rumo ao servidor web.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Sem NAT, os endereços IP de origem (192.168.1.110) e destino (172.16.1.99) permanecem inalterados até o destino final. No último salto (R2 para o servidor web), o MAC de destino no quadro L2 passa a ser o endereço físico do servidor web (DD-DD).',
  },
];
