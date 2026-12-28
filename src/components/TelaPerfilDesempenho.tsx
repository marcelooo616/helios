import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Flame,
  LogOut,
  NotebookPen,
  Settings,
  Target,
  Trash2,
} from 'lucide-react';
import type { Course } from '../types/course';
import type { PreferenciasUsuario, ResultadoOperacaoAuth, UsuarioHelios } from '../types/auth';
import type { TemaGalaxy } from '../hooks/useTemaGalaxy';
import {
  alternarAulaFavorita,
  calcularResumoStreak,
  carregarEngajamentoUsuario,
  listarAnotacoesUsuario,
} from '../services/engajamentoUsuario';
import { calcularCursosComProgresso } from '../services/progressoHub';
import { calcularResumoDesempenho } from '../services/resumoDesempenho';
import { AvatarUsuario } from './AvatarUsuario';
import { PainelRaioXResumo } from './PainelRaioXResumo';
import { SecaoConfiguracoesConta } from './SecaoConfiguracoesConta';

export type AbaPerfil = 'visao-geral' | 'favoritos' | 'anotacoes' | 'configuracoes';

interface TelaPerfilDesempenhoProps {
  usuario: UsuarioHelios;
  cursos: Course[];
  temaAtual: TemaGalaxy;
  abaInicial?: AbaPerfil;
  focoConfiguracoesIA?: number;
  aoAbrirCurso: (courseId: string, itemId?: string) => void;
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
}

/**
 * Área de Perfil completa da Helios: identidade, Streak & Meta Diária,
 * desempenho/Raio-X, aulas salvas, anotações pessoais e configurações da conta.
 */
