import { X } from 'lucide-react';
import type { ToastMensagem } from '../types/auth';

interface ToastsGalaxyProps {
  toasts: ToastMensagem[];
  aoRemover: (id: string) => void;
}

/**
 * Notificações flutuantes no estilo .toast da skill Galaxy (canto inferior esquerdo).
 */
export function ToastsGalaxy({ toasts, aoRemover }: ToastsGalaxyProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notificações"
      className="pointer-events-none fixed right-4 bottom-5 left-4 z-50 flex flex-col gap-2.5 sm:right-auto sm:left-6 sm:w-[340px]"
    >
      {toasts.map((toast) => {
        const corPonto =
          toast.tipo === 'sucesso'
            ? 'bg-[var(--success)] shadow-[0_0_10px_var(--success)]'
            : toast.tipo === 'erro'
              ? 'bg-[var(--destructive)] shadow-[0_0_10px_var(--destructive)]'
              : 'bg-[var(--accent)] shadow-[0_0_10px_var(--glow)]';

        return (
          <div
            key={toast.id}
            role="status"
            className="galaxy-fade-up pointer-events-auto flex items-center gap-3 rounded-[2px] border border-[var(--line-2)] bg-[var(--surface-2)] py-3 pr-2.5 pl-4 shadow-[var(--shadow)] backdrop-blur-xl"
          >
            <span className={`h-2 w-2 shrink-0 rounded-full ${corPonto}`} aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-[var(--ink)]">{toast.titulo}</p>
              {toast.descricao && (
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink-3)]">
                  {toast.descricao}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => aoRemover(toast.id)}
              aria-label="Fechar notificação"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
