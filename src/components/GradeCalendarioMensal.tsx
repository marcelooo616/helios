import type { AtividadeCronogramaResolvida } from '../types/cronograma';
import type { CelulaCalendario } from '../services/datasCronograma';
import { DIAS_SEMANA_CURTOS } from '../services/datasCronograma';

interface GradeCalendarioMensalProps {
  celulas: CelulaCalendario[];
  hojeIso: string;
  mapaPorDia: Map<string, AtividadeCronogramaResolvida[]>;
  aoSelecionarAtividade: (id: string) => void;
  aoAbrirDiaCompleto: (dataIso: string) => void;
}

/**
 * Grade mensal DOM-SÁB no padrão Galaxy (bordas hairline, dia atual em destaque dourado).
 */
export function GradeCalendarioMensal({
  celulas,
  hojeIso,
  mapaPorDia,
  aoSelecionarAtividade,
  aoAbrirDiaCompleto,
}: GradeCalendarioMensalProps) {
  return (
    <div className="galaxy-card overflow-x-auto">
      <div className="min-w-[740px]">
        <div className="grid grid-cols-7 border-b border-[var(--line-2)] bg-[var(--bg-2)]/65">
          {DIAS_SEMANA_CURTOS.map((dia) => (
            <div
              key={dia}
              className="galaxy-mono px-2 py-3 text-center text-[var(--ink-3)]"
            >
              {dia}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 divide-x divide-y divide-[var(--line)]">
          {celulas.map((celula) => {
            const itensDia = mapaPorDia.get(celula.iso) ?? [];
            const ehHoje = celula.iso === hojeIso;
            const visiveis = itensDia.slice(0, 3);
            const extras = itensDia.length - visiveis.length;

            return (
              <div
                key={celula.iso}
                className={`min-h-[126px] p-2 transition-colors ${
                  ehHoje
                    ? 'bg-[var(--accent)]/[0.08]'
                    : !celula.mesAtual
                      ? 'bg-[var(--bg)]/45'
                      : ''
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <span
                    className={`tabular-nums inline-flex h-6 w-6 items-center justify-center rounded-full font-mono text-xs ${
                      ehHoje
                        ? 'bg-[var(--cta-bg)] font-semibold text-[var(--cta-fg)]'
                        : celula.mesAtual
                          ? 'text-[var(--ink)]'
                          : 'text-[var(--ink-3)] opacity-50'
                    }`}
                  >
                    {celula.diaNumero}
                  </span>
                </div>

                <div className="space-y-1">
                  {visiveis.map((item) => {
                    const concluido = item.status === 'concluido';
                    const atrasado = item.status === 'atrasado';
                    return (
                      <button
                        key={`${celula.iso}-${item.id}`}
                        type="button"
                        onClick={() => aoSelecionarAtividade(item.id)}
                        title={`${item.horaInicio} - ${item.horaFim} | ${item.titulo}`}
                        className={`galaxy-row block w-full truncate rounded-[2px] border px-1.5 py-1 text-left text-[11px] transition-colors ${
                          concluido
                            ? 'border-[var(--success)]/35 bg-[var(--success)]/10 text-[var(--success)] line-through'
                            : atrasado
                              ? 'border-[var(--warning)]/45 bg-[var(--warning)]/10 text-[var(--warning)]'
                              : item.tipo === 'simulado'
                                ? 'border-[var(--accent)]/45 bg-[var(--bg-2)]/70 text-[var(--accent)]'
                                : 'border-[var(--line)] bg-[var(--bg-2)]/70 text-[var(--ink)] hover:border-[var(--line-2)]'
                        }`}
                      >
                        <span className="tabular-nums mr-1 font-mono text-[10px] opacity-75">
                          {item.horaInicio}
                        </span>
                        {item.tituloCurto}
                      </button>
                    );
                  })}

                  {extras > 0 && (
                    <button
                      type="button"
                      onClick={() => aoAbrirDiaCompleto(celula.iso)}
                      className="galaxy-mono w-full rounded-[2px] py-0.5 text-center text-[10px] text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/10"
                    >
                      +{extras} mais
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
