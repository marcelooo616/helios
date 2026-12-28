import { X } from 'lucide-react';
import type { AtividadeCronogramaResolvida } from '../types/cronograma';
import { formatarBadgeDia, formatarDataBr } from '../services/datasCronograma';
import { ItemAtividadeCronograma } from './ItemAtividadeCronograma';

interface ModalAtividadesDiaProps {
  dataIso: string | null;
  itens: AtividadeCronogramaResolvida[];
  aoFechar: () => void;
  aoSelecionarAtividade: (id: string) => void;
}

/**
 * Modal exibindo todas as atividades agendadas para um dia no padrão Galaxy.
 */
export function ModalAtividadesDia({
  dataIso,
  itens,
  aoFechar,
  aoSelecionarAtividade,
}: ModalAtividadesDiaProps) {
  if (!dataIso) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg)]/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-modal-dia"
    >
      <div className="max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-[2px] border border-[var(--line-2)] bg-[var(--surface-2)] shadow-[var(--shadow)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-4">
          <div>
            <p className="galaxy-mono text-[var(--accent)]">{formatarDataBr(dataIso)}</p>
            <h2 id="titulo-modal-dia" className="galaxy-display mt-0.5 text-2xl font-medium text-[var(--ink)]">
              Atividades de {formatarBadgeDia(dataIso)}
            </h2>
          </div>

          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar atividades do dia"
            className="rounded-full p-2 text-[var(--ink-3)] transition-colors hover:bg-[var(--line)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul className="space-y-2 p-6" role="list">
          {itens.map((item) => (
            <li key={`${dataIso}-${item.id}`}>
              <ItemAtividadeCronograma
                item={item}
                aoSelecionar={(id) => {
                  aoFechar();
                  aoSelecionarAtividade(id);
                }}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
