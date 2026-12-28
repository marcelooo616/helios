import type { Course } from '../types/course';

interface SeletorCursosRotinaProps {
  cursos: Course[];
  cursosIncluidos: string[];
  modulosIncluidos: string[];
  aoAlternarCurso: (courseId: string) => void;
  aoAlternarModulo: (moduloId: string) => void;
}

/**
 * Seletor de cursos e módulos incluídos no configurador de rotina no padrão Galaxy.
 */
export function SeletorCursosRotina({
  cursos,
  cursosIncluidos,
  modulosIncluidos,
  aoAlternarCurso,
  aoAlternarModulo,
}: SeletorCursosRotinaProps) {
  const cursosAtivos = cursos.filter((c) => cursosIncluidos.includes(c.id));

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <span className="galaxy-mono block text-[var(--ink-3)]">Cursos incluídos</span>
        <div className="space-y-1.5">
          {cursos.map((curso) => (
            <label
              key={curso.id}
              className="galaxy-row flex cursor-pointer items-center justify-between gap-3 rounded-[2px] border border-[var(--line)] bg-[var(--bg-2)]/60 px-3.5 py-2.5 text-xs"
            >
              <span className="flex items-center gap-2.5 font-medium text-[var(--ink)]">
                <input
                  type="checkbox"
                  checked={cursosIncluidos.includes(curso.id)}
                  onChange={() => aoAlternarCurso(curso.id)}
                  className="h-3.5 w-3.5 accent-[var(--accent)]"
                />
                <span>{curso.title}</span>
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-3)]">
                {curso.modules.length} módulos
              </span>
            </label>
          ))}
        </div>
      </div>

      {cursosAtivos.length > 0 && (
        <div className="space-y-2">
          <span className="galaxy-mono block text-[var(--ink-3)]">Módulos incluídos</span>
          <div className="max-h-52 space-y-1.5 overflow-y-auto pr-1">
            {cursosAtivos.flatMap((curso) =>
              curso.modules.map((modulo) => (
                <label
                  key={modulo.id}
                  className="galaxy-row flex cursor-pointer items-center justify-between gap-3 rounded-[2px] border border-[var(--line)] bg-[var(--bg-2)]/60 px-3.5 py-2 text-xs"
                >
                  <span className="flex items-center gap-2.5 text-[var(--ink)]">
                    <input
                      type="checkbox"
                      checked={modulosIncluidos.includes(modulo.id)}
                      onChange={() => aoAlternarModulo(modulo.id)}
                      className="h-3.5 w-3.5 accent-[var(--accent)]"
                    />
                    <span>
                      Módulo {modulo.numero}: {modulo.titulo}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-[var(--ink-3)]">
                    {modulo.secoes.length} seções + simulado
                  </span>
                </label>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