export function TelaPerfilDesempenho({
  usuario,
  cursos,
  temaAtual,
  abaInicial = 'visao-geral',
  focoConfiguracoesIA = 0,
  aoAbrirCurso,
  aoAtualizarPerfil,
  aoAlterarSenha,
  aoAlterarTema,
  aoSair,
  aoExcluirConta,
  aoNotificar,
  aoImportarBackupSucesso,
}: TelaPerfilDesempenhoProps) {
  const [abaAtiva, setAbaAtiva] = useState<AbaPerfil>(abaInicial);
  const [tickLocal, setTickLocal] = useState(0);

  useEffect(() => {
    setAbaAtiva(abaInicial);
  }, [abaInicial]);

  useEffect(() => {
    if (!focoConfiguracoesIA) return;
    setAbaAtiva('configuracoes');
    const timer = window.setTimeout(() => {
      document.getElementById('config-chave-ia')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [focoConfiguracoesIA]);

  const resumoRaioXGlobal = useMemo(() => calcularResumoDesempenho(), [usuario.id, tickLocal]);
  const { dadosPorCurso } = useMemo(
    () => calcularCursosComProgresso(cursos),
    [cursos, usuario.id, tickLocal]
  );
  const streak = useMemo(
    () => calcularResumoStreak(usuario.preferencias.metaDiariaAtividades),
    [usuario.id, usuario.preferencias.metaDiariaAtividades, tickLocal]
  );
  const favoritos = useMemo(
    () => carregarEngajamentoUsuario().favoritos,
    [usuario.id, tickLocal]
  );
  const anotacoes = useMemo(() => listarAnotacoesUsuario(), [usuario.id, tickLocal]);

  const totais = useMemo(() => {
    let questoes = 0;
    let etapasConcluidas = 0;
    let totalEtapas = 0;
    for (const item of dadosPorCurso) {
      questoes += item.estatisticas.totalQuestoes;
      etapasConcluidas += item.concluidas;
      totalEtapas += item.estatisticas.totalEtapas;
    }
    const percentualGeral =
      totalEtapas > 0 ? Math.round((etapasConcluidas / totalEtapas) * 100) : 0;
    return { questoes, etapasConcluidas, totalEtapas, percentualGeral };
  }, [dadosPorCurso]);

  const dataIngresso = new Date(usuario.criadoEmIso).toLocaleDateString('pt-BR', {
    month: 'short',
    year: 'numeric',
  });

  const percentualMetaHoje = Math.min(
    100,
    Math.round((streak.atividadesHoje / streak.metaDiaria) * 100)
  );

  return (
    <div className="galaxy-fade-up space-y-10">
      {/* Cartão de Identidade do Estudante + Streak */}
      <header className="space-y-6">
        <div className="galaxy-plate">
          <span className="rn">I</span>
          <span className="rule" />
          <span className="galaxy-mono text-[var(--ink-3)]">Conta & Telemetria</span>
        </div>

        <div className="galaxy-card grid grid-cols-1 divide-y divide-[var(--line)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center lg:col-span-8">
            <div className="flex items-center gap-4">
              <AvatarUsuario usuario={usuario} tamanho="lg" />
              <div className="min-w-0">
                <p className="galaxy-mono text-[10px] text-[var(--accent)]">
                  Membro desde {dataIngresso}
                </p>
                <h1 className="galaxy-display mt-0.5 truncate text-3xl font-light text-[var(--ink)] sm:text-4xl">
                  {usuario.nome}
                </h1>
                <p className="mt-1 truncate text-xs text-[var(--ink-2)]">{usuario.cargoAlvo}</p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-[var(--ink-3)]">
                  {usuario.email}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setAbaAtiva('configuracoes')}
                className="galaxy-btn-ghost px-4 py-2 text-xs"
              >
                <Settings className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Editar</span>
              </button>
              <button
                type="button"
                onClick={aoSair}
                className="galaxy-btn-ghost border-[var(--destructive)]/35 px-4 py-2 text-xs text-[var(--destructive)]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sair</span>
              </button>
            </div>
          </div>

          {/* Bloco de Constância (Streak) e Meta Diária */}
          <div className="flex flex-col justify-between p-6 lg:col-span-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="galaxy-mono flex items-center gap-1.5 text-[var(--ink-3)]">
                  <Flame className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Constância</span>
                </p>
                <p className="galaxy-display tabular-nums mt-1 text-3xl font-light leading-none text-[var(--ink)]">
                  {streak.diasSeguidos}{' '}
                  <span className="galaxy-mono text-[10px] text-[var(--ink-3)]">
                    {streak.diasSeguidos === 1 ? 'dia seguido' : 'dias seguidos'}
                  </span>
                </p>
              </div>
              <span className="galaxy-mono text-[9px] text-[var(--ink-3)]">
                Recorde: {streak.melhorSequencia}d
              </span>
            </div>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[var(--ink-2)]">
                  <Target className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                  Meta de hoje
                </span>
                <span
                  className={`tabular-nums font-mono ${
                    streak.metaAtingidaHoje ? 'text-[var(--success)]' : 'text-[var(--accent)]'
                  }`}
                >
                  {streak.atividadesHoje}/{streak.metaDiaria}
                </span>
              </div>
              <div className="h-[3px] w-full overflow-hidden bg-[var(--line)]">
                <div
                  className={`h-full transition-[width] duration-500 ${
                    streak.metaAtingidaHoje ? 'bg-[var(--success)]' : 'bg-[var(--accent)]'
                  }`}
                  style={{ width: `${percentualMetaHoje}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Navegação por Abas Internas do Perfil */}
        <div
          role="tablist"
          aria-label="Seções do perfil"
          className="flex flex-wrap items-center gap-2 border-b border-[var(--line)] pb-4"
        >
          {(
            [
              { id: 'visao-geral', rotulo: 'Visão Geral & Raio-X' },
              { id: 'favoritos', rotulo: `Aulas Salvas (${favoritos.length})` },
              { id: 'anotacoes', rotulo: `Minhas Anotações (${anotacoes.length})` },
              { id: 'configuracoes', rotulo: 'Configurações da Conta' },
            ] as Array<{ id: AbaPerfil; rotulo: string }>
          ).map((aba) => {
            const ativa = abaAtiva === aba.id;
            return (
              <button
                key={aba.id}
                type="button"
                role="tab"
                aria-selected={ativa}
                onClick={() => setAbaAtiva(aba.id)}
                className={`galaxy-mono rounded-full border px-4 py-1.5 transition-colors ${
                  ativa
                    ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--line-2)] hover:text-[var(--ink)]'
                }`}
              >
                {aba.rotulo}
              </button>
            );
          })}
        </div>
      </header>

      {/* ABA 1 — VISÃO GERAL & RAIO-X */}
      {abaAtiva === 'visao-geral' && (
        <div className="space-y-10">
          <div className="galaxy-card grid grid-cols-2 sm:grid-cols-4">
            <div className="border-b border-r border-[var(--line)] p-5 sm:border-b-0">
              <p className="galaxy-mono text-[var(--ink-3)]">Progresso global</p>
              <p className="galaxy-display tabular-nums mt-1.5 text-3xl font-light leading-none text-[var(--accent)] sm:text-4xl">
                {totais.percentualGeral}%
              </p>
            </div>
            <div className="border-b border-[var(--line)] p-5 sm:border-b-0 sm:border-r">
              <p className="galaxy-mono text-[var(--ink-3)]">Etapas concluídas</p>
              <p className="galaxy-display tabular-nums mt-1.5 text-3xl font-light leading-none text-[var(--ink)] sm:text-4xl">
                {totais.etapasConcluidas}
                <span className="text-lg text-[var(--ink-3)]">/{totais.totalEtapas}</span>
              </p>
            </div>
            <div className="border-r border-[var(--line)] p-5">
              <p className="galaxy-mono text-[var(--ink-3)]">Banco disponível</p>
              <p className="galaxy-display tabular-nums mt-1.5 text-3xl font-light leading-none text-[var(--ink)] sm:text-4xl">
                {totais.questoes}
              </p>
            </div>
            <div className="p-5">
              <p className="galaxy-mono text-[var(--ink-3)]">Aproveitamento</p>
              <p className="galaxy-display tabular-nums mt-1.5 text-3xl font-light leading-none text-[var(--success)] sm:text-4xl">
                {resumoRaioXGlobal.totalTentativas > 0
                  ? `${resumoRaioXGlobal.percentualMedio}%`
                  : 'Meta 80%'}
              </p>
            </div>
          </div>

          <section className="space-y-4">
            <div className="galaxy-plate">
              <span className="rn">II</span>
              <span className="rule" />
              <span className="galaxy-mono text-[var(--ink-3)]">Avanço por Curso</span>
            </div>

            <div className="galaxy-card divide-y divide-[var(--line)]">
              {dadosPorCurso.map(({ curso, estatisticas, concluidas, percentual }) => (
                <div
                  key={curso.id}
                  className="galaxy-row flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5">
                      <span className="galaxy-star-dot shrink-0" aria-hidden="true" />
                      <h2 className="galaxy-display truncate text-2xl font-medium text-[var(--ink)]">
                        {curso.title}
                      </h2>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[var(--ink-3)]">
                      {concluidas}/{estatisticas.totalEtapas} etapas · {estatisticas.totalModulos}{' '}
                      módulos · {estatisticas.totalQuestoes} questões
                    </p>
                    <div className="mt-3 h-[3px] w-full max-w-md overflow-hidden bg-[var(--line)]">
                      <div
                        className="h-full bg-[var(--accent)] transition-[width] duration-500"
                        style={{ width: `${percentual}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-4">
                    <span className="galaxy-display tabular-nums text-2xl font-light text-[var(--accent)]">
                      {percentual}%
                    </span>
                    <button
                      type="button"
                      onClick={() => aoAbrirCurso(curso.id)}
                      className="galaxy-btn-ghost px-4 py-2 text-xs"
                    >
                      <span>Abrir curso</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="galaxy-plate">
              <span className="rn">III</span>
              <span className="rule" />
              <span className="galaxy-mono text-[var(--ink-3)]">Raio-X Cesgranrio</span>
            </div>

            <PainelRaioXResumo
              titulo="Diagnóstico completo de desempenho"
              subtitulo="Consolidado de todas as baterias de fixação e simulados enviados nesta conta."
              resumo={resumoRaioXGlobal}
              aoRevisarTopico={(courseId, secaoId) => aoAbrirCurso(courseId, secaoId)}
            />
          </section>
        </div>
      )}

      {/* ABA 2 — AULAS SALVAS / FAVORITAS */}
      {abaAtiva === 'favoritos' && (
        <section className="space-y-4">
          {favoritos.length === 0 ? (
            <div className="galaxy-card p-10 text-center">
              <Bookmark className="mx-auto h-8 w-8 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="galaxy-display mt-3 text-2xl font-medium text-[var(--ink)]">
                Nenhuma aula favoritada ainda
              </h2>
              <p className="mx-auto mt-1.5 max-w-[46ch] text-xs leading-relaxed text-[var(--ink-2)]">
                Clique em &ldquo;Salvar aula&rdquo; no topo de qualquer seção durante seus estudos
                para montar sua lista pessoal de revisão rápida.
              </p>
            </div>
          ) : (
            <div className="galaxy-card divide-y divide-[var(--line)]">
              {favoritos.map((fav) => (
                <div
                  key={`${fav.courseId}-${fav.secaoId}`}
                  className="galaxy-row flex flex-wrap items-center justify-between gap-3 p-5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="galaxy-mono text-[10px] text-[var(--accent)]">
                      Módulo {fav.moduloNumero} · Seção {fav.secaoNumero}
                    </p>
                    <p className="mt-1 truncate text-sm font-medium text-[var(--ink)]">
                      {fav.titulo}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => aoAbrirCurso(fav.courseId, fav.secaoId)}
                      className="galaxy-btn-ghost px-3.5 py-1.5 text-xs"
                    >
                      <span>Abrir aula</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        alternarAulaFavorita(fav);
                        setTickLocal((v) => v + 1);
                        aoNotificar('info', 'Aula removida dos favoritos.');
                      }}
                      aria-label="Remover dos favoritos"
                      className="rounded-full p-2 text-[var(--ink-3)] transition-colors hover:text-[var(--destructive)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ABA 3 — MINHAS ANOTAÇÕES */}
      {abaAtiva === 'anotacoes' && (
        <section className="space-y-4">
          {anotacoes.length === 0 ? (
            <div className="galaxy-card p-10 text-center">
              <NotebookPen className="mx-auto h-8 w-8 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="galaxy-display mt-3 text-2xl font-medium text-[var(--ink)]">
                Nenhuma anotação registrada
              </h2>
              <p className="mx-auto mt-1.5 max-w-[46ch] text-xs leading-relaxed text-[var(--ink-2)]">
                Use o bloco &ldquo;Minhas anotações desta seção&rdquo; durante a leitura para
                guardar resumos e macetes vinculados à sua conta.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {anotacoes.map((nota) => (
                <article
                  key={`${nota.courseId}-${nota.secaoId}`}
                  className="galaxy-card space-y-3 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
                    <div>
                      <p className="galaxy-mono text-[10px] text-[var(--accent)]">
                        Seção {nota.secaoNumero}
                      </p>
                      <h3 className="text-sm font-medium text-[var(--ink)]">{nota.secaoTitulo}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => aoAbrirCurso(nota.courseId, nota.secaoId)}
                      className="galaxy-btn-ghost px-3.5 py-1.5 text-xs"
                    >
                      <span>Ir para seção</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="whitespace-pre-wrap text-xs leading-relaxed text-[var(--ink-2)]">
                    {nota.texto}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ABA 4 — CONFIGURAÇÕES DA CONTA */}
      {abaAtiva === 'configuracoes' && (
        <SecaoConfiguracoesConta
          usuario={usuario}
          temaAtual={temaAtual}
          aoAtualizarPerfil={aoAtualizarPerfil}
          aoAlterarSenha={aoAlterarSenha}
          aoAlterarTema={aoAlterarTema}
          aoExcluirConta={aoExcluirConta}
          aoNotificar={aoNotificar}
          aoImportarBackupSucesso={() => {
            setTickLocal((v) => v + 1);
            aoImportarBackupSucesso();
          }}
        />
      )}
    </div>
  );
}
