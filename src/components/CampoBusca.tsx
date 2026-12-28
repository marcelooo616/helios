import { Search, X } from 'lucide-react';

interface CampoBuscaProps {
  valor: string;
  aoAlterar: (novoValor: string) => void;
}

/**
 * Campo de busca minimalista da sidebar no padrão Galaxy.
 */
export function CampoBusca({ valor, aoAlterar }: CampoBuscaProps) {
  return (
    <div className="relative">
      <label htmlFor="busca-conteudo" className="sr-only">
        Filtrar módulos e seções
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-3)]"
        aria-hidden="true"
      />
      <input
        id="busca-conteudo"
        type="search"
        value={valor}
        onChange={(evento) => aoAlterar(evento.target.value)}
        placeholder="Filtrar módulo ou tópico..."
        className="w-full rounded-[2px] border border-[var(--line)] bg-[var(--bg)]/50 py-1.5 pr-8 pl-9 text-xs text-[var(--ink)] placeholder:text-[var(--ink-3)] transition-colors focus:border-[var(--accent)]"
      />
      {valor && (
        <button
          type="button"
          onClick={() => aoAlterar('')}
          aria-label="Limpar busca"
          className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full p-1 text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
