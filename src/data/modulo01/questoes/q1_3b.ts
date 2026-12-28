import type { CesgranrioQuestion } from '../../../types/course';

export const questoes1_3b: CesgranrioQuestion[] = [
  {
    id: 'm1-s3-q3',
    topicTag: 'NIC, Porta Física e Interface',
    sectionId: 'mod1-sec3',
    difficulty: 'Média',
    statement:
      'Na leitura de diagramas padronizados e especificações técnicas de redes de computadores, três termos distintos costumam aparecer de forma intercambiável na documentação e em questões de prova.\n\nEsses três termos são',
    options: [
      {
        letter: 'A',
        text: 'NIC (Placa de Rede), Patch Panel e Sub-rede IP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Patch Panel e Sub-rede IP não integram a tríade de termos intercambiáveis citada na seção 1.3.',
      },
      {
        letter: 'B',
        text: 'Roteador, Switch Multilayer e Access Point.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Esses são tipos de dispositivos intermediários, não os termos de conexão física/lógica intercambiáveis.',
      },
      {
        letter: 'C',
        text: 'NIC (Placa de Rede), Porta Física e Interface.',
      },
      {
        letter: 'D',
        text: 'Topologia Física, Topologia Lógica e VLAN.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Topologia Física e Lógica são tipos de diagramas, e VLAN é segmentação lógica, não os três termos de porta/placa.',
      },
      {
        letter: 'E',
        text: 'Porta Lógica, Máscara de Sub-rede e Cabo UTP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Máscara e cabo UTP não correspondem aos três termos que aparecem de forma intercambiável na documentação.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Conforme a seção 1.3, os três termos que costumam aparecer de forma intercambiável na documentação de redes e em provas são NIC (Placa de Rede), Porta Física e Interface.',
  },
  {
    id: 'm1-s3-q4',
    topicTag: 'Topologia Física vs Lógica',
    sectionId: 'mod1-sec3',
    difficulty: 'Difícil',
    statement:
      'Um analista da Petrobras elaborou o dossiê lógico de um ambiente corporativo para apoiar a equipe de operação remota em auditorias de roteamento e firewall.\n\nNesse documento de Topologia Lógica devem constar todos os itens abaixo, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'Localização de salas, andares, racks e traçado do cabeamento físico.',
      },
      {
        letter: 'B',
        text: 'Esquema de endereçamento IP e respectivas máscaras das sub-redes.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Endereçamento IP e máscaras integram a topologia lógica; o enunciado pede a exceção.',
      },
      {
        letter: 'C',
        text: 'Identificação das interfaces de rede, como Gi0/0 e Fa0/1, nos enlaces.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A notação de interfaces (Gi0/0, Fa0/1) faz parte do mapeamento lógico da rede.',
      },
      {
        letter: 'D',
        text: 'Segmentação das VLANs e representação do fluxo lógico dos dados.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'VLANs e fluxo lógico dos dados são componentes centrais da topologia lógica.',
      },
      {
        letter: 'E',
        text: 'Informações de suporte ao troubleshooting de conectividade e roteamento.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O apoio ao troubleshooting de conectividade, roteamento e firewall é o uso prático da topologia lógica.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A localização real dos equipamentos, salas, andares, racks e cabeamento físico pertence exclusivamente à Topologia Física, sendo portanto a única exceção ao dossiê de Topologia Lógica.',
  },
];
