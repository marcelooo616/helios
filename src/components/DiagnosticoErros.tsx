import { AlertTriangle, ArrowUpRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { formatarResumoPadraoErro } from '../services/analiseRaioX';
import type { DiagnosticoTecnica, DiagnosticoTopico } from '../types/quiz';

interface DiagnosticoErrosProps {
  erros: number;
  diagnosticoTopicos: DiagnosticoTopico[];
  diagnosticoTecnicas: DiagnosticoTecnica[];
  aoRevisarSecao: (secaoId: string) => void;
}

/**
 * Agrupa e exibe erros por tópico e técnica de distrator no padrão Galaxy (dark e light).
 */
export function DiagnosticoErros({
  erros,
  diagnosticoTopicos,
  diagnosticoTecnicas,
  aoRevisarSecao,
}: DiagnosticoErrosProps) {
  if (erros === 0) {
    return (
      <section
        aria-label="Diagnóstico de erros"
        className="galaxy-card border-[var(--success)]/35 bg-[var(--success)]/[0.07] p-5"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--success)]" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-semibold text-[var(--ink)]">
              Nenhum erro registrado nesta bateria
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">
              Você neutralizou todos os distratores da banca Cesgranrio neste bloco.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Diagnóstico de erros e o que reforçar"
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
    >
      <div className="galaxy-card p-5">
        <div className="galaxy-mono flex items-center gap-2 text-[var(--warning)]">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>O que reforçar por tópico</span>
        </div>

        <ul className="mt-4 space-y-2.5" role="list">
          {diagnosticoTopicos.map((item) => (
            <li
              key={item.topicTag}
              className="flex items-center justify-between gap-3 rounded-[2px] border border-[var(--line)] bg-[var(--bg-2)]/60 px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[var(--ink)]">{item.topicTag}</p>
                <p className="tabular-nums mt-0.5 font-mono text-[11px] text-[var(--destructive)]">
                  {item.erros} {item.erros === 1 ? 'erro' : 'erros'}
                </p>
              </div>

              {item.secaoId && (
                <button
                  type="button"
                  onClick={() => aoRevisarSecao(item.secaoId!)}
                  title={item.secaoRotulo ?? 'Revisar seção correspondente'}
                  className="galaxy-btn-ghost shrink-0 px-3 py-1 text-[11px]"
                >
                  <span>Revisar</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="galaxy-card p-5">
        <div className="galaxy-mono flex items-center gap-2 text-[var(--destructive)]">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Padrão de erro nos distratores</span>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[var(--ink-2)]">
          {formatarResumoPadraoErro(diagnosticoTecnicas)}
        </p>

        {diagnosticoTecnicas.length > 0 && (
          <ul className="mt-3 space-y-2" role="list">
            {diagnosticoTecnicas.map((item) => (
              <li
                key={item.tecnica}
                className="flex items-center justify-between gap-2 rounded-[2px] border border-[var(--line)] bg-[var(--bg-2)]/60 px-3.5 py-2 text-xs"
              >
                <span className="font-medium text-[var(--ink)]">{item.tecnica}</span>
                <span className="tabular-nums rounded-[2px] border border-[var(--destructive)]/40 px-2 py-0.5 font-mono text-[11px] text-[var(--destructive)]">
                  {item.quantidade}x
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
