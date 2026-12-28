import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

interface BlocoCodigoProps {
  titulo?: string;
  linguagem?: string;
  codigo: string;
  observacao?: string;
}

/**
 * Bloco para exibição de comandos CLI com alto contraste nos modos dark e light.
 */
export function BlocoCodigo({ titulo, linguagem, codigo, observacao }: BlocoCodigoProps) {
  const [copiado, setCopiado] = useState(false);

  const copiarCodigo = async () => {
    try {
      await navigator.clipboard.writeText(codigo);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 1800);
    } catch {
      setCopiado(false);
    }
  };

  return (
    <div className="galaxy-card my-6 overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--bg-2)]/70 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <span className="truncate text-xs font-medium text-[var(--ink)]">
            {titulo || 'Terminal CLI'}
          </span>
          {linguagem && (
            <span className="galaxy-mono hidden rounded-[2px] border border-[var(--line)] px-1.5 py-0.5 text-[9px] text-[var(--ink-3)] sm:inline-block">
              {linguagem}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={copiarCodigo}
          aria-label="Copiar comando"
          className="galaxy-btn-ghost shrink-0 px-2.5 py-1 text-[11px]"
        >
          {copiado ? (
            <>
              <Check className="h-3 w-3 text-[var(--success)]" aria-hidden="true" />
              <span className="text-[var(--success)]">Copiado</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto bg-[var(--bg-2)]/40 p-4 font-mono text-[13px] leading-relaxed text-[var(--ink)]">
        <code>{codigo}</code>
      </pre>

      {observacao && (
        <div className="border-t border-[var(--line)] bg-[var(--bg-2)]/50 px-4 py-2.5 text-xs leading-relaxed text-[var(--ink-3)]">
          {observacao}
        </div>
      )}
    </div>
  );
}
