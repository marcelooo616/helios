import type { CesgranrioQuestion, OptionLetter } from '../types/course';
import { TextoEnunciado } from './TextoEnunciado';

interface QuestaoFormularioProps {
  numero: number;
  questao: CesgranrioQuestion;
  letraSelecionada?: OptionLetter;
  aoMarcar: (questaoId: string, letra: OptionLetter) => void;
}

/**
 * Cartão limpo de questão no modo formulário (sem revelar gabarito antes do envio) no padrão Galaxy.
 */
export function QuestaoFormulario({
  numero,
  questao,
  letraSelecionada,
  aoMarcar,
}: QuestaoFormularioProps) {
  return (
    <article className="galaxy-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
        <span className="galaxy-mono text-[var(--accent)]">Questão {numero}</span>
        <span className="galaxy-mono text-[10px] text-[var(--ink-3)]">{questao.topicTag}</span>
      </div>

      <TextoEnunciado
        texto={questao.statement}
        className="mt-4 text-sm font-normal leading-[1.7] text-[var(--ink)]"
      />

      <div className="mt-5 space-y-2" role="radiogroup" aria-label={`Questão ${numero}`}>
        {questao.options.map((opcao) => {
          const ativa = letraSelecionada === opcao.letter;
          return (
            <button
              key={opcao.letter}
              type="button"
              role="radio"
              aria-checked={ativa}
              onClick={() => aoMarcar(questao.id, opcao.letter)}
              className={`galaxy-row flex w-full items-start gap-3 rounded-[2px] border px-4 py-3 text-left text-sm transition-colors ${
                ativa
                  ? 'border-[var(--accent)] bg-[var(--accent)]/[0.1] text-[var(--ink)]'
                  : 'border-[var(--line)] bg-[var(--bg-2)]/50 text-[var(--ink-2)] hover:border-[var(--line-2)] hover:text-[var(--ink)]'
              }`}
            >
              <span
                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-medium transition-colors ${
                  ativa
                    ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                    : 'border-[var(--line-2)] text-[var(--ink-3)]'
                }`}
              >
                {opcao.letter}
              </span>
              <span className="leading-relaxed">{opcao.text}</span>
            </button>
          );
        })}
      </div>
    </article>
  );
}
