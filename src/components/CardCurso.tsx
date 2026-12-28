import { ArrowUpRight } from 'lucide-react';
import type { Course } from '../types/course';
import type { EstatisticasCurso } from '../data/courses';
import { CapaCurso } from './CapaCurso';

interface CardCursoProps {
  curso: Course;
  estatisticas: EstatisticasCurso;
  concluidas: number;
  percentual: number;
  aoAbrirCurso: (courseId: string) => void;
}

/**
 * Card de curso no sistema Galaxy (cantos secos 2px, tipografia Cormorant + JetBrains Mono).
 */
export function CardCurso({
  curso,
  estatisticas,
  concluidas,
  percentual,
  aoAbrirCurso,
}: CardCursoProps) {
  const iniciado = concluidas > 0;

  return (
    <article className="galaxy-card galaxy-card-hover group flex flex-col overflow-hidden">
      <CapaCurso
        src={curso.coverImage}
        alt={`Capa do curso ${curso.title}`}
        accentColor={curso.accentColor}
        alturaClasse="h-48"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {curso.tags.map((tag) => (
              <span
                key={tag}
                className="galaxy-mono rounded-[2px] border border-[#ece6d638] bg-[#06070d]/75 px-2 py-0.5 text-[#ece6d6] backdrop-blur-md"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="tabular-nums rounded-[2px] border border-[#e9c47e66] bg-[#06070d]/80 px-2 py-0.5 font-mono text-[10px] font-medium text-[#e9c47e] backdrop-blur-md">
            {percentual}%
          </span>
        </div>

        <span className="galaxy-mono text-[#bdb7aa]">{curso.category}</span>
      </CapaCurso>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="galaxy-display text-2xl font-medium leading-[1.12] text-[var(--ink)]">
            {curso.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-2)]">{curso.subtitle}</p>

          <div className="mt-5 grid grid-cols-3 divide-x divide-[var(--line)] border-y border-[var(--line)] py-3">
            <div className="pr-3">
              <p className="galaxy-mono text-[var(--ink-3)]">Módulos</p>
              <p className="galaxy-display tabular-nums mt-0.5 text-2xl font-normal leading-none text-[var(--ink)]">
                {estatisticas.totalModulos}
              </p>
            </div>
            <div className="px-3">
              <p className="galaxy-mono text-[var(--ink-3)]">Seções</p>
              <p className="galaxy-display tabular-nums mt-0.5 text-2xl font-normal leading-none text-[var(--ink)]">
                {estatisticas.totalSecoes}
              </p>
            </div>
            <div className="pl-3">
              <p className="galaxy-mono text-[var(--ink-3)]">Questões</p>
              <p className="galaxy-display tabular-nums mt-0.5 text-2xl font-normal leading-none text-[var(--accent)]">
                {estatisticas.totalQuestoes}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[11px]">
              <span className="font-mono text-[var(--ink-3)]">
                {concluidas}/{estatisticas.totalEtapas} etapas concluídas
              </span>
              <span className="tabular-nums font-mono font-medium text-[var(--accent)]">
                {percentual}%
              </span>
            </div>
            <div className="h-[3px] w-full overflow-hidden bg-[var(--line)]">
              <div
                className="h-full bg-[var(--accent)] transition-[width] duration-500"
                style={{ width: `${percentual}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => aoAbrirCurso(curso.id)}
            className="galaxy-btn-ghost group/cta w-full justify-between px-5 py-2.5 text-xs"
          >
            <span>{iniciado ? 'Continuar curso' : 'Iniciar curso'}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
