interface BarraProgressoProps {
  concluidas: number;
  total: number;
  percentual: number;
}

/**
 * Exibe a barra de progresso geral do curso com destaque em verde-esmeralda.
 */
export function BarraProgresso({ concluidas, total, percentual }: BarraProgressoProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-zinc-400">Progresso geral</span>
        <span className="font-mono font-medium text-emerald-400">
          {percentual}% ({concluidas}/{total})
        </span>
      </div>

      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800"
        role="progressbar"
        aria-valuenow={percentual}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progresso do curso: ${percentual}% concluído`}
      >
        <div
          className="h-full rounded-full bg-emerald-500 transition-[width] duration-300 ease-out"
          style={{ width: `${percentual}%` }}
        />
      </div>
    </div>
  );
}
