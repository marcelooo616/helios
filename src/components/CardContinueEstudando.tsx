import { ArrowRight, Play } from 'lucide-react';
import type { Course } from '../types/course';
import { CapaCurso } from './CapaCurso';

interface CardContinueEstudandoProps {
  curso: Course;
  moduloRotulo: string;
  itemRotulo: string;
  itemId: string;
  percentualCurso: number;
  iniciado: boolean;
  aoRetomar: (courseId: string, itemId: string) => void;
}

/**
 * Banner de retomada rápida no padrão Galaxy (cartão 2px translúcido + CTA pílula dourado).
 */
export function CardContinueEstudando({
  curso,
  moduloRotulo,
  itemRotulo,
  itemId,
  percentualCurso,
  iniciado,
  aoRetomar,
}: CardContinueEstudandoProps) {
  return (
    <section
      aria-labelledby="titulo-continue"
      className="galaxy-card galaxy-card-hover group relative overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 galaxy-mono text-[var(--ink-3)]">
                <span className="galaxy-star-dot" aria-hidden="true" />
                <span id="titulo-continue">
                  {iniciado ? 'Continue de onde parou' : 'Ponto de partida'}
                </span>
              </span>
              <span className="text-[var(--line-2)]">/</span>
              <span className="galaxy-mono text-[var(--accent)]">{curso.category}</span>
            </div>

            <h2 className="galaxy-display mt-3.5 text-3xl font-normal leading-[1.08] text-[var(--ink)] sm:text-[34px]">
              {curso.title}
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
              <span className="galaxy-mono text-[var(--ink-3)]">{moduloRotulo}</span>
              <span className="text-[var(--accent)]">→</span>
              <span className="font-medium text-[var(--ink)]">{itemRotulo}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-5 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full sm:max-w-[240px]">
              <div className="mb-2 flex items-baseline justify-between">
                <span className="galaxy-mono text-[var(--ink-3)]">Avanço na trilha</span>
                <span className="tabular-nums font-mono text-xs font-medium text-[var(--accent)]">
                  {percentualCurso}%
                </span>
              </div>
              <div className="h-[3px] w-full overflow-hidden bg-[var(--line)]">
                <div
                  className="h-full bg-[var(--accent)] transition-[width] duration-500"
                  style={{ width: `${percentualCurso}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => aoRetomar(curso.id, itemId)}
              className="galaxy-btn-primary group/btn shrink-0 px-6 py-3 text-xs"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>{iniciado ? 'Retomar leitura' : 'Iniciar curso'}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="border-t border-[var(--line)] lg:col-span-5 lg:border-t-0 lg:border-l">
          <CapaCurso
            src={curso.coverImage}
            alt={`Capa do curso ${curso.title}`}
            accentColor={curso.accentColor}
            alturaClasse="h-48 lg:h-full lg:min-h-[245px]"
          >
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
            <p className="galaxy-mono text-[#bdb7aa]">Padrão Fundação Cesgranrio</p>
          </CapaCurso>
        </div>
      </div>
    </section>
  );
}
