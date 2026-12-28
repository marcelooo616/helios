import { useCallback, useMemo, useState } from 'react';
import { COURSES, CURSO_PADRAO_ID, obterCursoPorId } from '../data/courses';
import { useAutenticacao } from '../hooks/useAutenticacao';
import { useCronograma } from '../hooks/useCronograma';
import { useNavegacaoCurso } from '../hooks/useNavegacaoCurso';
import { useProgressoCurso } from '../hooks/useProgressoCurso';
import { useProgressoLeitura } from '../hooks/useProgressoLeitura';
import { useTemaGalaxy, type TemaGalaxy } from '../hooks/useTemaGalaxy';
import { useToastGalaxy } from '../hooks/useToastGalaxy';
import {
  carregarEstadoPlataforma,
  carregarProgressoCurso,
  registrarAcessoCurso,
} from '../services/armazenamentoProgresso';
import { registrarAtividadeDoDia } from '../services/engajamentoUsuario';
import { calcularCursosComProgresso } from '../services/progressoHub';
import { calcularResumoDesempenho } from '../services/resumoDesempenho';
import type {
  ModoAutenticacao,
  PreferenciasUsuario,
  ResultadoOperacaoAuth,
  UsuarioHelios,
} from '../types/auth';
import type { TelaAtivaPlataforma } from '../types/course';
import { BarraLateral } from '../components/BarraLateral';
import { BarraSuperiorGalaxy } from '../components/BarraSuperiorGalaxy';
import { CabecalhoLeitura } from '../components/CabecalhoLeitura';
import { CeuEstreladoGalaxy } from '../components/CeuEstreladoGalaxy';
import { ConteudoPrincipalEstudo } from '../components/ConteudoPrincipalEstudo';
import { CursorGalaxy } from '../components/CursorGalaxy';
import { NavegacaoRodape } from '../components/NavegacaoRodape';
import type { AbaPerfil } from '../components/TelaPerfilDesempenho';
import { ToastsGalaxy } from '../components/ToastsGalaxy';

interface NucleoPlataformaProps {
  usuario: UsuarioHelios | null;
  tema: TemaGalaxy;
  telaAtiva: TelaAtivaPlataforma;
  modoAuthInicial: ModoAutenticacao;
  avisoAuth: string | null;
  abaPerfilInicial: AbaPerfil;
  focoConfiguracoesIA: number;
  aoAlterarTema: (tema: TemaGalaxy) => void;
  aoAbrirConfiguracoesIA: () => void;
  aoNavegarComProtecao: (
    destino: TelaAtivaPlataforma,
    opcoes?: { abaPerfil?: AbaPerfil; aviso?: string }
  ) => void;
  aoAbrirLogin: (modo?: ModoAutenticacao) => void;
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
  aoSair: () => void | Promise<void>;
  aoExcluirConta: () => void | Promise<void>;
  aoNotificar: (tipo: 'sucesso' | 'erro' | 'info', titulo: string, descricao?: string) => void;
  aoImportarBackupSucesso: () => void;
}

/**
 * Núcleo remontado automaticamente por chave `usuario.id` para garantir isolamento
 * completo de estado (progresso, cronograma e quizzes) entre contas diferentes.
 */
