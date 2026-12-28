import { useEffect, useState } from 'react';
import { Check, ChevronDown, NotebookPen } from 'lucide-react';
import { obterAnotacaoSecao, salvarAnotacaoSecao } from '../services/engajamentoUsuario';

interface BlocoAnotacoesSecaoProps {
  courseId: string;
  secaoId: string;
  secaoNumero: string;
  secaoTitulo: string;
}

/**
 * Bloco retrátil discreto de anotações pessoais por seção com salvamento automático
 * vinculado à conta logada.
 */
export function BlocoAnotacoesSecao({
  courseId,
  secaoId,
  secaoNumero,
  secaoTitulo,
}: BlocoAnotacoesSecaoProps) {
  const [texto, setTexto] = useState(() => obterAnotacaoSecao(courseId, secaoId));
  const [aberto, setAberto] = useState(() => obterAnotacaoSecao(courseId, secaoId).length > 0);
  const [salvoAgora, setSalvoAgora] = useState(false);

  useEffect(() => {
    const carregado = obterAnotacaoSecao(courseId, secaoId);
    setTexto(carregado);
    setAberto(carregado.length > 0);
    setSalvoAgora(false);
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
        <div className="border-t border-[var(--line)] p-4">
          <label htmlFor={`anotacao-${secaoId}`} className="sr-only">
            Anotações pessoais da seção {secaoNumero}
          </label>
          <textarea
            id={`anotacao-${secaoId}`}
            rows={4}
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Registre resumos, macetes de prova ou dúvidas para revisar depois no seu Perfil..."
            className="w-full resize-y rounded-[2px] border border-[var(--line)] bg-[var(--bg-2)]/60 p-3 text-xs leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--accent)]"
          />
        </div>
      )}
    </section>
  );
}
