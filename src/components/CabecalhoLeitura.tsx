import { CheckCircle2, ChevronRight, Clock, Menu, PanelLeftOpen } from 'lucide-react';
import type { ItemNavegacao, TelaAtivaPlataforma } from '../types/course';

interface CabecalhoLeituraProps {
  telaAtiva: TelaAtivaPlataforma;
  cursoTitulo: string;
  itemAtivo: ItemNavegacao | null;
  itemConcluido: boolean;
  progressoLeitura?: number;
  sidebarDesktopAberta: boolean;
  aoAbrirSidebarDesktop: () => void;
  aoAbrirSidebarMobile: () => void;
}

/**
 * Cabeçalho superior fixo com breadcrumb contextual e controles da sidebar.
 */
export function CabecalhoLeitura({
  telaAtiva,
  cursoTitulo,
  itemAtivo,
  itemConcluido,
  progressoLeitura = 0,
  sidebarDesktopAberta,
  aoAbrirSidebarDesktop,
  aoAbrirSidebarMobile,
}: CabecalhoLeituraProps) {
  const larguraMaxima =
    telaAtiva === 'cronograma' || telaAtiva === 'hub' || telaAtiva === 'raio-x'
      ? 'max-w-[1160px]'
      : 'max-w-[920px]';

  return (
    <header className="galaxy-header sticky top-0 z-20">
      <div
        className={`mx-auto flex h-14 ${larguraMaxima} items-center justify-between gap-3 px-4 sm:px-8`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={aoAbrirSidebarMobile}
            aria-label="Abrir navegação"
            className="inline-flex rounded-full border border-[var(--line-2)] p-1.5 text-[var(--ink-2)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] lg:hidden"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>

          {!sidebarDesktopAberta && (
            <button
              type="button"
              onClick={aoAbrirSidebarDesktop}
              title="Expandir menu lateral"
              aria-label="Expandir menu lateral"
              className="hidden rounded-full border border-[var(--line-2)] p-1.5 text-[var(--ink-2)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] lg:inline-flex"
            >
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          {telaAtiva === 'hub' && (
            <nav aria-label="Localização atual" className="flex min-w-0 items-center gap-1.5 text-xs">
              <span className="truncate font-medium text-zinc-400">Início</span>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
              <span className="truncate font-medium text-violet-400">Meus Cursos</span>
            </nav>
          )}

          {telaAtiva === 'cronograma' && (
            <nav aria-label="Localização atual" className="flex min-w-0 items-center gap-1.5 text-xs">
              <span className="truncate font-medium text-zinc-400">Planejamento</span>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
              <span className="truncate font-medium text-violet-400">Cronograma de Estudos</span>
            </nav>
          )}

          {telaAtiva === 'raio-x' && (
            <nav aria-label="Localização atual" className="flex min-w-0 items-center gap-1.5 text-xs">
              <span className="truncate font-medium text-zinc-400">{cursoTitulo}</span>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
              <span className="truncate font-medium text-violet-400">Raio-X de Desempenho</span>
            </nav>
          )}

          {telaAtiva === 'estudo' && itemAtivo && (
            <nav aria-label="Localização atual" className="flex min-w-0 items-center gap-1.5 text-xs">
              <span className="hidden truncate font-medium text-zinc-500 sm:inline">
                {cursoTitulo}
              </span>
              <ChevronRight
                className="hidden h-3.5 w-3.5 shrink-0 text-zinc-700 sm:inline"
                aria-hidden="true"
              />
              <span className="truncate font-medium text-zinc-400">
                Módulo {itemAtivo.moduloNumero}
              </span>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />
              <span className="truncate font-medium text-[var(--accent)]">
                {itemAtivo.tipo === 'secao' ? `Seção ${itemAtivo.secao.numero}` : 'Simulado Final'}
              </span>
            </nav>
          )}
        </div>

        {telaAtiva === 'estudo' && (
          <div className="flex shrink-0 items-center gap-3 text-xs">
            {itemAtivo?.tipo === 'secao' && (
              <span className="hidden items-center gap-1.5 text-zinc-400 sm:inline-flex">
                <Clock className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                {itemAtivo.secao.tempoLeituraMin} min de leitura
              </span>
            )}

            {itemConcluido && (
              <span className="galaxy-mono inline-flex items-center gap-1 rounded-full border border-[var(--success)]/35 px-2.5 py-0.5 text-[10px] text-[var(--success)]">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                {itemAtivo?.tipo === 'simulado' ? 'Enviado' : 'Concluída'}
              </span>
            )}
          </div>
        )}
      </div>

      {telaAtiva === 'estudo' && itemAtivo?.tipo === 'secao' && (
        <div
          className="h-[2px] w-full bg-[var(--line)]"
          role="progressbar"
          aria-label="Progresso de leitura da seção"
          aria-valuenow={progressoLeitura}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-[var(--accent)] shadow-[0_0_10px_var(--glow)] transition-[width] duration-150 ease-out"
            style={{ width: `${progressoLeitura}%` }}
          />
        </div>
      )}
    </header>
  );
}
