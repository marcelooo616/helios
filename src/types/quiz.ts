import type {
  CesgranrioQuestion,
  Difficulty,
  DistractorTechnique,
  OptionLetter,
} from './course';

export type ModoQuiz = 'fixacao' | 'simulado';

export interface TentativaQuiz {
  id: string;
  courseId?: string;
  quizId: string;
  tipo: ModoQuiz;
  moduloId: string;
  secaoId?: string;
  dataIso: string;
  respostas: Record<string, OptionLetter>;
  totalQuestoes: number;
  acertos: number;
  percentual: number;
  errosPorTopico: Record<string, number>;
  errosPorTecnica: Partial<Record<DistractorTechnique, number>>;
}

export interface DesempenhoDificuldade {
  dificuldade: Difficulty;
  acertos: number;
  total: number;
  percentual: number;
}

export interface DiagnosticoTopico {
  topicTag: string;
  erros: number;
  secaoId?: string;
  secaoRotulo?: string;
}

export interface DiagnosticoTecnica {
  tecnica: DistractorTechnique;
  quantidade: number;
}

export interface DetalheQuestaoCorrigida {
  questao: CesgranrioQuestion;
  letraMarcada: OptionLetter;
  acertou: boolean;
  tecnicaErro?: DistractorTechnique;
}

export interface RelatorioRaioX {
  totalQuestoes: number;
  acertos: number;
  erros: number;
  percentual: number;
  atingiuMetaPetrobras: boolean;
  desempenhoDificuldade: DesempenhoDificuldade[];
  diagnosticoTopicos: DiagnosticoTopico[];
  diagnosticoTecnicas: DiagnosticoTecnica[];
  detalhes: DetalheQuestaoCorrigida[];
}
