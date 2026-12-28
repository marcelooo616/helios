import type { Course, CourseModule, ItemNavegacao, TelaAtivaPlataforma } from '../types/course';
import type {
  ModoAutenticacao,
  PreferenciasUsuario,
  ResultadoOperacaoAuth,
  UsuarioHelios,
} from '../types/auth';
import type { TemaGalaxy } from '../hooks/useTemaGalaxy';
import type { ResumoProgressoModulo } from '../hooks/useProgressoCurso';
import type { ResumoDesempenhoRaioX } from '../services/resumoDesempenho';
import type {
  AtividadeCronogramaResolvida,
  ConfiguracaoRotina,
  CronogramaSalvo,
} from '../types/cronograma';
import { AreaLeituraSecao } from './AreaLeituraSecao';
import { CardSimulado } from './CardSimulado';
import { PainelRaioXResumo } from './PainelRaioXResumo';
import { TelaAutenticacao } from './TelaAutenticacao';
import { TelaCronograma } from './TelaCronograma';
import { TelaHomeGalaxy } from './TelaHomeGalaxy';
import { TelaHubCursos } from './TelaHubCursos';
import { TelaPerfilDesempenho, type AbaPerfil } from './TelaPerfilDesempenho';

interface ConteudoPrincipalEstudoProps {
  telaAtiva: TelaAtivaPlataforma;
  usuario: UsuarioHelios | null;
  temaAtual: TemaGalaxy;
  modoAuthInicial: ModoAutenticacao;
  avisoAuth: string | null;
  abaPerfilInicial: AbaPerfil;
  focoConfiguracoesIA?: number;
  cursos: Course[];
  cursoAtivo: Course;
  itemAtivo: ItemNavegacao | null;
  moduloAtivo: CourseModule | null;
  itemAtualConcluido: boolean;
  temProgressoGeral: boolean;
  resumoRaioXCurso: ResumoDesempenhoRaioX;
  cronogramaEstado: {
    cronograma: CronogramaSalvo | null;
    configuracaoInicial: ConfiguracaoRotina;
    atividadesResolvidas: AtividadeCronogramaResolvida[];
    totalAtividades: number;
    totalConcluidas: number;
    totalAtrasadas: number;
    percentualConcluido: number;
    gerarESalvarRotina: (config: ConfiguracaoRotina) => void;
    recalcularAtrasadosAgora: () => void;
  };
  obterProgressoModulo: (modulo: CourseModule) => ResumoProgressoModulo;
  aoEntrar: (params: {
    email: string;
    senha: string;
    manterConectado: boolean;
  }) => Promise<ResultadoOperacaoAuth>;
  aoCadastrar: (params: {
    nome: string;
    email: string;
    senha: string;
    cargoAlvo?: string;
    manterConectado?: boolean;
  }) => Promise<ResultadoOperacaoAuth>;
  aoSucessoAuth: (mensagem: string) => void;
  aoAtualizarPerfil: (alteracoes: {
    nome?: string;
    cargoAlvo?: string;
    avatarTipo?: 'preset' | 'imagem';
    avatarValor?: string;
    preferencias?: Partial<PreferenciasUsuario>;
  }) => Promise<ResultadoOperacaoAuth>;
  aoAlterarSenha: (senhaAtual: string, novaSenha: string) => Promise<ResultadoOperacaoAuth<null>>;
  aoAlterarTema: (tema: TemaGalaxy) => void;
  aoSair: () => void | Promise<void>;
  aoExcluirConta: () => void | Promise<void>;
  aoNotificar: (tipo: 'sucesso' | 'erro' | 'info', titulo: string, descricao?: string) => void;
  aoImportarBackupSucesso: () => void;
  aoVoltarHome: () => void;
  aoIrParaCursos: () => void;
  aoIrParaPerfil: () => void;
  aoAbrirConfiguracoesIA?: () => void;
  aoRetomarUltimoEstudo: () => void;
  aoAbrirCurso: (courseId: string, itemId?: string) => void;
  aoAbrirItemEstudo: (id: string) => void;
  aoAbrirAtividadeCronograma: (atividadeId: string) => void;
  aoAlternarConclusaoSecao: (secaoId: string) => void;
  aoConcluirQuiz: () => void;
  aoConcluirSimulado: (moduloId: string) => void;
}

/**
 * Renderiza a tela principal ativa com proteção de rotas privadas.
 */
