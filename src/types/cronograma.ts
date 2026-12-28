// Tipos do módulo de Planejamento e Cronograma de Estudos

export type DiaSemanaIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type TipoAtividadeCronograma = 'secao' | 'simulado';

export type StatusAtividadeCronograma = 'pendente' | 'concluido' | 'atrasado';

export interface ConfiguracaoRotina {
  /** Data inicial no formato YYYY-MM-DD */
  dataInicio: string;
  /** Horário padrão de início no formato HH:MM */
  horarioInicio: string;
  /** Índices dos dias ativos da semana (0=DOM ... 6=SÁB) */
  diasAtivos: DiaSemanaIndex[];
  /** Define se todos os dias usam a mesma carga ou valores por dia */
  modoHoras: 'unico' | 'por_dia';
  horasUnicasPorDia: number;
  horasPorDiaSemana: Record<DiaSemanaIndex, number>;
  /** Duração estimada (minutos) para leitura + fixação de uma seção */
  minutosPorSecao: number;
  /** Duração estimada (minutos) para um simulado final de módulo */
  minutosPorSimulado: number;
  /** IDs dos cursos incluídos na geração (multi-cursos) */
  cursosIncluidos?: string[];
  /** IDs dos módulos incluídos na geração */
  modulosIncluidos: string[];
}

export interface AtividadeCronograma {
  /** ID de navegação correspondente (ex.: mod1-sec1 ou modulo-01-simulado) */
  id: string;
  courseId?: string;
  courseTitle?: string;
  tipo: TipoAtividadeCronograma;
  moduloId: string;
  moduloNumero: number;
  moduloTitulo: string;
  secaoId?: string;
  titulo: string;
  tituloCurto: string;
  /** Data agendada no formato YYYY-MM-DD */
  data: string;
  horaInicio: string;
  horaFim: string;
  duracaoMin: number;
}

export interface AtividadeCronogramaResolvida extends AtividadeCronograma {
  status: StatusAtividadeCronograma;
}

export interface CronogramaSalvo {
  configuracao: ConfiguracaoRotina;
  atividades: AtividadeCronograma[];
  dataFinalizacaoPrevista: string | null;
  criadoEmIso: string;
  atualizadoEmIso: string;
}
