import { Calendar, CalendarCheck2, SlidersHorizontal } from 'lucide-react';
import type { AtividadeCronogramaResolvida } from '../types/cronograma';
import { formatarBadgeDia, obterDataHojeIso } from '../services/datasCronograma';
import { CardProgressoCronograma } from './CardProgressoCronograma';
import { ItemAtividadeCronograma } from './ItemAtividadeCronograma';

interface ResumoCronogramaProps {
  possuiCronograma: boolean;
  dataFinalizacaoPrevista: string | null;
  totalAtividades: number;
  totalConcluidas: number;
  totalAtrasadas: number;
  percentualConcluido: number;
  atividadesResolvidas: AtividadeCronogramaResolvida[];
  aoAbrirRotina: () => void;
  aoAbrirCalendario: () => void;
  aoRecalcularAtrasados: () => void;
  aoSelecionarAtividade: (id: string) => void;
}

/**
 * Visão Geral do Cronograma de Estudos no sistema Galaxy.
 */
export function ResumoCronograma({
  possuiCronograma,
  dataFinalizacaoPrevista,
  totalAtividades,
  totalConcluidas,
  totalAtrasadas,
  percentualConcluido,
  atividadesResolvidas,
  aoAbrirRotina,
  aoAbrirCalendario,
  aoRecalcularAtrasados,
  aoSelecionarAtividade,
}: ResumoCronogramaProps) {
  const hoje = obterDataHojeIso();

  const gruposProximosDias = (() => {
    const filtradas = atividadesResolvidas.filter(
      (item) => item.data >= hoje || item.status === 'atrasado'
    );
    const mapa = new Map<string, AtividadeCronogramaResolvida[]>();
    for (const item of filtradas) {
      const lista = mapa.get(item.data) ?? [];
      lista.push(item);
      mapa.set(item.data, lista);
    }
    return Array.from(mapa.entries()).slice(0, 5);
  })();

  return (
    <div className="galaxy-fade-up space-y-10">
      <div className="space-y-4">
        <div className="galaxy-plate">
          <span className="rn">I</span>
          <span className="rule" />
          <span className="galaxy-mono text-[var(--ink-3)]">Planejamento de Estudos</span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="galaxy-display text-4xl font-light leading-tight text-[var(--ink)] sm:text-5xl">
              Cronograma de <em className="font-normal text-[var(--accent)]">Estudos</em>
            </h1>
            <p className="mt-2 max-w-[54ch] text-sm text-[var(--ink-2)]">
              Organize sua cadência diária com blocos sincronizados ao seu progresso real.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={aoAbrirRotina}
              className="galaxy-btn-primary px-5 py-2.5 text-xs"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Determine sua rotina</span>
            </button>

            {possuiCronograma && (
              <button
                type="button"
                onClick={aoAbrirCalendario}
                className="galaxy-btn-ghost px-5 py-2.5 text-xs"
              >
                <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Visualizar calendário</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {!possuiCronograma ? (
        <div className="galaxy-card p-10 text-center">
          <CalendarCheck2 className="mx-auto h-9 w-9 text-[var(--accent)]" aria-hidden="true" />
          <h2 className="galaxy-display mt-4 text-3xl font-normal text-[var(--ink)]">
            Nenhum cronograma ativo ainda
          </h2>
          <p className="mx-auto mt-2 max-w-[52ch] text-sm leading-relaxed text-[var(--ink-2)]">
            Defina seus dias disponíveis, horário de início e carga diária para distribuir
            automaticamente todas as seções e simulados pendentes.
          </p>
          <button
            type="button"
            onClick={aoAbrirRotina}
            className="galaxy-btn-primary mt-6 px-6 py-3 text-xs"
          >
            Criar cronograma
          </button>
        </div>
      ) : (
        <>
          <CardProgressoCronograma
            dataFinalizacaoPrevista={dataFinalizacaoPrevista}
            totalAtividades={totalAtividades}
            totalConcluidas={totalConcluidas}
            totalAtrasadas={totalAtrasadas}
            percentualConcluido={percentualConcluido}
            aoRecalcularAtrasados={aoRecalcularAtrasados}
          />

          <section className="space-y-5">
            <div className="galaxy-plate">
              <span className="rn">II</span>
              <span className="rule" />
              <span className="galaxy-mono text-[var(--ink-3)]">Hoje e Próximos Dias</span>
            </div>

            <div className="flex items-center justify-between">
              <h2 className="galaxy-display text-2xl font-normal text-[var(--ink)] sm:text-3xl">
                Agenda <em className="font-normal text-[var(--accent)]">imediata</em>
              </h2>
              <button
                type="button"
                onClick={aoAbrirCalendario}
                className="galaxy-mono text-[var(--ink-2)] transition-colors hover:text-[var(--accent)]"
              >
                Ver calendário completo →
              </button>
            </div>

            {gruposProximosDias.length === 0 ? (
              <div className="galaxy-card border-[var(--success)]/35 p-6 text-sm text-[var(--success)]">
                Todas as atividades planejadas foram concluídas.
              </div>
            ) : (
              <div className="space-y-4">
                {gruposProximosDias.map(([data, itens]) => (
                  <div key={data} className="galaxy-card p-5">
                    <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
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
                          <ItemAtividadeCronograma
                            item={item}
                            aoSelecionar={aoSelecionarAtividade}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