export function ConteudoPrincipalEstudo({
  telaAtiva,
  usuario,
  temaAtual,
  modoAuthInicial,
  avisoAuth,
  abaPerfilInicial,
  focoConfiguracoesIA,
  cursos,
  cursoAtivo,
  itemAtivo,
  moduloAtivo,
  itemAtualConcluido,
  temProgressoGeral,
  resumoRaioXCurso,
  cronogramaEstado,
  obterProgressoModulo,
  aoEntrar,
  aoCadastrar,
  aoSucessoAuth,
  aoAtualizarPerfil,
  aoAlterarSenha,
  aoAlterarTema,
  aoSair,
  aoExcluirConta,
  aoNotificar,
  aoImportarBackupSucesso,
  aoVoltarHome,
  aoIrParaCursos,
  aoIrParaPerfil,
  aoAbrirConfiguracoesIA,
  aoRetomarUltimoEstudo,
  aoAbrirCurso,
  aoAbrirItemEstudo,
  aoAbrirAtividadeCronograma,
  aoAlternarConclusaoSecao,
  aoConcluirQuiz,
  aoConcluirSimulado,
}: ConteudoPrincipalEstudoProps) {
  if (telaAtiva === 'home') {
    return (
      <TelaHomeGalaxy
        temProgresso={Boolean(usuario) && temProgressoGeral}
        aoIrParaCursos={aoIrParaCursos}
        aoRetomarUltimoEstudo={aoRetomarUltimoEstudo}
        aoIrParaPerfil={aoIrParaPerfil}
      />
    );
  }

  // Proteção de telas privadas: exige usuário autenticado
  if (telaAtiva === 'auth' || !usuario) {
    return (
      <TelaAutenticacao
        modoInicial={modoAuthInicial}
        avisoRedirecionamento={avisoAuth}
        aoEntrar={aoEntrar}
        aoCadastrar={aoCadastrar}
        aoVoltarHome={aoVoltarHome}
        aoSucessoAuth={aoSucessoAuth}
      />
    );
  }

  if (telaAtiva === 'hub') {
    return (
      <div className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8 sm:py-12">
        <TelaHubCursos cursos={cursos} aoAbrirCurso={aoAbrirCurso} />
      </div>
    );
  }

  if (telaAtiva === 'perfil') {
    return (
      <div className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8 sm:py-12">
        <TelaPerfilDesempenho
          usuario={usuario}
          cursos={cursos}
          temaAtual={temaAtual}
          abaInicial={abaPerfilInicial}
          focoConfiguracoesIA={focoConfiguracoesIA}
          aoAbrirCurso={aoAbrirCurso}
          aoAtualizarPerfil={aoAtualizarPerfil}
          aoAlterarSenha={aoAlterarSenha}
          aoAlterarTema={aoAlterarTema}
          aoSair={aoSair}
          aoExcluirConta={aoExcluirConta}
          aoNotificar={aoNotificar}
          aoImportarBackupSucesso={aoImportarBackupSucesso}
        />
      </div>
    );
  }

  if (telaAtiva === 'cronograma') {
    return (
      <div className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8 sm:py-12">
        <TelaCronograma
          cursos={cursos}
          cronograma={cronogramaEstado.cronograma}
          configuracaoInicial={cronogramaEstado.configuracaoInicial}
          atividadesResolvidas={cronogramaEstado.atividadesResolvidas}
          totalAtividades={cronogramaEstado.totalAtividades}
          totalConcluidas={cronogramaEstado.totalConcluidas}
          totalAtrasadas={cronogramaEstado.totalAtrasadas}
          percentualConcluido={cronogramaEstado.percentualConcluido}
          aoGerarRotina={cronogramaEstado.gerarESalvarRotina}
          aoRecalcularAtrasados={cronogramaEstado.recalcularAtrasadosAgora}
          aoSelecionarAtividade={aoAbrirAtividadeCronograma}
        />
      </div>
    );
  }

  if (telaAtiva === 'raio-x') {
    return (
      <div className="mx-auto max-w-[1160px]">
        <PainelRaioXResumo
          titulo={cursoAtivo.title}
          subtitulo="Diagnóstico filtrado exclusivamente pelas tentativas registradas neste curso."
          resumo={resumoRaioXCurso}
          aoRevisarTopico={(cid, secId) => aoAbrirCurso(cid, secId)}
        />
      </div>
    );
  }

  return (
    <div className="galaxy-reading-sheet mx-auto max-w-[780px] px-5 py-7 sm:px-10 sm:py-10">
      {itemAtivo?.tipo === 'secao' && (
        <AreaLeituraSecao
          courseId={cursoAtivo.id}
          moduloId={itemAtivo.moduloId}
          moduloNumero={itemAtivo.moduloNumero}
          moduloTitulo={itemAtivo.moduloTitulo}
          secao={itemAtivo.secao}
          moduloAtivo={moduloAtivo}
          concluida={itemAtualConcluido}
          aoConcluirQuiz={aoConcluirQuiz}
          aoAlternarConclusao={() => aoAlternarConclusaoSecao(itemAtivo.secao.id)}
          aoRevisarSecao={aoAbrirItemEstudo}
          aoNotificar={aoNotificar}
          aoAbrirConfiguracoesIA={aoAbrirConfiguracoesIA}
        />
      )}

      {itemAtivo?.tipo === 'simulado' && (
        <CardSimulado
          courseId={cursoAtivo.id}
          modulo={itemAtivo.modulo}
          progressoModulo={obterProgressoModulo(itemAtivo.modulo)}
          aoConcluirSimulado={aoConcluirSimulado}
          aoSelecionarSecao={aoAbrirItemEstudo}
        />
      )}
    </div>
  );
}
