import type { CesgranrioQuestion } from '../../../types/course';

export const questoes4_6: CesgranrioQuestion[] = [
  {
    id: 'q4_6_1',
    topicTag: 'Meios Sem Fio (Wireless)',
    sectionId: 'mod4-sec6',
    difficulty: 'Fácil',
    statement:
      'Uma empresa de automação industrial precisa conectar centenas de sensores IoT alimentados por bateria que transmitem pequenos volumes de dados e exigem **baixíssimo consumo de energia**.\n\nEntre os padrões sem fio estudados, o mais indicado para esse perfil de IoT é:',
    options: [
      {
        letter: 'A',
        text: 'Zigbee.',
      },
      {
        letter: 'B',
        text: 'WiMAX (IEEE 802.16).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'WiMAX é voltado para acesso banda larga ponto-multiponto em maior alcance.',
      },
      {
        letter: 'C',
        text: 'Wi-Fi (IEEE 802.11).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Wi-Fi atende WLANs de maior taxa de dados e consumo energético superior ao Zigbee.',
      },
      {
        letter: 'D',
        text: 'Bluetooth (WPAN).',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Bluetooth destina-se a redes pessoais de curta distância, não a malhas amplas de sensores IoT de baixíssimo consumo.',
      },
      {
        letter: 'E',
        text: 'Banda larga celular (4G/5G).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Redes celulares oferecem mobilidade e banda larga com maior demanda energética para sensores simples.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O padrão Zigbee oferece baixa taxa de dados em troca de baixíssimo consumo energético, sendo amplamente adotado em sensores e dispositivos IoT.',
  },
  {
    id: 'q4_6_2',
    topicTag: 'Meios Sem Fio (Wireless)',
    sectionId: 'mod4-sec6',
    difficulty: 'Média',
    statement:
      'Em um auditório corporativo, 60 notebooks conectaram-se simultaneamente ao mesmo Access Point Wi-Fi (IEEE 802.11), causando queda severa na velocidade percebida por cada usuário.\n\nAlém de possíveis interferências externas, essa degradação ocorre estruturalmente porque o meio sem fio opera em modo:',
    options: [
      {
        letter: 'A',
        text: 'Full-duplex dedicado, reservando banda exclusiva por usuário.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O Wi-Fi não opera em full-duplex dedicado; o meio é compartilhado.',
      },
      {
        letter: 'B',
        text: 'Ponto a ponto óptico, sofrendo dispersão modal no ar.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Dispersão modal pertence à fibra multimodo, não ao Wi-Fi.',
      },
      {
        letter: 'C',
        text: 'Half-duplex em meio compartilhado, dividindo a banda entre todos os clientes do AP.',
      },
      {
        letter: 'D',
        text: 'Circuito comutado, bloqueando o acesso após o décimo sexto dispositivo.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Não existe limite fixo de 16 clientes por comutação de circuito no Wi-Fi.',
      },
      {
        letter: 'E',
        text: 'Full-duplex em frequência exclusiva, isolando cada estação em canal próprio.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Os clientes conectados ao mesmo Access Point compartilham o canal e a banda em half-duplex.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Redes wireless utilizam meio compartilhado em operação half-duplex, dividindo a largura de banda disponível entre todos os dispositivos conectados ao mesmo AP.',
  },
  {
    id: 'q4_6_3',
    topicTag: 'Meios Sem Fio (Wireless)',
    sectionId: 'mod4-sec6',
    difficulty: 'Média',
    statement:
      'Ao projetar uma rede sem fio corporativa (WLAN), o analista deve mapear limitações críticas do meio físico wireless.\n\nAssinale a alternativa que apresenta uma limitação **REAL** das redes sem fio.',
    options: [
      {
        letter: 'A',
        text: 'Imunidade a obstáculos físicos que contêm água, como aquários e paredes úmidas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Água (como em aquários) absorve e degrada fortemente o sinal sem fio.',
      },
      {
        letter: 'B',
        text: 'Maior segurança física que o cobre, exigindo acesso ao cabo para interceptação.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'No wireless o sinal fica exposto no ar, dispensando acesso físico ao cabo.',
      },
      {
        letter: 'C',
        text: 'Ausência de interferência de equipamentos como micro-ondas e telefones sem fio.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Micro-ondas e telefones sem fio são fontes clássicas de interferência no Wi-Fi.',
      },
      {
        letter: 'D',
        text: 'Degradação do sinal com a distância e exposição do tráfego no ar aberto.',
      },
      {
        letter: 'E',
        text: 'Impossibilidade de ligar o Access Point a um switch LAN por meio de cabo UTP.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O Access Point é normalmente conectado à infraestrutura cabeada (switch) via cabo UTP.',
      },
    ],
    correctLetter: 'D',
    justification:
      'As redes wireless possuem cobertura limitada (degradação com a distância), sofrem interferência ambiental e expõem o sinal no ar, tornando a segurança requisito crítico.',
  },
];
