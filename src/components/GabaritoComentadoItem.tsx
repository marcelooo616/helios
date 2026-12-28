import { BookOpen, CheckCircle2, XCircle } from 'lucide-react';
import type { Difficulty } from '../types/course';
import type { DetalheQuestaoCorrigida } from '../types/quiz';
import { TextoEnunciado } from './TextoEnunciado';

interface GabaritoComentadoItemProps {
  numero: number;
  detalhe: DetalheQuestaoCorrigida;
}

const ESTILO_DIFICULDADE: Record<Difficulty, string> = {
  Fácil: 'border-[var(--success)]/40 text-[var(--success)]',
  Média: 'border-[var(--warning)]/40 text-[var(--warning)]',
  Difícil: 'border-[var(--accent)]/50 text-[var(--accent)]',
};

/**
 * Correção comentada de questão adaptada aos modos dark e light no padrão Galaxy.
 */
export function GabaritoComentadoItem({ numero, detalhe }: GabaritoComentadoItemProps) {
  const { questao, letraMarcada, acertou } = detalhe;
  const opcaoCorreta = questao.options.find((opt) => opt.letter === questao.correctLetter);
  const distratores = questao.options.filter((opt) => opt.letter !== questao.correctLetter);

  return (
    <article className="galaxy-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="galaxy-mono text-[var(--ink)]">Questão {numero}</span>
          <span className="rounded-[2px] border border-[var(--line)] bg-[var(--bg-2)]/60 px-2 py-0.5 text-[11px] text-[var(--ink-2)]">
            {questao.topicTag}
          </span>
          <span
            className={`rounded-[2px] border px-2 py-0.5 font-mono text-[11px] ${
              ESTILO_DIFICULDADE[questao.difficulty]
            }`}
          >
            {questao.difficulty}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-[2px] border border-[var(--line)] bg-[var(--bg-2)]/60 px-2 py-0.5 font-mono text-[11px] text-[var(--ink)]">
            Gabarito: {questao.correctLetter}
          </span>

          {acertou ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--success)]/40 px-2.5 py-0.5 text-[11px] font-medium text-[var(--success)]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Acertou
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--destructive)]/40 px-2.5 py-0.5 text-[11px] font-medium text-[var(--destructive)]">
              <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Errou (Marcou {letraMarcada})
            </span>
          )}
        </div>
      </div>

      <TextoEnunciado texto={questao.statement} className="mt-4 text-sm font-normal" />

      <div className="mt-4 rounded-[2px] border border-[var(--success)]/35 border-l-[3px] border-l-[var(--success)] bg-[var(--success)]/[0.07] p-4">
        <div className="galaxy-mono flex items-center gap-2 text-[var(--success)]">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Fundamentação — Alternativa {questao.correctLetter}</span>
        </div>
        {opcaoCorreta && (
          <p className="mt-1.5 text-xs font-medium text-[var(--ink)]">{opcaoCorreta.text}</p>
        )}
        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-2)]">{questao.justification}</p>
      </div>

      <div className="mt-4 space-y-2">
        <p className="galaxy-mono text-[var(--ink-3)]">
          Análise dos distratores (alternativas incorretas)
        </p>

        {distratores.map((opcao) => {
          const marcadaPeloAluno = !acertou && opcao.letter === letraMarcada;
          return (
            <div
              key={opcao.letter}
              className={`rounded-[2px] border px-3.5 py-3 text-xs ${
                marcadaPeloAluno
                  ? 'border-[var(--destructive)]/45 bg-[var(--destructive)]/[0.08]'
                  : 'border-[var(--line)] bg-[var(--bg-2)]/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-[var(--ink)]">({opcao.letter})</span>
                  {opcao.distractorTechnique && (
                    <span className="rounded-[2px] border border-[var(--line-2)] px-2 py-0.5 text-[10px] font-medium text-[var(--warning)]">
                      {opcao.distractorTechnique}
                    </span>
                  )}
                </div>

                {marcadaPeloAluno && (
                  <span className="rounded-full border border-[var(--destructive)]/40 px-2 py-0.5 text-[10px] font-medium text-[var(--destructive)]">
                    Sua escolha
                  </span>
                )}
              </div>

              <p className="mt-1.5 text-[var(--ink)]">{opcao.text}</p>
              {opcao.errorExplanation && (
                <p className="mt-1.5 leading-relaxed text-[var(--ink-2)]">
                  <strong className="font-medium text-[var(--ink)]">Erro: </strong>
                  {opcao.errorExplanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
}
