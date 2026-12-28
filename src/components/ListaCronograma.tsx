import type { AtividadeCronogramaResolvida } from '../types/cronograma';
import { formatarBadgeDia, obterDataHojeIso } from '../services/datasCronograma';
import { ItemAtividadeCronograma } from './ItemAtividadeCronograma';

interface ListaCronogramaProps {
  atividades: AtividadeCronogramaResolvida[];
  aoSelecionarAtividade: (id: string) => void;
}

/**
 * Visão em lista cronológica agrupada por dia no sistema Galaxy.
 */
export function ListaCronograma({
  atividades,
  aoSelecionarAtividade,
}: ListaCronogramaProps) {
  const hoje = obterDataHojeIso();

  if (atividades.length === 0) {
    return (
      <div className="galaxy-card p-8 text-center text-sm text-[var(--ink-2)]">
        Nenhuma atividade corresponde aos filtros selecionados.
      </div>
    );
  }

  const grupos = (() => {
    const mapa = new Map<string, AtividadeCronogramaResolvida[]>();
    for (const item of atividades) {
      const lista = mapa.get(item.data) ?? [];
      lista.push(item);
      mapa.set(item.data, lista);
    }
    return Array.from(mapa.entries());
  })();

  return (
    <div className="space-y-4">
      {grupos.map(([data, itens]) => (
        <section key={data} className="galaxy-card p-5">
          <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
            <span className="galaxy-mono inline-flex items-center gap-2 text-[var(--ink)]">
              {data === hoje && <span className="galaxy-star-dot" aria-hidden="true" />}
              <span>{formatarBadgeDia(data)}</span>
              {data === hoje && <span className="text-[var(--accent)]">· Hoje</span>}
            </span>
            <span className="galaxy-mono text-[var(--ink-3)]">
              {itens.length} {itens.length === 1 ? 'atividade' : 'atividades'}
            </span>
          </div>

          <ul className="space-y-2" role="list">
            {itens.map((item) => (
              <li key={`${data}-${item.id}`}>
                <ItemAtividadeCronograma item={item} aoSelecionar={aoSelecionarAtividade} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
