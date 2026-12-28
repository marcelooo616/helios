import type { CesgranrioQuestion } from '../../../types/course';

export const questoes4_5: CesgranrioQuestion[] = [
  {
    id: 'q4_5_1',
    topicTag: 'Cabeamento de Fibra Óptica',
    sectionId: 'mod4-sec5',
    difficulty: 'Fácil',
    statement:
      'Uma operadora precisa interligar data centers situados a dezenas de quilômetros de distância exigindo altíssima largura de banda e menor dispersão possível do pulso de luz.\n\nO tipo de fibra óptica e a fonte emissora mais adequados para esse cenário são:',
    options: [
      {
        letter: 'A',
        text: 'Fibra multimodo (50 mícrons) e LED.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Multimodo com LED tem maior dispersão e alcance limitado a até 550 metros.',
      },
      {
        letter: 'B',
        text: 'Fibra multimodo (62,5 mícrons) e laser.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o laser, mas a fibra multimodo não é a ideal para dezenas de quilômetros.',
      },
      {
        letter: 'C',
        text: 'Fibra monomodo (9 mícrons) e laser.',
      },
      {
        letter: 'D',
        text: 'Fibra monomodo (62,5 mícrons) e LED.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Atribui diâmetro de núcleo multimodo e emissor LED à fibra monomodo.',
      },
      {
        letter: 'E',
        text: 'Fibra monomodo (125 mícrons) e pulso elétrico.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: '125 mícrons é o revestimento externo do vidro e fibra não usa pulso elétrico.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A fibra monomodo (SMF) possui núcleo muito fino (~9 mícrons), utiliza laser como fonte emissora, apresenta menor dispersão e atinge longas distâncias.',
  },
  {
    id: 'q4_5_2',
    topicTag: 'Cabeamento de Fibra Óptica',
    sectionId: 'mod4-sec5',
    difficulty: 'Média',
    statement:
      'Em comparação direta entre fibra **Multimodo (MMF)** e fibra **Monomodo (SMF)**, há um fenômeno óptico que espalha o pulso de luz ao longo do tempo e reduz a força do sinal.\n\nEsse fenômeno, que limita o alcance da multimodo a cerca de 550 metros, é denominado:',
    options: [
      {
        letter: 'A',
        text: 'Diafonia (Crosstalk).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Crosstalk ocorre por indução eletromagnética entre fios de cobre.',
      },
      {
        letter: 'B',
        text: 'Interferência de radiofrequência (RFI).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A fibra óptica é totalmente imune a RFI e EMI.',
      },
      {
        letter: 'C',
        text: 'Cancelamento eletromagnético.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Cancelamento é uma técnica de proteção do cabo par trançado de cobre.',
      },
      {
        letter: 'D',
        text: 'Aterramento capacitivo.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Fibras de vidro não conduzem eletricidade nem utilizam aterramento de sinal.',
      },
      {
        letter: 'E',
        text: 'Dispersão da luz.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A dispersão refere-se ao espalhamento do pulso de luz com o tempo; por ser maior na fibra multimodo, limita seu alcance máximo a cerca de 550 m.',
  },
  {
    id: 'q4_5_3',
    topicTag: 'Cabeamento de Fibra Óptica',
    sectionId: 'mod4-sec5',
    difficulty: 'Difícil',
    statement:
      'Um projeto de rede em ambiente industrial altamente exposto a interferências eletromagnéticas optou por fibra óptica. Durante a certificação do enlace, detectou-se perda acentuada de sinal em um trecho curto.\n\nConsiderando as propriedades físicas da fibra óptica, a causa mais provável dessa atenuação é:',
    options: [
      {
        letter: 'A',
        text: 'Interferência eletromagnética (EMI) gerada pelos motores industriais.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A fibra óptica é totalmente imune à interferência eletromagnética.',
      },
      {
        letter: 'B',
        text: 'Atenuação mecânica por curvatura excessiva ou posicionamento inadequado.',
      },
      {
        letter: 'C',
        text: 'Falta de aterramento metálico na capa externa de polímero da fibra.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Exigência de aterramento de blindagem pertence ao cabo de cobre STP.',
      },
      {
        letter: 'D',
        text: 'Diafonia (crosstalk) entre os pulsos de luz de cabos vizinhos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Não existe crosstalk eletromagnético entre fibras ópticas.',
      },
      {
        letter: 'E',
        text: 'Ausência de tecnologia Auto-MDIX na interface óptica do switch.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Auto-MDIX aplica-se a portas Ethernet de cobre (par trançado).',
      },
    ],
    correctLetter: 'B',
    justification:
      'Por ser imune a EMI/RFI e ter baixíssima perda intrínseca, a principal causa de atenuação em enlaces curtos de fibra é a atenuação mecânica (curvaturas/posicionamento).',
  },
];
