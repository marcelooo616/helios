import { AlertTriangle, BookOpen, Target } from 'lucide-react';
import type { VarianteCallout } from '../types/course';

interface CaixaDestaqueProps {
  variante: VarianteCallout;
  titulo: string;
  texto: string;
  itens?: string[];
}

const CONFIG_VARIANTES = {
  concurso: {
    rotulo: 'Foco em Concurso',
    icone: Target,
    borda: 'border-[var(--accent)]/35 border-l-[var(--accent)]',
    fundo: 'bg-[var(--accent)]/[0.08]',
    corRotulo: 'text-[var(--accent)]',
  },
  conceito: {
    rotulo: 'Conceito-Chave',
    icone: BookOpen,
    borda: 'border-[var(--success)]/35 border-l-[var(--success)]',
    fundo: 'bg-[var(--success)]/[0.08]',
    corRotulo: 'text-[var(--success)]',
  },
  atencao: {
    rotulo: 'Atenção',
    icone: AlertTriangle,
    borda: 'border-[var(--warning)]/40 border-l-[var(--warning)]',
    fundo: 'bg-[var(--warning)]/[0.08]',
    corRotulo: 'text-[var(--warning)]',
  },
} as const;

/**
 * Caixa de destaque didático adaptada aos modos dark e light do sistema Galaxy.
 */
export function CaixaDestaque({ variante, titulo, texto, itens }: CaixaDestaqueProps) {
  const cfg = CONFIG_VARIANTES[variante];
  const Icone = cfg.icone;

  return (
    <aside
      aria-label={cfg.rotulo}
      className={`my-6 rounded-[2px] border border-l-[3px] p-5 ${cfg.borda} ${cfg.fundo}`}
    >
      <div className={`galaxy-mono flex items-center gap-2 ${cfg.corRotulo}`}>
        <Icone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{cfg.rotulo}</span>
      </div>

      <h3 className="galaxy-display mt-2 text-xl font-medium text-[var(--ink)]">{titulo}</h3>
      <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--ink-2)]">{texto}</p>

      {itens && itens.length > 0 && (
        <ul className="mt-3 space-y-1.5 border-t border-[var(--line)] pt-3 text-sm text-[var(--ink-2)]">
          {itens.map((item, indice) => (
            <li key={indice} className="flex items-start gap-2 leading-relaxed">
              <span
                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current ${cfg.corRotulo}`}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
