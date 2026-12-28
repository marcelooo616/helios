import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ItemNavegacao } from '../types/course';

interface NavegacaoRodapeProps {
  itemAnterior: ItemNavegacao | null;
  itemProximo: ItemNavegacao | null;
  aoIrAnterior: () => void;
  aoIrProximo: () => void;
}

/**
 * Rodapé fixo translúcido no padrão Galaxy para navegação sequencial entre seções.
 */
export function NavegacaoRodape({
  itemAnterior,
  itemProximo,
  aoIrAnterior,
  aoIrProximo,
}: NavegacaoRodapeProps) {
  return (
    <footer className="sticky bottom-0 z-10 border-t border-[var(--line)] bg-[color-mix(in_oklab,var(--bg)_84%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[920px] items-center justify-between gap-3 px-4 py-3 sm:px-8">
        <button
          type="button"
          onClick={aoIrAnterior}
          disabled={!itemAnterior}
          className="galaxy-btn-ghost group min-w-0 max-w-[46%] px-4 py-2 text-left disabled:pointer-events-none disabled:opacity-35"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 shrink-0 text-[var(--ink-3)] transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <span className="galaxy-mono block text-[9px] text-[var(--ink-3)]">Anterior</span>
            <span className="block truncate text-xs font-medium text-[var(--ink)]">
              {itemAnterior ? itemAnterior.rotuloCurto : 'Início do curso'}
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={aoIrProximo}
          disabled={!itemProximo}
          className="galaxy-btn-primary group min-w-0 max-w-[46%] px-4 py-2 text-right disabled:pointer-events-none disabled:opacity-35"
        >
          <div className="min-w-0">
            <span className="block font-mono text-[9px] uppercase tracking-wider opacity-75">
              Próximo
            </span>
            <span className="block truncate text-xs font-medium">
              {itemProximo ? itemProximo.rotuloCurto : 'Fim dos módulos'}
            </span>
          </div>
          <ArrowRight
            className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </footer>
  );
}
