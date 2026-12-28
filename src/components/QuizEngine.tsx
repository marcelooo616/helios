import { useEffect, useMemo, useRef, useState } from 'react';
import { ClipboardCheck, History, Send } from 'lucide-react';
import { calcularRaioX, embaralharQuestoes } from '../services/analiseRaioX';
import {
  montarTentativaQuiz,
  obterTentativasPorQuiz,
  salvarTentativaQuiz,
} from '../services/armazenamentoQuiz';
import type { CesgranrioQuestion, LessonSection, OptionLetter } from '../types/course';
import type { ModoQuiz, RelatorioRaioX, TentativaQuiz } from '../types/quiz';
import { QuestaoFormulario } from './QuestaoFormulario';
import { QuizXRayReport } from './QuizXRayReport';

interface QuizEngineProps {
  courseId: string;
  quizId: string;
  modo: ModoQuiz;
  titulo: string;
  subtitulo: string;
  moduloId: string;
  secaoId?: string;
  questoes: CesgranrioQuestion[];
  secoesModulo: LessonSection[];
  aoConcluirEnvio?: (tentativa: TentativaQuiz) => void;
  aoRevisarSecao: (secaoId: string) => void;
}

/**
 * Motor reutilizável de questões Cesgranrio no padrão Galaxy (sem spoiler antes do envio).
 */
export function QuizEngine({
  courseId,
  quizId,
  modo,
  titulo,
  subtitulo,
  moduloId,
  secaoId,
  questoes,
  secoesModulo,
  aoConcluirEnvio,
  aoRevisarSecao,
}: QuizEngineProps) {
  const topoRef = useRef<HTMLElement>(null);
  const [questoesAtivas, setQuestoesAtivas] = useState<CesgranrioQuestion[]>(questoes);
  const [respostas, setRespostas] = useState<Record<string, OptionLetter>>({});
  const [relatorio, setRelatorio] = useState<RelatorioRaioX | null>(null);
  const [historico, setHistorico] = useState<TentativaQuiz[]>(() =>
    obterTentativasPorQuiz(quizId, courseId)
  );

  useEffect(() => {
    setQuestoesAtivas(questoes);
    setRespostas({});
    setRelatorio(null);
    setHistorico(obterTentativasPorQuiz(quizId, courseId));
  }, [courseId, quizId, questoes]);

  const totalRespondidas = useMemo(
    () => questoesAtivas.filter((q) => respostas[q.id] !== undefined).length,
    [questoesAtivas, respostas]
  );

  const todasRespondidas =
    questoesAtivas.length > 0 && totalRespondidas === questoesAtivas.length;

  const marcarAlternativa = (questaoId: string, letra: OptionLetter) => {
    setRespostas((anterior) => ({ ...anterior, [questaoId]: letra }));
  };

  const enviarRespostas = () => {
    if (!todasRespondidas) return;

    const raioX = calcularRaioX(questoesAtivas, respostas, secoesModulo);
    const tentativa = montarTentativaQuiz({
      courseId,
      quizId,
      modo,
      moduloId,
      secaoId,
      respostas,
      raioX,
    });

    setHistorico(salvarTentativaQuiz(tentativa));
    setRelatorio(raioX);
    aoConcluirEnvio?.(tentativa);
    topoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const abrirUltimoRaioX = () => {
    const ultima = historico[0];
    if (!ultima) return;
    setRespostas(ultima.respostas);
    setRelatorio(calcularRaioX(questoesAtivas, ultima.respostas, secoesModulo));
  };

  const refazerSimulado = () => {
    setQuestoesAtivas((atuais) => embaralharQuestoes(atuais));
    setRespostas({});
    setRelatorio(null);
    topoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (questoes.length === 0) {
    return (
      <section ref={topoRef} aria-label={titulo} className="galaxy-card mt-12 p-6">
        <div className="galaxy-mono inline-flex items-center gap-2 text-[var(--accent)]">
          <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Padrão Fundação Cesgranrio</span>
        </div>
        <h2 className="galaxy-display mt-2 text-2xl font-medium text-[var(--ink)]">{titulo}</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-2)]">{subtitulo}</p>
      </section>
    );
  }

  return (
    <section ref={topoRef} aria-label={titulo} className="mt-14 space-y-6">
      <div className="space-y-4">
        <div className="galaxy-plate">
          <span className="rn text-base">Q</span>
          <span className="rule" />
          <span className="galaxy-mono text-[var(--ink-3)]">
            Padrão Cesgranrio · {questoesAtivas.length}{' '}
            {questoesAtivas.length === 1 ? 'questão' : 'questões'}
          </span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="galaxy-display text-3xl font-light text-[var(--ink)]">{titulo}</h2>
            <p className="mt-1 text-xs text-[var(--ink-2)]">{subtitulo}</p>
          </div>

          {historico.length > 0 && !relatorio && (
            <button
              type="button"
              onClick={abrirUltimoRaioX}
              className="galaxy-btn-ghost px-4 py-1.5 text-xs"
            >
              <History className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span className="tabular-nums">Último Raio-X ({historico[0].percentual}%)</span>
            </button>
          )}
        </div>
      </div>

      {relatorio ? (
        <QuizXRayReport
          titulo={titulo}
          relatorio={relatorio}
          aoRefazer={refazerSimulado}
          aoRevisarSecao={aoRevisarSecao}
        />
      ) : (
        <div className="space-y-5">
          {questoesAtivas.map((questao, idx) => (
            <QuestaoFormulario
              key={questao.id}
              numero={idx + 1}
              questao={questao}
              letraSelecionada={respostas[questao.id]}
              aoMarcar={marcarAlternativa}
            />
          ))}

          <div className="galaxy-card flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
            <div className="text-xs text-[var(--ink-2)]">
              <span className="tabular-nums font-mono font-medium text-[var(--accent)]">
                {totalRespondidas}/{questoesAtivas.length}
              </span>{' '}
              respondidas · Gabarito liberado após o envio
            </div>

            <button
              type="button"
              onClick={enviarRespostas}
              disabled={!todasRespondidas}
              className="galaxy-btn-primary shrink-0 px-6 py-2.5 text-xs disabled:pointer-events-none disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enviar e Gerar Raio-X</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
