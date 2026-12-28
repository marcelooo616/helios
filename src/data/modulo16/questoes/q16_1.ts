import type { CesgranrioQuestion } from '../../../types/course';

export const questoes16_1: CesgranrioQuestion[] = [
  {
    id: 'q16_1_1',
    topicTag: 'Ameaças, Vulnerabilidades e Segurança Física',
    sectionId: 'mod16-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante uma auditoria de segurança em uma filial corporativa, a equipe de infraestrutura constatou que diversos roteadores continuavam operando com contas de usuário padrão de fábrica e senhas facilmente previsíveis.\n\nNo modelo de classificação de riscos de rede, essa falha enquadra-se como vulnerabilidade:',
    options: [
      {
        letter: 'A',
        text: 'Tecnológica, pois decorre de falha estrutural do protocolo TCP/IP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Vulnerabilidades tecnológicas resultam de fraquezas intrínsecas de protocolos, sistemas operacionais ou equipamentos, não de senhas padrão.',
      },
      {
        letter: 'B',
        text: 'De configuração, pois envolve contas inseguras e parâmetros padrão.',
      },
      {
        letter: 'C',
        text: 'Ambiental, pois expõe os ativos a condições adversas na sala técnica.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Ameaças ambientais dizem respeito a calor, frio ou umidade física, sem relação com credenciais de acesso.',
      },
      {
        letter: 'D',
        text: 'De hardware, pois compromete diretamente os circuitos físicos do equipamento.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Ameaças de hardware referem-se a danos físicos ou furto dos equipamentos, e não a parâmetros lógicos padrão.',
      },
      {
        letter: 'E',
        text: 'Elétrica, pois deriva de instabilidade na alimentação dos roteadores.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Ameaças elétricas envolvem surtos, subtensão ou blecautes no fornecimento de energia, não gerenciamento de contas.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Manter contas não seguras, senhas fáceis de adivinhar e configurações padrão de fábrica caracteriza vulnerabilidade de configuração.',
  },
  {
    id: 'q16_1_2',
    topicTag: 'Ameaças, Vulnerabilidades e Segurança Física',
    sectionId: 'mod16-sec1',
    difficulty: 'Média',
    statement:
      'Ao inspecionar o data center principal de uma unidade industrial, o analista de infraestrutura registrou os seguintes riscos físicos:\n\nI — Manuseio de placas de interface sem pulseira antiestática, gerando risco de descarga eletrostática (ESD).\nII — Ausência de peças críticas de reposição e cabos patch sem identificação adequada nos racks.\nIII — Ocorrência recorrente de picos de tensão e quedas momentâneas no circuito de alimentação.\n\nOs itens I, II e III correspondem, respectivamente, às classes de ameaças físicas:',
    options: [
      {
        letter: 'A',
        text: 'Elétrica, de hardware e ambiental.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Descarga eletrostática por manuseio e falta de rotulagem são classificadas como ameaças de manutenção, e picos de tensão como ameaça elétrica.',
      },
      {
        letter: 'B',
        text: 'Ambiental, de manutenção e de hardware.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Apenas o item II está corretamente associado à manutenção; os itens I e III foram classificados incorretamente.',
      },
      {
        letter: 'C',
        text: 'De hardware, elétrica e de manutenção.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Troca a ordem e os conceitos das três classes físicas descritas no cenário de auditoria.',
      },
      {
        letter: 'D',
        text: 'De manutenção, de manutenção e elétrica.',
      },
      {
        letter: 'E',
        text: 'Elétrica, de manutenção e elétrica.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Classifica incorretamente a descarga eletrostática (ESD) durante manuseio técnico como ameaça elétrica em vez de manutenção.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No CCNA ITN, descarga eletrostática (ESD), falta de peças críticas de reposição e cabeamento incorreto ou mal identificado pertencem à classe de ameaças de manutenção, enquanto picos de tensão e quedas de energia pertencem à classe elétrica.',
  },
  {
    id: 'q16_1_3',
    topicTag: 'Ameaças, Vulnerabilidades e Segurança Física',
    sectionId: 'mod16-sec1',
    difficulty: 'Difícil',
    statement:
      'Uma empresa de energia possui firewalls redundantes e switches atualizados, mas não documentou formalmente suas regras de controle de acesso lógico, permite instalações de software fora de padrões e não possui um Plano de Recuperação de Desastres (DRP) para restaurar serviços de rede após falhas graves.\n\nConsiderando a classificação das vulnerabilidades e dos impactos após invasão, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O cenário descreve vulnerabilidades de política de segurança que ampliam o impacto de interrupção de serviço.',
      },
      {
        letter: 'B',
        text: 'A ausência de DRP configura vulnerabilidade tecnológica ligada a deficiências de firmware dos switches.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A inexistência de Plano de Recuperação de Desastres (DRP) é uma vulnerabilidade de política de segurança, não tecnológica.',
      },
      {
        letter: 'C',
        text: 'O uso de firewalls redundantes elimina integralmente os riscos derivados da falta de política escrita.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Equipamentos técnicos não compensam a ausência de governança, controles lógicos formais e plano de recuperação.',
      },
      {
        letter: 'D',
        text: 'A instalação de software fora dos padrões caracteriza ameaça física de manutenção nos servidores.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Alterações de hardware ou software fora da norma corporativa enquadram-se em vulnerabilidade de política de segurança.',
      },
      {
        letter: 'E',
        text: 'O roubo de identidade é o único tipo de ameaça possível quando não há plano de continuidade formal.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Após o acesso indevido podem ocorrer roubo de informações, perda/manipulação de dados, roubo de identidade e interrupção de serviço.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Falta de política escrita, controles lógicos não aplicados, alterações fora da política e ausência de DRP são vulnerabilidades clássicas de política de segurança, que comprometem a restauração ordenada dos serviços em caso de interrupção.',
  },
];
