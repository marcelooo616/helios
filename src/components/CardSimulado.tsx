import { CheckCircle2 } from 'lucide-react';
import type { CourseModule } from '../types/course';
import type { ResumoProgressoModulo } from '../hooks/useProgressoCurso';
import { QuizEngine } from './QuizEngine';

interface CardSimuladoProps {
  courseId: string;
  modulo: CourseModule;
  progressoModulo: ResumoProgressoModulo;
  aoConcluirSimulado: (moduloId: string) => void;
  aoSelecionarSecao: (secaoId: string) => void;
}

/**
 * Tela do Simulado Final do Módulo no padrão Galaxy (clean, hairline e sem excesso visual).
 */
export function CardSimulado({
  courseId,
  modulo,
  progressoModulo,
  aoConcluirSimulado,
  aoSelecionarSecao,
}: CardSimuladoProps) {
  const questoes = modulo.finalExam ?? [];
  const totalQuestoes = questoes.length;
  const qtdFaceis = questoes.filter((q) => q.difficulty === 'Fácil').length;
  const qtdMedias = questoes.filter((q) => q.difficulty === 'Média').length;
  const qtdDificeis = questoes.filter((q) => q.difficulty === 'Difícil').length;

  const tituloQuiz =
    totalQuestoes > 0
      ? `Simulado Final (${totalQuestoes} questões)`
      : 'Simulado Final (10 questões)';

  const textoDistribuicao =
    totalQuestoes > 0
      ? `${qtdFaceis} Fácil · ${qtdMedias} Média · ${qtdDificeis} Difícil`
      : '30% Fácil · 50% Média · 20% Difícil';

  return (
    <section aria-labelledby="titulo-simulado" className="galaxy-fade-up space-y-8">
      <header className="space-y-5">
        <div className="galaxy-plate">
          <span className="rn text-base">M{modulo.numero}</span>
          <span className="rule" />
          <span className="galaxy-mono text-[var(--ink-3)]">Simulado Final do Módulo</span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1
              id="titulo-simulado"
              className="galaxy-display text-3xl font-light leading-tight text-[var(--ink)] sm:text-5xl"
            >
              {modulo.titulo}
            </h1>
            <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-2)]">
              Avaliação consolidada no padrão Fundação Cesgranrio. O módulo alcança 100% de
              conclusão após o envio deste simulado.
            </p>
          </div>

          {progressoModulo.simuladoConcluido && (
            <span className="galaxy-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--success)]/40 px-3 py-1 text-[10px] text-[var(--success)]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Simulado enviado
            </span>
          )}
        </div>

        <div className="galaxy-card grid grid-cols-1 divide-y divide-[var(--line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-4">
            <p className="galaxy-mono text-[var(--ink-3)]">Seções lidas</p>
            <p className="galaxy-display tabular-nums mt-1 text-2xl font-light text-[var(--ink)]">
              {progressoModulo.secoesConcluidas}/{progressoModulo.totalSecoes}
            </p>
          </div>

          <div className="p-4">
            <p className="galaxy-mono text-[var(--ink-3)]">Progresso do módulo</p>
            <p className="galaxy-display tabular-nums mt-1 text-2xl font-light text-[var(--accent)]">
              {progressoModulo.percentual}%
            </p>
          </div>

          <div className="p-4">
            <p className="galaxy-mono text-[var(--ink-3)]">Distribuição</p>
            <p className="mt-2 font-mono text-xs text-[var(--ink-2)]">{textoDistribuicao}</p>
          </div>
        </div>
      </header>

      <QuizEngine
        courseId={courseId}
        quizId={`${modulo.id}-simulado-final`}
        modo="simulado"
        titulo={tituloQuiz}
        subtitulo="Marque as alternativas A–E e envie ao final para liberar o Raio-X e a análise de distratores."
        moduloId={modulo.id}
        questoes={questoes}
        secoesModulo={modulo.secoes}
        aoConcluirEnvio={() => aoConcluirSimulado(modulo.id)}
        aoRevisarSecao={aoSelecionarSecao}
      />
    </section>
  );
}
