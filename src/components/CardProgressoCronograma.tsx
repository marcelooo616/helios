import { AlertTriangle, RefreshCw } from 'lucide-react';
import { formatarDataBr } from '../services/datasCronograma';

interface CardProgressoCronogramaProps {
  dataFinalizacaoPrevista: string | null;
  totalAtividades: number;
  totalConcluidas: number;
  totalAtrasadas: number;
  percentualConcluido: number;
  aoRecalcularAtrasados: () => void;
}

/**
 * Painel de métricas gerais do cronograma no padrão Galaxy (grade hairline + números Cormorant).
 */
export function CardProgressoCronograma({
  dataFinalizacaoPrevista,
  totalAtividades,
  totalConcluidas,
  totalAtrasadas,
  percentualConcluido,
  aoRecalcularAtrasados,
}: CardProgressoCronogramaProps) {
  return (
    <section className="galaxy-card overflow-hidden">
      <div className="grid grid-cols-1 divide-y divide-[var(--line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-6">
          <p className="galaxy-mono text-[var(--ink-3)]">Progresso do cronograma</p>
          <p className="galaxy-display tabular-nums mt-2 text-4xl font-light leading-none text-[var(--accent)]">
            {percentualConcluido}%
          </p>
          <p className="mt-2 font-mono text-[11px] text-[var(--ink-2)]">
            {totalConcluidas} de {totalAtividades} atividades concluídas
          </p>
        </div>

        <div className="p-6">
          <p className="galaxy-mono text-[var(--ink-3)]">Finalização prevista</p>
          <p className="galaxy-display tabular-nums mt-2 text-4xl font-light leading-none text-[var(--ink)]">
            {dataFinalizacaoPrevista ? formatarDataBr(dataFinalizacaoPrevista) : 'Concluído'}
          </p>
          <p className="mt-2 font-mono text-[11px] text-[var(--ink-2)]">
            Sincronizado com seu ritmo atual
          </p>
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <p className="galaxy-mono text-[var(--ink-3)]">Pendências anteriores</p>
            <p
              className={`galaxy-display tabular-nums mt-2 flex items-center gap-2 text-4xl font-light leading-none ${
                totalAtrasadas > 0 ? 'text-[var(--warning)]' : 'text-[var(--ink)]'
              }`}
            >
              {totalAtrasadas > 0 && <AlertTriangle className="h-5 w-5" aria-hidden="true" />}
              <span>
                {totalAtrasadas} {totalAtrasadas === 1 ? 'atrasada' : 'atrasadas'}
              </span>
            </p>
          </div>

          {totalAtrasadas > 0 && (
            <button
              type="button"
              onClick={aoRecalcularAtrasados}
              className="galaxy-btn-ghost mt-4 w-fit border-[var(--warning)]/45 px-4 py-1.5 text-xs text-[var(--warning)]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Recalcular atrasados a partir de hoje</span>
            </button>
          )}
        </div>
      </div>

      <div className="h-[3px] w-full overflow-hidden bg-[var(--line)]">
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-500"
          style={{ width: `${percentualConcluido}%` }}
        />
      </div>
    </section>
  );
}
