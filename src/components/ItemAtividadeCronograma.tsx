import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import type { AtividadeCronogramaResolvida } from '../types/cronograma';

interface ItemAtividadeCronogramaProps {
  item: AtividadeCronogramaResolvida;
  aoSelecionar: (id: string) => void;
}

/**
 * Cartão clicável de atividade do cronograma no sistema Galaxy (cantos 2px + hover suave).
 */
export function ItemAtividadeCronograma({
  item,
  aoSelecionar,
}: ItemAtividadeCronogramaProps) {
  const concluido = item.status === 'concluido';
  const atrasado = item.status === 'atrasado';

  return (
    <button
      type="button"
      onClick={() => aoSelecionar(item.id)}
      className={`galaxy-row flex w-full items-center justify-between gap-3 rounded-[2px] border px-4 py-3 text-left transition-colors ${
        concluido
          ? 'border-[var(--success)]/30 bg-[var(--success)]/[0.05] text-[var(--ink-3)]'
          : atrasado
            ? 'border-[var(--warning)]/40 bg-[var(--warning)]/[0.06] text-[var(--ink)]'
            : 'border-[var(--line)] bg-[var(--bg-2)]/50 text-[var(--ink)] hover:border-[var(--line-2)]'
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={`h-2 w-2 shrink-0 rounded-full ${
            concluido
              ? 'bg-[var(--success)]'
              : item.tipo === 'simulado'
                ? 'bg-[var(--warning)]'
                : 'bg-[var(--accent)]'
          }`}
          aria-hidden="true"
        />
        <div className="min-w-0">
          <p
            className={`truncate text-sm font-medium ${
              concluido ? 'line-through text-[var(--ink-3)]' : 'text-[var(--ink)]'
            }`}
          >
            {item.titulo}
          </p>
          <p className="mt-0.5 flex items-center gap-2 font-mono text-[11px] text-[var(--ink-3)]">
            <Clock className="h-3 w-3" aria-hidden="true" />
            <span className="tabular-nums">
              {item.horaInicio} – {item.horaFim}
            </span>
            <span>· Módulo {item.moduloNumero}</span>
          </p>
        </div>
      </div>

      {concluido && (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--success)]" aria-label="Concluída" />
      )}
      {atrasado && (
        <span className="galaxy-mono inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--warning)]/40 px-2.5 py-0.5 text-[10px] text-[var(--warning)]">
          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
          Atrasado
        </span>
      )}
    </button>
  );
}
