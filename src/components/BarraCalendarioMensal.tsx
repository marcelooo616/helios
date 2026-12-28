import { AlertTriangle, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { formatarMesAno } from '../services/datasCronograma';

interface BarraCalendarioMensalProps {
  anoAtual: number;
  mesAtual: number;
  busca: string;
  apenasAtrasados: boolean;
  totalAtrasadas: number;
  modoVisao: 'mes' | 'lista';
  aoIrHoje: () => void;
  aoMudarMes: (delta: number) => void;
  aoAlterarBusca: (valor: string) => void;
  aoAlternarAtrasados: () => void;
  aoMudarModoVisao: (modo: 'mes' | 'lista') => void;
}

/**
 * Barra de ferramentas do Calendário Mensal no padrão Galaxy.
 */
export function BarraCalendarioMensal({
  anoAtual,
  mesAtual,
  busca,
  apenasAtrasados,
  totalAtrasadas,
  modoVisao,
  aoIrHoje,
  aoMudarMes,
  aoAlterarBusca,
  aoAlternarAtrasados,
  aoMudarModoVisao,
}: BarraCalendarioMensalProps) {
  return (
    <div className="galaxy-card flex flex-wrap items-center justify-between gap-3 p-3.5">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={aoIrHoje} className="galaxy-btn-ghost px-3.5 py-1.5 text-xs">
          Hoje
        </button>

        <div className="inline-flex items-center gap-1 rounded-full border border-[var(--line-2)] bg-[var(--bg-2)]/60 px-1.5 py-1">
          <button
            type="button"
            onClick={() => aoMudarMes(-1)}
            aria-label="Mês anterior"
            className="rounded-full p-1 text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="galaxy-display min-w-[140px] text-center text-base font-medium text-[var(--ink)]">
            {formatarMesAno(anoAtual, mesAtual)}
          </span>
          <button
            type="button"
            onClick={() => aoMudarMes(1)}
            aria-label="Próximo mês"
            className="rounded-full p-1 text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-3)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={busca}
            onChange={(e) => aoAlterarBusca(e.target.value)}
            placeholder="Buscar aulas ou simulados"
            className="w-48 rounded-[2px] border border-[var(--line-2)] bg-[var(--bg-2)]/60 py-1.5 pr-3 pl-8 text-xs text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--accent)] sm:w-56"
          />
        </div>

        <button
          type="button"
          onClick={aoAlternarAtrasados}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
            apenasAtrasados
              ? 'border-[var(--warning)] bg-[var(--warning)]/15 text-[var(--warning)]'
              : 'border-[var(--line-2)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
          }`}
        >
          <AlertTriangle className="h-3.5 w-3.5 text-[var(--warning)]" aria-hidden="true" />
          <span className="tabular-nums">Atrasados ({totalAtrasadas})</span>
        </button>

        <div className="inline-flex rounded-full border border-[var(--line-2)] bg-[var(--bg-2)]/60 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => aoMudarModoVisao('mes')}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              modoVisao === 'mes'
                ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
            }`}
          >
            Mês
          </button>
          <button
            type="button"
            onClick={() => aoMudarModoVisao('lista')}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              modoVisao === 'lista'
                ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
            }`}
          >
            Lista
          </button>
        </div>
      </div>
    </div>
  );
}
