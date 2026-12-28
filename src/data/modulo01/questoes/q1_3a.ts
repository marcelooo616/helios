import type { CesgranrioQuestion } from '../../../types/course';

export const questoes1_3a: CesgranrioQuestion[] = [
  {
    id: 'm1-s3-q1',
    topicTag: 'Topologia Física vs Lógica',
    sectionId: 'mod1-sec3',
    difficulty: 'Fácil',
    statement:
      'Para substituir um switch defeituoso e reorganizar o cabeamento estruturado em um armário de telecomunicações, o técnico de campo precisa consultar um diagrama que apresente a localização real dos equipamentos, salas, andares e racks.\n\nEsse diagrama representa a',
    options: [
      {
        letter: 'A',
        text: 'topologia de endereçamento lógico.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O esquema lógico documenta endereços IP, máscaras, sub-redes e VLANs, não a localização física em salas e racks.',
      },
      {
        letter: 'B',
        text: 'matriz de regras de firewall e rotas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Regras de firewall e rotas pertencem ao planejamento lógico e de segurança, não ao mapeamento físico de racks.',
      },
      {
        letter: 'C',
        text: 'tabela de roteamento dinâmico de borda.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Roteamento integra o fluxo lógico dos dados, sem indicar andares ou racks físicos.',
      },
      {
        letter: 'D',
        text: 'topologia física da infraestrutura.',
      },
      {
        letter: 'E',
        text: 'topologia lógica de sub-redes e VLANs.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Sub-redes e VLANs são documentadas na topologia lógica, e não na física.',
      },
    ],
    correctLetter: 'D',
    justification:
      'A topologia física documenta a localização real dos equipamentos, salas, andares, racks e cabeamento físico, sendo usada na manutenção de hardware e cabeamento estruturado.',
  },
  {
    id: 'm1-s3-q2',
    topicTag: 'Topologia Física vs Lógica',
    sectionId: 'mod1-sec3',
    difficulty: 'Média',
    statement:
      'Durante o troubleshooting remoto de uma falha de conectividade entre filiais, o analista de redes analisa um diagrama que exibe endereços IP, máscaras, sub-redes, VLANs e identificação de interfaces como Gi0/0 e Fa0/1.\n\nEsse documento corresponde à',
    options: [
      {
        letter: 'A',
        text: 'planta de cabeamento estruturado, focada em troca de peças no rack.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Cabeamento estruturado e troca de peças no rack pertencem ao uso prático da topologia física.',
      },
      {
        letter: 'B',
        text: 'topologia lógica, empregada em roteamento, firewall e configuração remota.',
      },
      {
        letter: 'C',
        text: 'topologia física, utilizada para localizar salas e andares dos switches.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Salas e andares são objetos da topologia física; IP, máscara, VLANs e interfaces pertencem à lógica.',
      },
      {
        letter: 'D',
        text: 'documentação exclusiva de portas físicas sem relação com fluxo de dados.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Além das interfaces, o diagrama documenta IP, máscaras, sub-redes, VLANs e o fluxo lógico dos dados.',
      },
      {
        letter: 'E',
        text: 'planta baixa elétrica, destinada ao dimensionamento físico de racks.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O diagrama mencionado trata de parâmetros lógicos de rede (IP, sub-redes e VLANs), não de planta elétrica.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A topologia lógica documenta endereçamento IP, máscaras, sub-redes, VLANs, interfaces (ex.: Gi0/0, Fa0/1) e fluxo lógico, sendo usada no troubleshooting e na configuração remota.',
  },
];
