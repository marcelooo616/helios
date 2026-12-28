import type { ConfiguracaoRotina, DiaSemanaIndex } from '../types/cronograma';
import { DIAS_SEMANA_CURTOS } from '../services/datasCronograma';

interface CamposCargaRotinaProps {
  config: ConfiguracaoRotina;
  aoAtualizar: (novaConfig: ConfiguracaoRotina) => void;
  aoAlternarDia: (dia: DiaSemanaIndex) => void;
}

const INDICES_SEMANA: DiaSemanaIndex[] = [0, 1, 2, 3, 4, 5, 6];

/**
 * Campos de seleção dos dias da semana e da carga horária diária no padrão Galaxy.
 */
export function CamposCargaRotina({
  config,
  aoAtualizar,
  aoAlternarDia,
}: CamposCargaRotinaProps) {
  return (
    <>
      <div className="space-y-2">
        <span className="galaxy-mono block text-[var(--ink-3)]">Dias da semana</span>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {INDICES_SEMANA.map((dia) => {
            const ativo = config.diasAtivos.includes(dia);
            return (
              <button
                key={dia}
                type="button"
                aria-pressed={ativo}
                onClick={() => aoAlternarDia(dia)}
                className={`galaxy-mono rounded-full border py-2 text-center transition-colors ${
                  ativo
                    ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                    : 'border-[var(--line)] bg-[var(--bg-2)]/60 text-[var(--ink-2)] hover:border-[var(--line-2)] hover:text-[var(--ink)]'
                }`}
              >
                {DIAS_SEMANA_CURTOS[dia]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3 rounded-[2px] border border-[var(--line)] bg-[var(--bg-2)]/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="galaxy-mono text-[var(--ink-2)]">Horas dedicadas por dia</span>
          <div className="inline-flex rounded-full border border-[var(--line-2)] bg-[var(--bg)]/60 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => aoAtualizar({ ...config, modoHoras: 'unico' })}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                config.modoHoras === 'unico'
                  ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                  : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
              }`}
            >
              Valor único
            </button>
            <button
              type="button"
              onClick={() => aoAtualizar({ ...config, modoHoras: 'por_dia' })}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                config.modoHoras === 'por_dia'
                  ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                  : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
              }`}
            >
              Por dia da semana
            </button>
          </div>
        </div>

        {config.modoHoras === 'unico' ? (
          <label className="flex items-center justify-between gap-3 text-xs text-[var(--ink-2)]">
            <span>Carga diária (horas) nos dias selecionados</span>
            <input
              type="number"
              min={0.5}
              max={12}
              step={0.5}
              value={config.horasUnicasPorDia}
              onChange={(e) =>
                aoAtualizar({ ...config, horasUnicasPorDia: Number(e.target.value) || 1 })
              }
              className="tabular-nums w-24 rounded-[2px] border border-[var(--line-2)] bg-[var(--bg)] px-3 py-1.5 font-mono text-sm text-[var(--ink)]"
            />
          </label>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {config.diasAtivos.map((dia) => (
              <label
                key={dia}
                className="flex items-center justify-between rounded-[2px] border border-[var(--line)] bg-[var(--bg)]/70 px-2.5 py-1.5 text-xs text-[var(--ink-2)]"
              >
                <span className="font-mono">{DIAS_SEMANA_CURTOS[dia]}</span>
                <input
                  type="number"
                  min={0.5}
                  max={12}
                  step={0.5}
                  value={config.horasPorDiaSemana[dia] ?? 2}
                  onChange={(e) =>
                    aoAtualizar({
                      ...config,
                      horasPorDiaSemana: {
                        ...config.horasPorDiaSemana,
                        [dia]: Number(e.target.value) || 1,
                      },
                    })
                  }
                  className="tabular-nums w-16 rounded-[2px] border border-[var(--line-2)] bg-[var(--bg-2)] px-2 py-0.5 text-right font-mono text-[var(--ink)]"
                />
              </label>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
