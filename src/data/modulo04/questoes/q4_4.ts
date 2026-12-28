import type { CesgranrioQuestion } from '../../../types/course';

export const questoes4_4: CesgranrioQuestion[] = [
  {
    id: 'q4_4_1',
    topicTag: 'Padrões UTP, Categorias e Terminações',
    sectionId: 'mod4-sec4',
    difficulty: 'Fácil',
    statement:
      'No cabeamento estruturado Ethernet com par trançado UTP, diferentes categorias atendem a requisitos específicos de banda e construção física.\n\nQual categoria suporta velocidades maiores que a Cat 5e e incorpora um **separador plástico interno** entre os pares de fios?',
    options: [
      {
        letter: 'A',
        text: 'Categoria 3 (Cat 3).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Cat 3 é usada historicamente para telefonia, com baixa largura de banda.',
      },
      {
        letter: 'B',
        text: 'Categoria 5 (Cat 5).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Cat 5 não possui separador plástico interno entre os pares.',
      },
      {
        letter: 'C',
        text: 'Categoria 5e (Cat 5e).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Cat 5e suporta até 1 Gbps, mas o separador plástico interno é marca da Cat 6.',
      },
      {
        letter: 'D',
        text: 'Categoria Coaxial RG-6.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'RG-6 refere-se a cabo coaxial, não a categorias de cabo UTP.',
      },
      {
        letter: 'E',
        text: 'Categoria 6 (Cat 6).',
      },
    ],
    correctLetter: 'E',
    justification:
      'O cabo UTP Categoria 6 (Cat 6) suporta maiores larguras de banda e utiliza um separador/isolador plástico interno entre os pares.',
  },
  {
    id: 'q4_4_2',
    topicTag: 'Padrões UTP, Categorias e Terminações',
    sectionId: 'mod4-sec4',
    difficulty: 'Média',
    statement:
      'Um técnico precisa interligar dois switches legados (sem detecção automática de pinagem) usando cabo UTP, além de conectar seu notebook à porta Console de um roteador Cisco.\n\nOs tipos de cabos adequados para essas duas conexões são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'Cabo direto (Straight-through) e cabo cruzado (Crossover).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Equipamentos iguais legados exigem crossover, e porta Console Cisco usa rollover.',
      },
      {
        letter: 'B',
        text: 'Cabo cruzado (Crossover) e cabo Rollover.',
      },
      {
        letter: 'C',
        text: 'Cabo Rollover e cabo direto (Straight-through).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte o uso do rollover e aplica cabo direto incorretamente entre switches legados.',
      },
      {
        letter: 'D',
        text: 'Cabo direto (Straight-through) em ambas as conexões.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Sem Auto-MDIX, switches iguais exigem crossover e console exige rollover.',
      },
      {
        letter: 'E',
        text: 'Cabo coaxial e cabo cruzado (Crossover).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Cabo coaxial não é usado para interligação de portas RJ-45 de switches.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Equipamentos iguais legados (switch ↔ switch) exigem cabo crossover (T568A em uma ponta e T568B na outra); a conexão à porta Console Cisco usa cabo rollover.',
  },
  {
    id: 'q4_4_3',
    topicTag: 'Padrões UTP, Categorias e Terminações',
    sectionId: 'mod4-sec4',
    difficulty: 'Média',
    statement:
      'Ao conectar dois switches corporativos modernos com um cabo UTP direto comum (T568B nas duas pontas), o enlace subiu imediatamente sem necessidade de crimpar um cabo cruzado.\n\nEsse funcionamento automático ocorre devido à tecnologia:',
    options: [
      {
        letter: 'A',
        text: 'Auto-MDIX, que detecta o tipo de cabo e inverte os pares internamente.',
      },
      {
        letter: 'B',
        text: 'Half-Duplex, que alterna a direção do tráfego na porta física.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Half-duplex trata de transmissão alternada, não de detecção de pinagem.',
      },
      {
        letter: 'C',
        text: 'Manchester, que corrige pinos invertidos pela variação de tensão.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Manchester é um método de codificação de bits, não de detecção de pinagem.',
      },
      {
        letter: 'D',
        text: 'FTTH, que converte sinais elétricos em pulsos ópticos na placa.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'FTTH refere-se à fibra óptica até a residência.',
      },
      {
        letter: 'E',
        text: 'Crosstalk, que neutraliza a inversão de pares nos conectores.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Crosstalk é um tipo de interferência indesejada entre pares.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A tecnologia Auto-MDIX presente em interfaces modernas detecta automaticamente o tipo de cabo e realiza a inversão lógica dos pares internamente.',
  },
];
