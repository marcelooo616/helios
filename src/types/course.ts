// Tipos principais da arquitetura de conteúdo, questões Cesgranrio e navegação

export type VarianteCallout = 'concurso' | 'conceito' | 'atencao';

export type DiagramaId =
  | 'osi-vs-tcpip'
  | 'encapsulamento-pdus'
  | 'topologia-lan-wan'
  | 'fluxo-ip-mac';

export type CorDestaqueCurso = 'violet' | 'emerald' | 'sky' | 'amber';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type Difficulty = 'Fácil' | 'Média' | 'Difícil';

export type DistractorTechnique =
  | 'Erro de etapa intermediária'
  | 'Inversão de conceitos irmãos'
  | 'Meia-verdade'
  | 'Restrição ou generalização indevida'
  | 'Extrapolação ou redução textual'
  | 'Troca de unidade ou sinal';

export interface QuestionOption {
  letter: OptionLetter;
  text: string;
  distractorTechnique?: DistractorTechnique;
  errorExplanation?: string;
}

export interface CesgranrioQuestion {
  id: string;
  topicTag: string;
  difficulty: Difficulty;
  statement: string;
  options: QuestionOption[];
  correctLetter: OptionLetter;
  justification: string;
  sectionId?: string;
}

export interface ItemLista {
  /** Rótulo em destaque antes do texto principal (opcional) */
  rotulo?: string;
  texto: string;
}

export type ContentBlock =
  | {
      tipo: 'subtitulo';
      texto: string;
      nivel?: 2 | 3;
    }
  | {
      tipo: 'paragrafo';
      texto: string;
    }
  | {
      tipo: 'lista';
      titulo?: string;
      ordenada?: boolean;
      itens: ItemLista[];
    }
  | {
      tipo: 'tabela';
      legenda?: string;
      cabecalhos: string[];
      linhas: string[][];
    }
  | {
      tipo: 'codigo';
      titulo?: string;
      linguagem?: string;
      codigo: string;
      observacao?: string;
    }
  | {
      tipo: 'callout';
      variante: VarianteCallout;
      titulo: string;
      texto: string;
      itens?: string[];
    }
  | {
      tipo: 'diagrama';
      diagramaId: DiagramaId;
      titulo: string;
      legenda: string;
    };

export interface QuizQuestion {
  id: string;
  enunciado: string;
  alternativas: string[];
  indiceCorreto: number;
  explicacao: string;
  banca?: string;
}

export interface LessonSection {
  id: string;
  numero: string;
  titulo: string;
  tempoLeituraMin: number;
  palavrasChave: string[];
  resumoCurto: string;
  blocos: ContentBlock[];
  /** Bloco de fixação com 3 a 4 questões no padrão Cesgranrio */
  practiceQuestions?: CesgranrioQuestion[];
}

export interface CourseModule {
  id: string;
  numero: number;
  titulo: string;
  descricao: string;
  secoes: LessonSection[];
  /** Simulado final obrigatório do módulo no padrão Cesgranrio (10 questões) */
  finalExam?: CesgranrioQuestion[];
  /** Campo legado mantido apenas por retrocompatibilidade */
  quiz?: QuizQuestion[];
}

export interface CourseLab {
  id: string;
  titulo: string;
  moduloNumero?: number;
  descricao: string;
  tipo: 'packet-tracer' | 'laboratorio';
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  accentColor: CorDestaqueCurso;
  coverImage?: string;
  modules: CourseModule[];
  labs?: CourseLab[];
}

export type TelaAtivaPlataforma = 'home' | 'auth' | 'hub' | 'perfil' | 'estudo' | 'cronograma' | 'raio-x';

export type ItemNavegacao =
  | {
      tipo: 'secao';
      id: string;
      moduloId: string;
      moduloNumero: number;
      moduloTitulo: string;
      rotuloCurto: string;
      secao: LessonSection;
    }
  | {
      tipo: 'simulado';
      id: string;
      moduloId: string;
      moduloNumero: number;
      moduloTitulo: string;
      rotuloCurto: string;
      modulo: CourseModule;
    };
