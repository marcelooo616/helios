import type { CesgranrioQuestion } from '../../../types/course';

export const questoes1_1: CesgranrioQuestion[] = [
  {
    id: 'm1-s1-q1',
    topicTag: 'Papel da Infraestrutura',
    sectionId: 'mod1-sec1',
    difficulty: 'Fácil',
    statement:
      'Em uma corporação que consolidou voz, vídeo, sistemas internos e aplicações em nuvem sobre o mesmo ambiente de rede, a infraestrutura passa a exigir atenção especial do time de TI.\n\nNesse contexto, tornam-se prioridades diretas do negócio a',
    options: [
      {
        letter: 'A',
        text: 'substituição completa de aplicações locais por sistemas isolados de arquivos.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O cenário atual integra sistemas internos e nuvem sobre a mesma rede, não os isola em troca de arquivos.',
      },
      {
        letter: 'B',
        text: 'separação física obrigatória de enlaces exclusivos para tráfego de voz e vídeo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Voz, vídeo, sistemas internos e nuvem compartilham hoje a mesma infraestrutura de rede.',
      },
      {
        letter: 'C',
        text: 'disponibilidade contínua e a segurança da rede para sustentar as operações.',
      },
      {
        letter: 'D',
        text: 'eliminação de controles de acesso para acelerar a entrega de pacotes internos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A criticidade da operação torna a segurança prioridade direta, vedando a remoção de controles.',
      },
      {
        letter: 'E',
        text: 'restrição do uso da infraestrutura corporativa apenas à transferência de arquivos.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'As redes deixaram de atuar apenas como canais de transferência de arquivos no ambiente corporativo.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Como voz, vídeo, sistemas internos e nuvem dependem da mesma infraestrutura corporativa, disponibilidade e segurança tornam-se prioridades diretas do negócio.',
  },
  {
    id: 'm1-s1-q2',
    topicTag: 'SLA e Continuidade de Serviço',
    sectionId: 'mod1-sec1',
    difficulty: 'Média',
    statement:
      'Durante um incidente em produção que interrompeu o acesso de uma unidade operacional a um sistema corporativo, espera-se que o analista de infraestrutura e sustentação atue diretamente para',
    options: [
      {
        letter: 'A',
        text: 'garantir a continuidade do serviço (SLA) e isolar rapidamente a origem da falha.',
      },
      {
        letter: 'B',
        text: 'limitar o atendimento à verificação física dos cabos na estação do usuário afetado.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Na prática, o trabalho não se resume a fazer o cabo funcionar, exigindo diagnóstico amplo e SLA.',
      },
      {
        letter: 'C',
        text: 'aguardar a normalização automática pelo provedor antes de abrir qualquer triagem.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O analista deve diagnosticar rapidamente se a falha está no usuário, na rede local, no servidor ou no provedor.',
      },
      {
        letter: 'D',
        text: 'reiniciar os servidores de aplicação sem verificar conectividade ou rede local.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'A triagem deve distinguir onde está o problema (usuário, rede local, servidor ou provedor) antes de agir.',
      },
      {
        letter: 'E',
        text: 'transferir a responsabilidade do diagnóstico integralmente ao usuário solicitante.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Cabe ao profissional de infraestrutura diagnosticar rapidamente a camada ou ponto em que ocorreu a falha.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Na prática de infraestrutura e sustentação, o foco é assegurar continuidade de serviço (SLA) e diagnosticar com agilidade se a falha está no usuário, na rede local, no servidor ou no provedor.',
  },
  {
    id: 'm1-s1-q3',
    topicTag: 'Sustentação e Diagnóstico',
    sectionId: 'mod1-sec1',
    difficulty: 'Média',
    statement:
      'Sobre o papel da infraestrutura de redes nas organizações atuais e a atuação prática das equipes de sustentação, todas as afirmativas abaixo estão corretas.\n\nÉ **INCORRETA** apenas a que afirma que a rede corporativa',
    options: [
      {
        letter: 'A',
        text: 'sustenta simultaneamente serviços de voz, vídeo, sistemas internos e nuvem.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmativa verdadeira conforme o texto; o comando pede a opção incorreta.',
      },
      {
        letter: 'B',
        text: 'exige diagnóstico preciso entre usuário, rede local, servidor e provedor.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Descreve corretamente os quatro pontos de isolamento analisados na sustentação.',
      },
      {
        letter: 'C',
        text: 'possui a disponibilidade e a segurança como prioridades diretas do negócio.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Corresponde exatamente às prioridades de negócio citadas na seção 1.1.',
      },
      {
        letter: 'D',
        text: 'demanda do analista a garantia da continuidade de serviço prevista em SLA.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Reflete corretamente o foco prático em continuidade de serviço e SLA.',
      },
      {
        letter: 'E',
        text: 'permanece limitada a simples canais de transferência eventual de arquivos.',
      },
    ],
    correctLetter: 'E',
    justification:
      'As redes deixaram de ser apenas canais de transferência de arquivos para se tornarem a base crítica da operação corporativa, logo a alternativa E é a única incorreta.',
  },
];
