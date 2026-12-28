import type { TemaGalaxy } from '../hooks/useTemaGalaxy';

export type AvatarPredefinidoId = 'monograma' | 'estrela' | 'orbita' | 'cometa' | 'prisma';

export interface PreferenciasUsuario {
  temaPadrao: TemaGalaxy;
  metaDiariaAtividades: number;
}

export interface UsuarioHelios {
  id: string;
  nome: string;
  email: string;
  cargoAlvo: string;
  avatarTipo: 'preset' | 'imagem';
  avatarValor: string;
  criadoEmIso: string;
  preferencias: PreferenciasUsuario;
}

export interface RegistroUsuarioInterno extends UsuarioHelios {
  senhaHash: string;
  salt: string;
}

export interface SessaoAtiva {
  userId: string;
  criadaEmIso: string;
  manterConectado: boolean;
}

export interface AulaFavorita {
  courseId: string;
  secaoId: string;
  moduloNumero: number;
  secaoNumero: string;
  titulo: string;
  salvoEmIso: string;
}

export interface FeedbackIAAnotacao {
  nota: number;
  resumoGeral: string;
  pontosFortes: string[];
  lacunasTecnicas: string[];
  ajustesEscrita: string[];
  dicaProva: string;
  avaliadoEmIso: string;
}

export interface AnotacaoSecao {
  courseId: string;
  secaoId: string;
  secaoNumero: string;
  secaoTitulo: string;
  texto: string;
  atualizadoEmIso: string;
  feedbackIa?: FeedbackIAAnotacao | null;
}

export interface DadosEngajamentoUsuario {
  /** Mapa YYYY-MM-DD -> quantidade de atividades concluídas no dia */
  atividadesPorDia: Record<string, number>;
  favoritos: AulaFavorita[];
  /** Mapa `${courseId}:${secaoId}` -> anotação pessoal */
  anotacoes: Record<string, AnotacaoSecao>;
}

export interface ResumoStreak {
  diasSeguidos: number;
  melhorSequencia: number;
  atividadesHoje: number;
  metaDiaria: number;
  metaAtingidaHoje: boolean;
}

export interface ResultadoOperacaoAuth<T = UsuarioHelios> {
  ok: boolean;
  dados?: T;
  erro?: string;
}

export type ModoAutenticacao = 'login' | 'cadastro' | 'recuperacao';

export interface ToastMensagem {
  id: string;
  tipo: 'sucesso' | 'erro' | 'info';
  titulo: string;
  descricao?: string;
}
