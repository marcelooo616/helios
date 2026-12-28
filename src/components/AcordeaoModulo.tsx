import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, Circle, ClipboardCheck } from 'lucide-react';
import type { CourseModule, LessonSection } from '../types/course';
import type { ResumoProgressoModulo } from '../hooks/useProgressoCurso';
import { obterIdSimulado } from '../hooks/useNavegacaoCurso';

interface AcordeaoModuloProps {
  modulo: CourseModule;
  secoesVisiveis: LessonSection[];
  exibirSimulado: boolean;
  itemAtivoId: string;
  estaConcluida: (secaoId: string) => boolean;
  progressoModulo: ResumoProgressoModulo;
  forcarAberto: boolean;
  aoSelecionarItem: (id: string) => void;
}

/**
 * Acordeão minimalista de módulo no sistema Galaxy (ativo em ouro estelar, concluído em verde suave).
 */
export function AcordeaoModulo({
  modulo,
  secoesVisiveis,
  exibirSimulado,
  itemAtivoId,
  estaConcluida,
  progressoModulo,
  forcarAberto,
  aoSelecionarItem,
}: AcordeaoModuloProps) {
  const contemItemAtivo =
    modulo.secoes.some((secao) => secao.id === itemAtivoId) ||
    obterIdSimulado(modulo.id) === itemAtivoId;

  const [aberto, setAberto] = useState<boolean>(contemItemAtivo || modulo.numero === 1);

  useEffect(() => {
    if (forcarAberto || contemItemAtivo) {
      setAberto(true);
    }
  }, [forcarAberto, contemItemAtivo]);

  const simuladoId = obterIdSimulado(modulo.id);
  const simuladoAtivo = itemAtivoId === simuladoId;
  const possuiQuestoes = Boolean(modulo.finalExam && modulo.finalExam.length > 0);
  const qtdQuestoesSimulado =
    modulo.finalExam && modulo.finalExam.length > 0 ? modulo.finalExam.length : 10;
  const moduloCompleto = progressoModulo.percentual === 100;

  return (
    <section className="border-b border-[var(--line)] pb-2 last:border-b-0">
      <button
        type="button"
        onClick={() => setAberto((anterior) => !anterior)}
        aria-expanded={aberto}
        className="galaxy-row flex w-full items-start justify-between gap-2 rounded-[2px] px-2.5 py-2 text-left"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="galaxy-mono text-[10px] text-[var(--accent)]">
              Módulo {modulo.numero}
            </span>
            <span
              className={`tabular-nums font-mono text-[10px] ${
                moduloCompleto ? 'text-[var(--success)]' : 'text-[var(--ink-3)]'
              }`}
            >
              {progressoModulo.concluidas}/{progressoModulo.total}
            </span>
          </div>
          <p className="mt-0.5 truncate text-xs font-medium text-[var(--ink)]">{modulo.titulo}</p>
        </div>

        <ChevronDown
          className={`mt-1 h-3.5 w-3.5 shrink-0 text-[var(--ink-3)] transition-transform duration-200 ${
            aberto ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {aberto && (
        <ul className="mt-1 space-y-0.5 pl-1" role="list">
          {secoesVisiveis.map((secao) => {
            const concluida = estaConcluida(secao.id);
            const ativa = itemAtivoId === secao.id;

            return (
              <li key={secao.id}>
                <button
                  type="button"
                  onClick={() => aoSelecionarItem(secao.id)}
                  aria-current={ativa ? 'page' : undefined}
                  className={`galaxy-row group flex w-full items-start gap-2.5 rounded-[2px] px-2.5 py-2 text-left text-xs transition-colors ${
                    ativa
                      ? 'bg-[var(--accent)]/[0.1] text-[var(--ink)] shadow-[inset_2px_0_0_var(--accent)]'
                      : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  {concluida ? (
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--success)]"
                      aria-label="Seção concluída"
                    />
                  ) : (
                    <Circle
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        ativa ? 'text-[var(--accent)]' : 'text-[var(--line-2)]'
                      }`}
                      aria-label="Seção pendente"
                    />
                  )}

                  <span className="min-w-0 flex-1 leading-snug">
                    <span
                      className={`mr-1.5 font-mono text-[10px] ${
                        ativa ? 'text-[var(--accent)]' : 'text-[var(--ink-3)]'
                      }`}
                    >
                      {secao.numero}
                    </span>
                    <span className={ativa ? 'font-medium text-[var(--ink)]' : ''}>
                      {secao.titulo}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}

          {exibirSimulado && (
            <li className="pt-1">
              <button
                type="button"
                onClick={() => aoSelecionarItem(simuladoId)}
                aria-current={simuladoAtivo ? 'page' : undefined}
                className={`galaxy-row flex w-full items-center justify-between gap-2 rounded-[2px] px-2.5 py-2 text-left text-xs transition-colors ${
                  simuladoAtivo
                    ? 'bg-[var(--accent)]/[0.1] text-[var(--ink)] shadow-[inset_2px_0_0_var(--accent)]'
                    : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="flex min-w-0 items-start gap-2">
                  {progressoModulo.simuladoConcluido ? (
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--success)]"
                      aria-label="Simulado concluído"
                    />
                  ) : (
                    <ClipboardCheck
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        simuladoAtivo ? 'text-[var(--accent)]' : 'text-[var(--ink-3)]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span className="leading-snug font-medium">
                    Simulado Final ({qtdQuestoesSimulado}q)
                  </span>
                </span>

                {!possuiQuestoes && !progressoModulo.simuladoConcluido && (
                  <span className="galaxy-mono shrink-0 text-[9px] text-[var(--ink-3)]">
                    Em breve
                  </span>
                )}
              </button>
            </li>
          )}
        </ul>
      )}
    </section>
  );
}
