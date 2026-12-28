import type { LessonSection } from '../../types/course';
import { questoes1_1 } from './questoes/q1_1';

export const secao1_1: LessonSection = {
  id: 'mod1-sec1',
  numero: '1.1',
  titulo: 'O Papel da Infraestrutura de Redes Hoje',
  tempoLeituraMin: 3,
  palavrasChave: ['infraestrutura', 'sla', 'disponibilidade', 'seguranca', 'nuvem', 'operacao'],
  resumoCurto:
    'A infraestrutura de redes como base crítica de voz, vídeo, sistemas internos e aplicações em nuvem.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'As redes deixaram de ser apenas canais de transferência de arquivos para se tornarem a base crítica de qualquer operação corporativa. No cenário atual, voz, vídeo, sistemas internos e aplicações em nuvem dependem da mesma infraestrutura — o que torna a disponibilidade e a segurança da rede prioridades diretas do negócio.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'No mercado de infraestrutura e sustentação, o seu trabalho não é apenas "fazer o cabo funcionar", mas garantir continuidade de serviço (SLA) e diagnosticar rapidamente se uma falha está no usuário, na rede local, no servidor ou no provedor.',
    },
  ],
  practiceQuestions: questoes1_1,
};
