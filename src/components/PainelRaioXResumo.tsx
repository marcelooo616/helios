import { AlertTriangle, ArrowUpRight, CheckCircle2, Target } from 'lucide-react';
import { META_PETROBRAS_PERCENTUAL } from '../services/analiseRaioX';
import type { ResumoDesempenhoRaioX } from '../services/resumoDesempenho';

interface PainelRaioXResumoProps {
  titulo: string;
  subtitulo: string;
  resumo: ResumoDesempenhoRaioX;
  compacto?: boolean;
  aoRevisarTopico?: (courseId: string, secaoId: string) => void;
}

/**
 * Painel de Raio-X no sistema Galaxy (estatísticas Cormorant em grade hairline).
 */
export function PainelRaioXResumo({
  titulo,
  subtitulo,
  resumo,
  compacto = false,
  aoRevisarTopico,
}: PainelRaioXResumoProps) {
  const semDados = resumo.totalTentativas === 0;

  return (
    <section className="galaxy-card overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] px-6 py-5">
        <div>
          <p className="galaxy-mono text-[var(--accent)]">Diagnóstico Cesgranrio</p>
          <h2 className="galaxy-display mt-1 text-2xl font-medium text-[var(--ink)]">{titulo}</h2>
          <p className="mt-0.5 text-xs text-[var(--ink-2)]">{subtitulo}</p>
        </div>

        {!semDados && (
          <span
            className={`galaxy-mono inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${
              resumo.atingiuMetaPetrobras
                ? 'border-[var(--success)]/45 text-[var(--success)]'
                : 'border-[var(--warning)]/45 text-[var(--warning)]'
            }`}
          >
            {resumo.atingiuMetaPetrobras ? (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            Meta Petrobras (&ge; {META_PETROBRAS_PERCENTUAL}%)
          </span>
        )}
      </div>

      {semDados ? (
        <div className="px-6 py-7">
          <p className="text-sm font-medium text-[var(--ink)]">
            Nenhuma bateria de questões ou simulado enviado ainda.
          </p>
          <p className="mt-1 max-w-[60ch] text-xs leading-relaxed text-[var(--ink-2)]">
            Ao finalizar qualquer bateria de fixação ou simulado de módulo, este painel consolida
            seu aproveitamento, tópicos críticos e padrões de distratores da banca.
          </p>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-2 border-b border-[var(--line)] sm:grid-cols-4">
            <div className="border-b border-r border-[var(--line)] p-5 sm:border-b-0">
              <p className="galaxy-mono text-[var(--ink-3)]">Aproveitamento</p>
              <p
                className={`galaxy-display tabular-nums mt-1.5 text-3xl font-light leading-none sm:text-4xl ${
                  resumo.atingiuMetaPetrobras ? 'text-[var(--success)]' : 'text-[var(--ink)]'
                }`}
              >
                {resumo.percentualMedio}%
              </p>
            </div>

            <div className="border-b border-[var(--line)] p-5 sm:border-b-0 sm:border-r">
              <p className="galaxy-mono text-[var(--ink-3)]">Acertos / Total</p>
              <p className="galaxy-display tabular-nums mt-1.5 text-3xl font-light leading-none text-[var(--ink)] sm:text-4xl">
                {resumo.totalAcertos}
                <span className="text-lg text-[var(--ink-3)]">
                  /{resumo.totalQuestoesRespondidas}
                </span>
              </p>
            </div>

            <div className="border-r border-[var(--line)] p-5">
              <p className="galaxy-mono text-[var(--ink-3)]">Simulados finais</p>
              <p className="galaxy-display tabular-nums mt-1.5 text-3xl font-light leading-none text-[var(--accent)] sm:text-4xl">
                {resumo.totalSimulados}
              </p>
            </div>

            <div className="p-5">
              <p className="galaxy-mono text-[var(--ink-3)]">Fixações enviadas</p>
              <p className="galaxy-display tabular-nums mt-1.5 text-3xl font-light leading-none text-[var(--ink)] sm:text-4xl">
                {resumo.totalFixacoes}
              </p>
            </div>
          </div>

          {!compacto && (
            <div className="grid grid-cols-1 divide-y divide-[var(--line)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              <div className="p-6">
                <h3 className="galaxy-mono flex items-center gap-2 text-[var(--ink-3)]">
                  <AlertTriangle className="h-3.5 w-3.5 text-[var(--warning)]" aria-hidden="true" />
                  Tópicos para reforçar
                </h3>
                {resumo.topicosCriticos.length === 0 ? (
                  <p className="mt-3 text-xs text-[var(--success)]">
                    Nenhum erro acumulado nos tópicos avaliados.
                  </p>
                ) : (
                  <ul className="mt-3 divide-y divide-[var(--line)]">
                    {resumo.topicosCriticos.map((item) => (
                      <li
                        key={`${item.courseId}-${item.topicTag}`}
                        className="galaxy-row flex items-center justify-between gap-3 py-2.5 text-xs"
                      >
                        <span className="truncate text-[var(--ink)]">{item.topicTag}</span>
                        <div className="flex shrink-0 items-center gap-2.5">
                          <span className="tabular-nums font-mono text-[var(--warning)]">
                            {item.erros}x
                          </span>
                          {item.secaoId && aoRevisarTopico && (
                            <button
                              type="button"
                              onClick={() => aoRevisarTopico(item.courseId, item.secaoId!)}
                              className="galaxy-btn-ghost px-2.5 py-1 text-[11px]"
                            >
                              Revisar
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="p-6">
                <h3 className="galaxy-mono text-[var(--ink-3)]">
                  Padrões de distratores (Cesgranrio)
                </h3>
                {resumo.tecnicasMaisFrequentes.length === 0 ? (
                  <p className="mt-3 text-xs text-[var(--success)]">
                    Nenhuma pegadinha de distrator registrada até o momento.
                  </p>
                ) : (
                  <ul className="mt-3 divide-y divide-[var(--line)]">
                    {resumo.tecnicasMaisFrequentes.map((item) => (
                      <li
                        key={item.tecnica}
                        className="galaxy-row flex items-center justify-between gap-2 py-2.5 text-xs"
                      >
                        <span className="text-[var(--ink)]">{item.tecnica}</span>
                        <span className="tabular-nums rounded-[2px] border border-[var(--line-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-2)]">
                          {item.quantidade}x
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
