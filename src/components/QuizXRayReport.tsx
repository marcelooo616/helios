import { Award, RotateCcw } from 'lucide-react';
import { META_PETROBRAS_PERCENTUAL } from '../services/analiseRaioX';
import type { RelatorioRaioX } from '../types/quiz';
import { DiagnosticoErros } from './DiagnosticoErros';
import { GabaritoComentadoItem } from './GabaritoComentadoItem';

interface QuizXRayReportProps {
  titulo: string;
  relatorio: RelatorioRaioX;
  aoRefazer: () => void;
  aoRevisarSecao: (secaoId: string) => void;
}

/**
 * Painel de Raio-X pós-envio no padrão Galaxy (placar Cormorant, meta >= 80% e gabarito comentado).
 */
export function QuizXRayReport({
  titulo,
  relatorio,
  aoRefazer,
  aoRevisarSecao,
}: QuizXRayReportProps) {
  const {
    totalQuestoes,
    acertos,
    erros,
    percentual,
    atingiuMetaPetrobras,
    desempenhoDificuldade,
    diagnosticoTopicos,
    diagnosticoTecnicas,
    detalhes,
  } = relatorio;

  const diferencaMeta = META_PETROBRAS_PERCENTUAL - percentual;

  return (
    <div className="space-y-8">
      <section aria-label="Placar geral do Raio-X" className="galaxy-card overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] p-6">
          <div>
            <p className="galaxy-mono text-[var(--accent)]">Raio-X Cesgranrio · {titulo}</p>
            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <span
                className={`galaxy-display tabular-nums text-5xl font-light leading-none ${
                  atingiuMetaPetrobras ? 'text-[var(--success)]' : 'text-[var(--warning)]'
                }`}
              >
                {percentual}%
              </span>
              <span className="tabular-nums font-mono text-xs text-[var(--ink-2)]">
                ({acertos} de {totalQuestoes} acertos)
              </span>
            </div>
          </div>

          <button type="button" onClick={aoRefazer} className="galaxy-btn-ghost px-4 py-2 text-xs">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Refazer Simulado</span>
          </button>
        </div>

        <div className="border-b border-[var(--line)] px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-2 font-medium text-[var(--ink)]">
              <Award
                className={`h-4 w-4 ${
                  atingiuMetaPetrobras ? 'text-[var(--success)]' : 'text-[var(--warning)]'
                }`}
                aria-hidden="true"
              />
              Meta Competitiva Petrobras: ≥ {META_PETROBRAS_PERCENTUAL}%
            </span>
            <span
              className={`tabular-nums font-mono ${
                atingiuMetaPetrobras ? 'text-[var(--success)]' : 'text-[var(--warning)]'
              }`}
            >
              {atingiuMetaPetrobras
                ? 'Meta atingida'
                : `Faltam ${diferencaMeta} p.p. para a meta`}
            </span>
          </div>

          <div className="relative mt-3 h-[3px] w-full overflow-hidden bg-[var(--line)]">
            <div
              className={`h-full transition-[width] duration-500 ${
                atingiuMetaPetrobras ? 'bg-[var(--success)]' : 'bg-[var(--warning)]'
              }`}
              style={{ width: `${percentual}%` }}
            />
            <div
              title={`Meta ${META_PETROBRAS_PERCENTUAL}%`}
              className="absolute top-0 bottom-0 left-[80%] w-[2px] bg-[var(--ink)]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {desempenhoDificuldade.map((item) => (
            <div key={item.dificuldade} className="p-5">
              <div className="flex items-center justify-between">
                <span className="galaxy-mono text-[var(--ink-3)]">{item.dificuldade}</span>
                <span className="tabular-nums font-mono text-xs text-[var(--ink-3)]">
                  {item.acertos}/{item.total}
                </span>
              </div>
              <p className="galaxy-display tabular-nums mt-1.5 text-3xl font-light text-[var(--ink)]">
                {item.total > 0 ? `${item.percentual}%` : '—'}
              </p>
              <div className="mt-2.5 h-[2px] w-full overflow-hidden bg-[var(--line)]">
                <div
                  className="h-full bg-[var(--accent)]"
                  style={{ width: `${item.total > 0 ? item.percentual : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <DiagnosticoErros
        erros={erros}
        diagnosticoTopicos={diagnosticoTopicos}
        diagnosticoTecnicas={diagnosticoTecnicas}
        aoRevisarSecao={aoRevisarSecao}
      />

      <section aria-label="Gabarito comentado questão por questão" className="space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
          <h3 className="galaxy-display text-2xl font-normal text-[var(--ink)]">
            Gabarito Comentado
          </h3>
          <span className="galaxy-mono text-[var(--ink-3)]">
            {totalQuestoes} {totalQuestoes === 1 ? 'questão' : 'questões'}
          </span>
        </div>

        {detalhes.map((detalhe, idx) => (
          <GabaritoComentadoItem key={detalhe.questao.id} numero={idx + 1} detalhe={detalhe} />
        ))}
      </section>

      <div className="flex justify-end pt-2">
        <button type="button" onClick={aoRefazer} className="galaxy-btn-primary px-6 py-2.5 text-xs">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Refazer Simulado</span>
        </button>
      </div>
    </div>
  );
}
