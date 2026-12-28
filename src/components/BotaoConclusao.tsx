import { CheckCircle2, Circle } from 'lucide-react';

interface BotaoConclusaoProps {
  concluida: boolean;
  aoAlternar: () => void;
}

/**
 * Controle limpo para marcar ou desmarcar a seção atual como concluída no padrão Galaxy.
 */
export function BotaoConclusao({ concluida, aoAlternar }: BotaoConclusaoProps) {
  return (
    <div className="galaxy-card mt-12 flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
      <div>
        <p className="text-sm font-medium text-[var(--ink)]">
          {concluida ? 'Seção concluída' : 'Finalizou a leitura desta seção?'}
        </p>
        <p className="mt-0.5 text-xs text-[var(--ink-2)]">
          {concluida
            ? 'Progresso salvo neste navegador.'
            : 'Registre a conclusão para atualizar seu avanço.'}
        </p>
      </div>

      <button
        type="button"
        onClick={aoAlternar}
        aria-pressed={concluida}
        className={
          concluida
            ? 'galaxy-btn-ghost shrink-0 border-[var(--success)]/45 px-5 py-2.5 text-xs text-[var(--success)]'
            : 'galaxy-btn-primary shrink-0 px-5 py-2.5 text-xs'
        }
      >
        {concluida ? (
          <>
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Seção concluída</span>
          </>
        ) : (
          <>
            <Circle className="h-4 w-4" aria-hidden="true" />
            <span>Marcar como concluída</span>
          </>
        )}
      </button>
    </div>
  );
}
