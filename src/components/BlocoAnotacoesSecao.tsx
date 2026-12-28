import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  KeyRound,
  Loader2,
  NotebookPen,
  PenLine,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import type { FeedbackIAAnotacao } from '../types/auth';
import { solicitarAvaliacaoGemini } from '../services/avaliadorAnotacao';
import {
  obterAnotacaoSecao,
  obterFeedbackAnotacaoSecao,
  salvarAnotacaoSecao,
  salvarFeedbackAnotacaoSecao,
} from '../services/engajamentoUsuario';

interface BlocoAnotacoesSecaoProps {
  courseId: string;
  secaoId: string;
  secaoNumero: string;
  secaoTitulo: string;
  conteudoSecao: string;
  aoNotificar?: (tipo: 'sucesso' | 'erro' | 'info', titulo: string, descricao?: string) => void;
  aoAbrirConfiguracoesIA?: () => void;
}

interface AvisoChaveIAState {
  codigo: 'CHAVE_NAO_CONFIGURADA' | 'CHAVE_GEMINI_INVALIDA' | 'CHAVE_IA_INVALIDA';
  mensagem: string;
}

function estiloBadgeNota(nota: number): string {
  if (nota >= 8) {
    return 'border-[var(--success)]/45 bg-[var(--success)]/12 text-[var(--success)]';
  }
  if (nota >= 5) {
    return 'border-[var(--warning)]/45 bg-[var(--warning)]/12 text-[var(--warning)]';
  }
  return 'border-[var(--destructive)]/45 bg-[var(--destructive)]/12 text-[var(--destructive)]';
}

/**
 * Bloco retrátil de anotações pessoais com salvamento automático no Supabase
 * e avaliação didática sob demanda via Google Gemini (Serverless Function).
 */
