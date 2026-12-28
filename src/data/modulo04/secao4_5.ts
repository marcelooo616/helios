import type { LessonSection } from '../../types/course';
import { questoes4_5 } from './questoes/q4_5';

export const secao4_5: LessonSection = {
  id: 'mod4-sec5',
  numero: '4.5',
  titulo: 'Cabeamento de Fibra Óptica',
  tempoLeituraMin: 5,
  palavrasChave: [
    'fibra optica',
    'monomodo',
    'smf',
    'multimodo',
    'mmf',
    'laser',
    'led',
    'dispersao',
    'atenuacao mecanica',
    'ftth',
    'backbone',
  ],
  resumoCurto:
    'Propriedades da fibra óptica, comparativo entre Monomodo (SMF) e Multimodo (MMF) e principais aplicações atuais.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Utiliza fios finíssimos de vidro para guiar pulsos de luz (emitidos por laser ou LED). É totalmente imune a EMI e RFI, tem atenuação mínima (sendo a principal causa de perda a atenuação mecânica por curvatura) e suporta altíssimas velocidades e longas distâncias.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo entre fibra Monomodo (SMF) e Multimodo (MMF)',
      cabecalhos: ['Característica', 'Fibra Monomodo (SMF)', 'Fibra Multimodo (MMF)'],
      linhas: [
        ['Diâmetro do Núcleo', 'Muito fino (~9 mícrons)', 'Maior (50 a 62,5 mícrons)'],
        ['Fonte Emissora', 'Laser', 'LED'],
        [
          'Dispersão da Luz',
          'Menor dispersão',
          'Maior dispersão (espalhamento do pulso)',
        ],
        [
          'Alcance / Uso',
          'Longas distâncias (backbones WAN, provedores, cabos submarinos)',
          'Distâncias menores (até 550 m — data centers e backbones de prédio)',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Aplicações Atuais',
      texto:
        'Data centers, backbones corporativos, banda larga residencial (FTTH — Fiber to the Home), links de longa distância e cabos submarinos transoceânicos.',
    },
  ],
  practiceQuestions: questoes4_5,
};
