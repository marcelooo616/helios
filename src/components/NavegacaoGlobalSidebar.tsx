import { CalendarDays, LayoutGrid } from 'lucide-react';
import type { TelaAtivaPlataforma } from '../types/course';

interface NavegacaoGlobalSidebarProps {
  telaAtiva: TelaAtivaPlataforma;
  totalAtrasadasCronograma: number;
  aoAbrirHub: () => void;
  aoAbrirCronograma: () => void;
}

/**
 * Links globais fixos da barra lateral: Início / Meus Cursos e Planejamento -> Cronograma.
 */
export function NavegacaoGlobalSidebar({
  telaAtiva,
  totalAtrasadasCronograma,
  aoAbrirHub,
  aoAbrirCronograma,
}: NavegacaoGlobalSidebarProps) {
  const classeItem = (ativo: boolean) =>
    ativo
      ? 'border-white/[0.12] bg-white/[0.06] text-zinc-50 shadow-[inset_2px_0_0_#8b5cf6]'
      : 'border-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100';

  return (
    <div className="space-y-2.5 border-b border-white/[0.07] px-2.5 py-3">
      <div>
        <button
          type="button"
          onClick={aoAbrirHub}
          aria-current={telaAtiva === 'hub' ? 'page' : undefined}
          className={`flex w-full cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/70 ${classeItem(
            telaAtiva === 'hub'
          )}`}
        >
          <LayoutGrid
            className={`h-4 w-4 shrink-0 ${telaAtiva === 'hub' ? 'text-violet-400' : 'text-zinc-400'}`}
            aria-hidden="true"
          />
          <span>Início / Meus Cursos</span>
        </button>
      </div>

      <div>
        <p className="px-2 pb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
          Planejamento
        </p>
        <button
          type="button"
          onClick={aoAbrirCronograma}
          aria-current={telaAtiva === 'cronograma' ? 'page' : undefined}
          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/70 ${classeItem(
            telaAtiva === 'cronograma'
          )}`}
        >
          <span className="flex items-center gap-2">
            <CalendarDays
              className={`h-4 w-4 shrink-0 ${
                telaAtiva === 'cronograma' ? 'text-violet-400' : 'text-zinc-400'
              }`}
              aria-hidden="true"
            />
            <span>Cronograma</span>
          </span>
          {totalAtrasadasCronograma > 0 && (
            <span className="rounded border border-amber-500/35 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
              {totalAtrasadasCronograma}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
