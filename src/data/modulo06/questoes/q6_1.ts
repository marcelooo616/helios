import type { CesgranrioQuestion } from '../../../types/course';

export const questoes6_1: CesgranrioQuestion[] = [
  {
    id: 'q6_1_1',
    topicTag: 'Finalidade da Camada de Enlace e Subcamadas LLC e MAC',
    sectionId: 'mod6-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante a especificação de uma estação de trabalho corporativa que precisa acessar simultaneamente a LAN cabeada e a rede sem fio, o analista observa a presença de duas interfaces de rede distintas (Ethernet e Wi-Fi).\n\nEssa necessidade de placas de rede (NICs) específicas ocorre porque a camada de enlace de dados tem como função principal:',
    options: [
      {
        letter: 'A',
        text: 'Definir o roteamento lógico fim a fim entre redes IP distintas usando tabelas dinâmicas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O roteamento lógico fim a fim entre redes IP pertence à camada de rede (Camada 3), não à camada de enlace.',
      },
      {
        letter: 'B',
        text: 'Preparar os dados das camadas superiores para transmissão em um meio físico específico.',
      },
      {
        letter: 'C',
        text: 'Estabelecer sessões criptografadas confiáveis com controle de portas TCP de aplicação.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Controle de portas TCP e confiabilidade ponta a ponta pertencem à camada de transporte, e criptografia às camadas superiores.',
      },
      {
        letter: 'D',
        text: 'Converter exclusivamente sinais analógicos em pacotes IP sem considerar o meio utilizado.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A camada de enlace depende diretamente das características do meio físico para encapsular quadros, não apenas converte sinais em IP.',
      },
      {
        letter: 'E',
        text: 'Padronizar uma única técnica física de transmissão válida para Ethernet, Wi-Fi e Bluetooth.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Cada tecnologia de meio físico possui características elétricas, procedurais e de acesso próprias, exigindo NICs específicas.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A camada de enlace de dados (Camada 2) adapta e prepara os pacotes provenientes da camada de rede para serem transmitidos em meios físicos com características distintas, função implementada pela placa de rede (NIC) de cada tecnologia.',
  },
  {
    id: 'q6_1_2',
    topicTag: 'Finalidade da Camada de Enlace e Subcamadas LLC e MAC',
    sectionId: 'mod6-sec1',
    difficulty: 'Média',
    statement:
      'Ao analisar a arquitetura definida pelo padrão IEEE 802 para redes locais e metropolitanas, um engenheiro de telecomunicações estuda a divisão da camada de enlace de dados em duas subcamadas.\n\nSobre as funções das subcamadas LLC e MAC, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'A LLC controla o acesso físico ao meio compartilhado, enquanto a MAC conversa com o software IP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Os papéis estão trocados: a subcamada MAC controla o acesso ao meio e a LLC faz a interface com o software de rede.',
      },
      {
        letter: 'B',
        text: 'A LLC opera no padrão IEEE 802.3, enquanto a MAC opera exclusivamente no padrão IEEE 802.2.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'A subcamada LLC é definida pelo IEEE 802.2, enquanto o IEEE 802.3 especifica a tecnologia Ethernet (subcamada MAC).',
      },
      {
        letter: 'C',
        text: 'A LLC insere o trailer de detecção de erros no quadro, enquanto a MAC traduz nomes DNS locais.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O encapsulamento e a inserção de delimitadores/trailer no quadro são atribuições da subcamada MAC, e DNS é camada de aplicação.',
      },
      {
        letter: 'D',
        text: 'A LLC faz a interface com o software de rede, enquanto a MAC realiza encapsulamento e acesso ao meio.',
      },
      {
        letter: 'E',
        text: 'A LLC substitui completamente a camada física em WLANs, enquanto a MAC gerencia apenas links seriais.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Nenhuma subcamada de enlace substitui a camada física, e a MAC atua em LANs, WLANs e WPANs, não apenas em links seriais.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No padrão IEEE 802, a subcamada LLC (IEEE 802.2) promove a comunicação entre o software de rede das camadas superiores e o hardware, enquanto a subcamada MAC encapsula os pacotes em quadros, trata o endereçamento físico e controla o acesso ao meio.',
  },
  {
    id: 'q6_1_3',
    topicTag: 'Finalidade da Camada de Enlace e Subcamadas LLC e MAC',
    sectionId: 'mod6-sec1',
    difficulty: 'Média',
    statement:
      'Em um laboratório de homologação de redes corporativas, três tecnologias padronizadas pelo IEEE 802 precisam ser associadas corretamente em uma tabela de especificações técnicas:\n\nI — Rede local cabeada Ethernet.\nII — Rede local sem fio (WLAN).\nIII — Rede pessoal sem fio (WPAN, como Bluetooth).\n\nOs padrões IEEE que especificam a subcamada MAC para I, II e III são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'IEEE 802.3, IEEE 802.11 e IEEE 802.15.',
      },
      {
        letter: 'B',
        text: 'IEEE 802.2, IEEE 802.3 e IEEE 802.11.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Desloca a numeração e inclui o 802.2 (que corresponde à subcamada LLC) no lugar de uma tecnologia de acesso ao meio.',
      },
      {
        letter: 'C',
        text: 'IEEE 802.11, IEEE 802.3 e IEEE 802.15.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os padrões de Ethernet cabeada (802.3) e rede local sem fio WLAN (802.11).',
      },
      {
        letter: 'D',
        text: 'IEEE 802.3, IEEE 802.15 e IEEE 802.11.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os padrões de WLAN (802.11) e WPAN/Bluetooth (802.15) nas duas últimas posições.',
      },
      {
        letter: 'E',
        text: 'IEEE 802.3, IEEE 802.11 e IEEE 802.2.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Substitui o padrão WPAN (802.15) pelo padrão da subcamada LLC (802.2).',
      },
    ],
    correctLetter: 'A',
    justification:
      'Na família IEEE 802, o padrão 802.3 refere-se à Ethernet cabeada, o 802.11 às redes locais sem fio (WLAN/Wi-Fi) e o 802.15 às redes pessoais sem fio (WPAN, abrangendo Bluetooth e RFID/Zigbee).',
  },
];