function NucleoPlataforma({
  usuario,
  tema,
  telaAtiva,
  modoAuthInicial,
  avisoAuth,
  abaPerfilInicial,
  focoConfiguracoesIA,
  aoAlterarTema,
  aoAbrirConfiguracoesIA,
  aoNavegarComProtecao,
  aoAbrirLogin,
  aoEntrar,
  aoCadastrar,
  aoSucessoAuth,
  aoAtualizarPerfil,
  aoAlterarSenha,
  aoSair,
  aoExcluirConta,
  aoNotificar,
  aoImportarBackupSucesso,
}: NucleoPlataformaProps) {
  const [sidebarDesktopAberta, setSidebarDesktopAberta] = useState(true);
  const [sidebarMobileAberta, setSidebarMobileAberta] = useState(false);
  const [cursoAtivoId, setCursoAtivoId] = useState<string>(
    () => carregarEstadoPlataforma().ultimoCursoId ?? CURSO_PADRAO_ID
  );
  const [revisaoRaioXTick, setRevisaoRaioXTick] = useState(0);

  const cursoAtivo = useMemo(() => obterCursoPorId(cursoAtivoId), [cursoAtivoId]);
  const modulosAtivos = cursoAtivo.modules;

  const {
    totalSecoes,
    totalConcluidas,
    percentualGeral,
    estaConcluida,
    simuladoEstaConcluido,
    alternarConclusaoSecao,
    marcarSimuladoConcluido,
    obterProgressoModulo,
  } = useProgressoCurso(cursoAtivo.id, modulosAtivos);

  const {
    termoBusca,
    setTermoBusca,
    modulosFiltrados,
    itemAtivo,
    itemAnterior,
    itemProximo,
    selecionarItem,
    irParaAnterior,
    irParaProximo,
  } = useNavegacaoCurso(cursoAtivo.id, modulosAtivos);

  const estaConcluidaNoCurso = useCallback(
    (courseId: string, secaoId: string) =>
      courseId === cursoAtivo.id
        ? estaConcluida(secaoId)
        : carregarProgressoCurso(courseId).secoesConcluidas.includes(secaoId),
    [cursoAtivo.id, estaConcluida]
  );

  const simuladoConcluidoNoCurso = useCallback(
    (courseId: string, moduloId: string) =>
      courseId === cursoAtivo.id
        ? simuladoEstaConcluido(moduloId)
        : carregarProgressoCurso(courseId).simuladosConcluidos.includes(moduloId),
    [cursoAtivo.id, simuladoEstaConcluido]
  );

  const cronogramaEstado = useCronograma({
    cursos: COURSES,
    estaConcluidaNoCurso,
    simuladoConcluidoNoCurso,
  });

  const {
    containerRef: areaLeituraRef,
    progressoLeitura,
    aoRolar: atualizarProgressoLeitura,
  } = useProgressoLeitura(`${cursoAtivo.id}:${telaAtiva}:${itemAtivo?.id ?? ''}`);

  const moduloAtivo = useMemo(
    () => modulosAtivos.find((modulo) => modulo.id === itemAtivo?.moduloId) ?? null,
    [modulosAtivos, itemAtivo?.moduloId]
  );

  const resumoRaioXCurso = useMemo(
    () => calcularResumoDesempenho(cursoAtivo.id),
    [cursoAtivo.id, revisaoRaioXTick, telaAtiva]
  );

  const { dadosContinue } = useMemo(
    () => calcularCursosComProgresso(COURSES),
    [totalConcluidas, revisaoRaioXTick, telaAtiva]
  );

  const abrirCurso = useCallback(
    (courseId: string, itemId?: string) => {
      setCursoAtivoId(courseId);
      registrarAcessoCurso(courseId, itemId);
      if (itemId) selecionarItem(itemId);
      aoNavegarComProtecao('estudo');
    },
    [selecionarItem, aoNavegarComProtecao]
  );

  const abrirItemEstudo = useCallback(
    (id: string) => {
      selecionarItem(id);
      aoNavegarComProtecao('estudo');
    },
    [selecionarItem, aoNavegarComProtecao]
  );

  const abrirAtividadeCronograma = useCallback(
    (atividadeId: string) => {
      const encontrada = cronogramaEstado.atividadesResolvidas.find((a) => a.id === atividadeId);
      abrirCurso(encontrada?.courseId ?? CURSO_PADRAO_ID, atividadeId);
    },
    [cronogramaEstado.atividadesResolvidas, abrirCurso]
  );

  const retomarUltimoEstudo = useCallback(() => {
    abrirCurso(dadosContinue.curso.id, dadosContinue.itemId);
  }, [abrirCurso, dadosContinue]);

  const lidarAlternarConclusao = useCallback(
    (secaoId: string) => {
      const jaConcluida = estaConcluida(secaoId);
      alternarConclusaoSecao(secaoId);
      if (!jaConcluida && usuario) {
        registrarAtividadeDoDia();
        aoNotificar('sucesso', 'Seção concluída', 'Sua constância de hoje foi atualizada.');
      }
    },
    [estaConcluida, alternarConclusaoSecao, usuario, aoNotificar]
  );

  const itemAtualConcluido =
    itemAtivo?.tipo === 'secao'
      ? estaConcluida(itemAtivo.secao.id)
      : itemAtivo?.tipo === 'simulado'
        ? simuladoEstaConcluido(itemAtivo.modulo.id)
        : false;

  const modoImersivoSemSidebar =
    telaAtiva === 'home' ||
    telaAtiva === 'auth' ||
    telaAtiva === 'hub' ||
    telaAtiva === 'perfil' ||
    telaAtiva === 'cronograma' ||
    !usuario;

  return (
    <>
      {!modoImersivoSemSidebar && (
        <div className="relative z-20 flex h-full shrink-0">
          <BarraLateral
            abertaDesktop={sidebarDesktopAberta}
            abertaMobile={sidebarMobileAberta}
            aoFecharDesktop={() => setSidebarDesktopAberta(false)}
            aoFecharMobile={() => setSidebarMobileAberta(false)}
            cursoAtivo={cursoAtivo}
            totalConcluidas={totalConcluidas}
            totalSecoes={totalSecoes}
            percentualGeral={percentualGeral}
            termoBusca={termoBusca}
            aoAlterarBusca={setTermoBusca}
            modulosFiltrados={modulosFiltrados}
            itemAtivoId={itemAtivo?.id ?? ''}
            telaAtiva={telaAtiva}
            totalAtrasadasCronograma={cronogramaEstado.totalAtrasadas}
            estaConcluida={estaConcluida}
            obterProgressoModulo={obterProgressoModulo}
            aoAbrirHub={() => aoNavegarComProtecao('hub')}
            aoAbrirCronograma={() => aoNavegarComProtecao('cronograma')}
            aoAbrirRaioXCurso={() => aoNavegarComProtecao('perfil')}
            aoSelecionarItem={abrirItemEstudo}
          />
        </div>
      )}

      <div
        ref={areaLeituraRef}
        onScroll={atualizarProgressoLeitura}
        className="scroll-area-principal relative z-10 flex min-w-0 flex-1 flex-col overflow-y-auto"
      >
        {modoImersivoSemSidebar ? (
          <BarraSuperiorGalaxy
            telaAtiva={telaAtiva}
            tema={tema}
            usuario={usuario}
            totalAtrasadasCronograma={cronogramaEstado.totalAtrasadas}
            aoAlterarTema={aoAlterarTema}
            aoIrParaHome={() => aoNavegarComProtecao('home')}
            aoIrParaCursos={() =>
              aoNavegarComProtecao('hub', {
                aviso: 'Entre ou crie sua conta para acessar seus cursos e salvar seu progresso.',
              })
            }
            aoIrParaCronograma={() =>
              aoNavegarComProtecao('cronograma', {
                aviso: 'Entre na sua conta para sincronizar e acompanhar seu cronograma.',
              })
            }
            aoIrParaPerfil={() =>
              aoNavegarComProtecao('perfil', {
                abaPerfil: 'visao-geral',
                aviso: 'Entre na sua conta para visualizar seu perfil e Raio-X de desempenho.',
              })
            }
            aoIrParaConfiguracoes={() =>
              aoNavegarComProtecao('perfil', { abaPerfil: 'configuracoes' })
            }
            aoIrParaLogin={() => aoAbrirLogin('login')}
            aoSair={aoSair}
          />
        ) : (
          <CabecalhoLeitura
            telaAtiva={telaAtiva}
            cursoTitulo={cursoAtivo.title}
            itemAtivo={itemAtivo}
            itemConcluido={itemAtualConcluido}
            progressoLeitura={progressoLeitura}
            sidebarDesktopAberta={sidebarDesktopAberta}
            aoAbrirSidebarDesktop={() => setSidebarDesktopAberta(true)}
            aoAbrirSidebarMobile={() => setSidebarMobileAberta(true)}
          />
        )}

        <main
          id="conteudo-principal"
          tabIndex={-1}
          className={
            modoImersivoSemSidebar ? 'flex-1' : 'flex-1 px-4 py-8 sm:px-8 sm:py-10'
          }
        >
          <ConteudoPrincipalEstudo
            telaAtiva={telaAtiva}
            usuario={usuario}
            temaAtual={tema}
            modoAuthInicial={modoAuthInicial}
            avisoAuth={avisoAuth}
            abaPerfilInicial={abaPerfilInicial}
            focoConfiguracoesIA={focoConfiguracoesIA}
            cursos={COURSES}
            cursoAtivo={cursoAtivo}
            itemAtivo={itemAtivo}
            moduloAtivo={moduloAtivo}
            itemAtualConcluido={itemAtualConcluido}
            temProgressoGeral={dadosContinue.iniciado}
            resumoRaioXCurso={resumoRaioXCurso}
            cronogramaEstado={cronogramaEstado}
            obterProgressoModulo={obterProgressoModulo}
            aoEntrar={aoEntrar}
            aoCadastrar={aoCadastrar}
            aoSucessoAuth={aoSucessoAuth}
            aoAtualizarPerfil={aoAtualizarPerfil}
            aoAlterarSenha={aoAlterarSenha}
            aoAlterarTema={aoAlterarTema}
            aoSair={aoSair}
            aoExcluirConta={aoExcluirConta}
            aoNotificar={aoNotificar}
            aoImportarBackupSucesso={aoImportarBackupSucesso}
            aoVoltarHome={() => aoNavegarComProtecao('home')}
            aoIrParaCursos={() =>
              aoNavegarComProtecao('hub', {
                aviso: 'Entre ou crie sua conta para acessar seus cursos e salvar seu progresso.',
              })
            }
            aoIrParaPerfil={() =>
              aoNavegarComProtecao('perfil', {
                abaPerfil: 'visao-geral',
                aviso: 'Entre na sua conta para visualizar seu perfil e Raio-X de desempenho.',
              })
            }
            aoAbrirConfiguracoesIA={aoAbrirConfiguracoesIA}
            aoRetomarUltimoEstudo={retomarUltimoEstudo}
            aoAbrirCurso={abrirCurso}
            aoAbrirItemEstudo={abrirItemEstudo}
            aoAbrirAtividadeCronograma={abrirAtividadeCronograma}
            aoAlternarConclusaoSecao={lidarAlternarConclusao}
            aoConcluirQuiz={() => {
              if (usuario) registrarAtividadeDoDia();
              setRevisaoRaioXTick((v) => v + 1);
            }}
            aoConcluirSimulado={(modId) => {
              marcarSimuladoConcluido(modId);
              if (usuario) registrarAtividadeDoDia();
              setRevisaoRaioXTick((v) => v + 1);
            }}
          />
        </main>

        {telaAtiva === 'estudo' && usuario && (
          <NavegacaoRodape
            itemAnterior={itemAnterior}
            itemProximo={itemProximo}
            aoIrAnterior={irParaAnterior}
            aoIrProximo={irParaProximo}
          />
        )}
      </div>
    </>
  );
}