export function BlocoAnotacoesSecao({
  courseId,
  secaoId,
  secaoNumero,
  secaoTitulo,
  conteudoSecao,
  aoNotificar,
  aoAbrirConfiguracoesIA,
}: BlocoAnotacoesSecaoProps) {
  const [texto, setTexto] = useState(() => obterAnotacaoSecao(courseId, secaoId));
  const [feedback, setFeedback] = useState<FeedbackIAAnotacao | null>(() =>
    obterFeedbackAnotacaoSecao(courseId, secaoId)
  );
  const [aberto, setAberto] = useState(
    () =>
      obterAnotacaoSecao(courseId, secaoId).length > 0 ||
      Boolean(obterFeedbackAnotacaoSecao(courseId, secaoId))
  );
  const [salvoAgora, setSalvoAgora] = useState(false);
  const [avaliando, setAvaliando] = useState(false);
  const [avisoChaveIA, setAvisoChaveIA] = useState<AvisoChaveIAState | null>(null);

  useEffect(() => {
    const carregado = obterAnotacaoSecao(courseId, secaoId);
    const fbCarregado = obterFeedbackAnotacaoSecao(courseId, secaoId);
    setTexto(carregado);
    setFeedback(fbCarregado);
    setAberto(carregado.length > 0 || Boolean(fbCarregado));
    setSalvoAgora(false);
    setAvaliando(false);
    setAvisoChaveIA(null);
  }, [courseId, secaoId]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const atualSalvo = obterAnotacaoSecao(courseId, secaoId);
      if (atualSalvo !== texto) {
        salvarAnotacaoSecao({ courseId, secaoId, secaoNumero, secaoTitulo, texto });
        setSalvoAgora(true);
        window.setTimeout(() => setSalvoAgora(false), 1800);
      }
    }, 450);

    return () => window.clearTimeout(timer);
  }, [texto, courseId, secaoId, secaoNumero, secaoTitulo]);

  const avaliarComGemini = async () => {
    const anotacaoLimpa = texto.trim();
    if (anotacaoLimpa.length < 20) {
      aoNotificar?.(
        'info',
        'Anotação muito curta',
        'Escreva pelo menos 20 caracteres para o Gemini conseguir avaliar.'
      );
      return;
    }

    setAvaliando(true);
    setAvisoChaveIA(null);
    try {
      const resultado = await solicitarAvaliacaoGemini({
        tituloSecao: `Seção ${secaoNumero} — ${secaoTitulo}`,
        conteudoSecao,
        anotacaoUsuario: anotacaoLimpa,
      });

      if (!resultado.ok || !resultado.feedback) {
        if (
          resultado.codigo === 'CHAVE_NAO_CONFIGURADA' ||
          resultado.codigo === 'CHAVE_GEMINI_INVALIDA' ||
          resultado.codigo === 'CHAVE_IA_INVALIDA'
        ) {
          setAvisoChaveIA({
            codigo: resultado.codigo,
            mensagem:
              resultado.erro ??
              'Cadastre ou atualize sua chave pessoal de IA (Gemini, Groq, OpenAI, Claude ou OpenRouter) nas configurações da conta para avaliar anotações.',
          });
        }
        aoNotificar?.('erro', 'Falha na avaliação', resultado.erro);
        return;
      }

      setFeedback(resultado.feedback);
      await salvarFeedbackAnotacaoSecao({
        courseId,
        secaoId,
        secaoNumero,
        secaoTitulo,
        texto,
        feedbackIa: resultado.feedback,
      });
      aoNotificar?.(
        'sucesso',
        `Anotação avaliada (${resultado.feedback.nota.toFixed(1)}/10)`,
        'Feedback salvo automaticamente na sua conta.'
      );
    } finally {
      setAvaliando(false);
    }
  };

  const podeAvaliar = texto.trim().length >= 20 && !avaliando;

  return (
    <section className="galaxy-card mt-10 overflow-hidden">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        className="galaxy-row flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left"
      >
        <div className="flex items-center gap-2.5">
          <NotebookPen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span className="text-xs font-medium text-[var(--ink)]">
            Minhas anotações desta seção
          </span>
          {texto.trim().length > 0 && !aberto && (
            <span className="galaxy-mono text-[9px] text-[var(--accent)]">· possui notas</span>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {salvoAgora && (
            <span className="galaxy-mono inline-flex items-center gap-1 text-[9px] text-[var(--success)]">
              <Check className="h-3 w-3" aria-hidden="true" />
              Salvo
            </span>
          )}
          <ChevronDown
            className={`h-4 w-4 text-[var(--ink-3)] transition-transform duration-200 ${
              aberto ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </div>
      </button>

      {aberto && (
        <div className="space-y-4 border-t border-[var(--line)] p-4 sm:p-5">
          <div>
            <label htmlFor={`anotacao-${secaoId}`} className="sr-only">
              Anotações pessoais da seção {secaoNumero}
            </label>
            <textarea
              id={`anotacao-${secaoId}`}
              rows={4}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              onBlur={() => {
                if (obterAnotacaoSecao(courseId, secaoId) !== texto) {
                  salvarAnotacaoSecao({ courseId, secaoId, secaoNumero, secaoTitulo, texto });
                  setSalvoAgora(true);
                  window.setTimeout(() => setSalvoAgora(false), 1800);
                }
              }}
              placeholder="Escreva com suas palavras o resumo técnico desta seção (mínimo 20 caracteres para avaliação com IA)..."
              className="w-full resize-y rounded-[2px] border border-[var(--line)] bg-[var(--bg-2)]/60 p-3 text-xs leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--accent)]"
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[10px] text-[var(--ink-3)]">
                {texto.trim().length < 20
                  ? `Escreva mais ${20 - texto.trim().length} caracteres para liberar a avaliação`
                  : 'Salvo automaticamente na nuvem'}
              </span>

              <button
                type="button"
                onClick={avaliarComGemini}
                disabled={!podeAvaliar}
                className="galaxy-btn-primary px-4 py-2 text-xs disabled:pointer-events-none disabled:opacity-45"
              >
                {avaliando ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    <span>Analisando sua anotação...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{feedback ? 'Reavaliar com IA' : 'Avaliar com IA'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {avisoChaveIA && !avaliando && (
            <div
              role="status"
              className="relative rounded-[2px] border border-[var(--accent)]/40 border-l-[3px] border-l-[var(--accent)] bg-[var(--accent)]/[0.07] p-4"
            >
              <button
                type="button"
                onClick={() => setAvisoChaveIA(null)}
                aria-label="Fechar aviso de chave Gemini"
                className="absolute right-2.5 top-2.5 rounded-[2px] p-1 text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <div className="flex flex-col gap-3 pr-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2.5">
                  <KeyRound
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="galaxy-mono text-[10px] text-[var(--accent)]">
                      {avisoChaveIA.codigo === 'CHAVE_GEMINI_INVALIDA' ||
                      avisoChaveIA.codigo === 'CHAVE_IA_INVALIDA'
                        ? 'Chave de IA inválida ou revogada'
                        : 'Chave pessoal de IA necessária'}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--ink)]">
                      {avisoChaveIA.mensagem}
                    </p>
                  </div>
                </div>

                {aoAbrirConfiguracoesIA && (
                  <button
                    type="button"
                    onClick={aoAbrirConfiguracoesIA}
                    className="galaxy-btn-primary shrink-0 px-4 py-2 text-xs"
                  >
                    <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Configurar minha chave de IA</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {avaliando && (
            <div className="flex items-center gap-3 rounded-[2px] border border-[var(--accent)]/35 bg-[var(--accent)]/[0.06] px-4 py-3 text-xs text-[var(--ink-2)]">
              <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[var(--accent)]" aria-hidden="true" />
              <span>
                Analisando sua anotação com foco técnico e padrão Cesgranrio...
              </span>
            </div>
          )}

          {feedback && !avaliando && (
            <div className="space-y-4 rounded-[2px] border border-[var(--line-2)] bg-[var(--bg-2)]/70 p-4 sm:p-5">
              {/* Cabeçalho do Feedback com Nota */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--line)] pb-3.5">
                <div className="min-w-0 flex-1">
                  <p className="galaxy-mono inline-flex items-center gap-1.5 text-[10px] text-[var(--accent)]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>Avaliação por IA · Padrão Cesgranrio</span>
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink)]">
                    {feedback.resumoGeral}
                  </p>
                </div>

                <span
                  className={`tabular-nums inline-flex shrink-0 items-baseline gap-1 rounded-[2px] border px-3 py-1.5 font-mono text-sm font-semibold ${estiloBadgeNota(
                    feedback.nota
                  )}`}
                >
                  <span>{feedback.nota.toFixed(1)}</span>
                  <span className="text-[10px] opacity-75">/10</span>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Pontos Fortes */}
                {feedback.pontosFortes.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="galaxy-mono flex items-center gap-1.5 text-[10px] text-[var(--success)]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pontos fortes</span>
                    </h4>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--ink-2)]">
                      {feedback.pontosFortes.map((ponto, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--success)]" />
                          <span>{ponto}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* O que faltou / Ajustar */}
                {feedback.lacunasTecnicas.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="galaxy-mono flex items-center gap-1.5 text-[10px] text-[var(--warning)]">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>O que faltou / Ajustar</span>
                    </h4>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--ink-2)]">
                      {feedback.lacunasTecnicas.map((lacuna, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--warning)]" />
                          <span>{lacuna}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Escrita */}
              {feedback.ajustesEscrita.length > 0 && (
                <div className="space-y-1.5 border-t border-[var(--line)] pt-3">
                  <h4 className="galaxy-mono flex items-center gap-1.5 text-[10px] text-[var(--ink-3)]">
                    <PenLine className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>Escrita</span>
                  </h4>
                  <ul className="space-y-1 text-xs leading-relaxed text-[var(--ink-2)]">
                    {feedback.ajustesEscrita.map((ajuste, idx) => (
                      <li key={idx}>· {ajuste}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Dica de Prova */}
              {feedback.dicaProva && (
                <div className="rounded-[2px] border border-[var(--accent)]/35 border-l-[3px] border-l-[var(--accent)] bg-[var(--accent)]/[0.07] p-3.5">
                  <h4 className="galaxy-mono flex items-center gap-1.5 text-[10px] text-[var(--accent)]">
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Dica de prova (Cesgranrio)</span>
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]">
                    {feedback.dicaProva}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