/**
 * Orquestrador raiz da plataforma Helios com autenticação, proteção de rotas e Toasts Galaxy.
 */
export function PaginaEstudo() {
  const { tema, alterarTema } = useTemaGalaxy();
  const { toasts, dispararToast, removerToast } = useToastGalaxy();
  const {
    usuario,
    carregandoAuth,
    entrar,
    cadastrar,
    sair,
    atualizarPerfil,
    alterarSenha,
    excluirConta,
  } = useAutenticacao();

  const [telaAtiva, setTelaAtiva] = useState<TelaAtivaPlataforma>('home');
  const [destinoPendente, setDestinoPendente] = useState<TelaAtivaPlataforma | null>(null);
  const [modoAuthInicial, setModoAuthInicial] = useState<ModoAutenticacao>('login');
  const [avisoAuth, setAvisoAuth] = useState<string | null>(null);
  const [abaPerfilInicial, setAbaPerfilInicial] = useState<AbaPerfil>('visao-geral');
  const [focoConfiguracoesIA, setFocoConfiguracoesIA] = useState(0);
  const [versaoContaTick, setVersaoContaTick] = useState(0);

  const navegarComProtecao = useCallback(
    (destino: TelaAtivaPlataforma, opcoes?: { abaPerfil?: AbaPerfil; aviso?: string }) => {
      if (opcoes?.abaPerfil) setAbaPerfilInicial(opcoes.abaPerfil);

      if (destino === 'home' || destino === 'auth') {
        setAvisoAuth(null);
        setTelaAtiva(destino);
        return;
      }

      if (!usuario) {
        setDestinoPendente(destino);
        setModoAuthInicial('login');
        setAvisoAuth(
          opcoes?.aviso ?? 'Faça login ou crie sua conta para continuar na plataforma.'
        );
        setTelaAtiva('auth');
        return;
      }

      setAvisoAuth(null);
      setTelaAtiva(destino);
    },
    [usuario]
  );

  const abrirConfiguracoesIA = useCallback(() => {
    setFocoConfiguracoesIA((v) => v + 1);
    navegarComProtecao('perfil', { abaPerfil: 'configuracoes' });
  }, [navegarComProtecao]);

  const abrirLogin = useCallback((modo: ModoAutenticacao = 'login') => {
    setModoAuthInicial(modo);
    setAvisoAuth(null);
    setTelaAtiva('auth');
  }, []);

  const aoSucessoAuth = useCallback(
    (mensagem: string) => {
      dispararToast('sucesso', mensagem);
      setAvisoAuth(null);
      if (destinoPendente) {
        setTelaAtiva(destinoPendente);
        setDestinoPendente(null);
      } else {
        setTelaAtiva('hub');
      }
    },
    [destinoPendente, dispararToast]
  );

  const aoSair = useCallback(async () => {
    await sair();
    setDestinoPendente(null);
    setTelaAtiva('home');
    dispararToast('info', 'Sessão encerrada', 'Você saiu da sua conta com segurança.');
  }, [sair, dispararToast]);

  const aoExcluirConta = useCallback(async () => {
    await excluirConta();
    setDestinoPendente(null);
    setTelaAtiva('home');
    dispararToast('info', 'Dados excluídos', 'Seus dados foram removidos do banco e a sessão foi encerrada.');
  }, [excluirConta, dispararToast]);

  return (
    <div className="relative flex h-[100dvh] w-full overflow-hidden bg-[var(--bg)] text-[var(--ink)]">
      <CeuEstreladoGalaxy modoHome={telaAtiva === 'home'} />
      <CursorGalaxy />

      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[2px] focus:border focus:border-[var(--accent)] focus:bg-[var(--bg-2)] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--ink)]"
      >
        Pular para o conteúdo principal
      </a>

      {carregandoAuth && telaAtiva !== 'home' ? (
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
          <span className="galaxy-pulse" aria-hidden="true" />
          <p className="galaxy-mono text-[var(--ink-2)]">Sincronizando sessão com a nuvem...</p>
        </div>
      ) : (
        <NucleoPlataforma
          key={`${usuario?.id ?? 'anon'}-${versaoContaTick}`}
          usuario={usuario}
          tema={tema}
          telaAtiva={telaAtiva}
          modoAuthInicial={modoAuthInicial}
          avisoAuth={avisoAuth}
          abaPerfilInicial={abaPerfilInicial}
          focoConfiguracoesIA={focoConfiguracoesIA}
          aoAlterarTema={alterarTema}
          aoAbrirConfiguracoesIA={abrirConfiguracoesIA}
          aoNavegarComProtecao={navegarComProtecao}
          aoAbrirLogin={abrirLogin}
          aoEntrar={entrar}
          aoCadastrar={cadastrar}
          aoSucessoAuth={aoSucessoAuth}
          aoAtualizarPerfil={atualizarPerfil}
          aoAlterarSenha={alterarSenha}
          aoSair={aoSair}
          aoExcluirConta={aoExcluirConta}
          aoNotificar={dispararToast}
          aoImportarBackupSucesso={() => setVersaoContaTick((v) => v + 1)}
        />
      )}

      <ToastsGalaxy toasts={toasts} aoRemover={removerToast} />
    </div>
  );
}
