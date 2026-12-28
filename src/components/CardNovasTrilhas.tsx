import { FUTURAS_TRILHAS } from '../data/courses';
import { CapaCurso } from './CapaCurso';

const LETRAS_GREGAS = ['α', 'β', 'γ', 'δ'];

/**
 * Card de roadmap de futuras trilhas no estilo observatório astronômico Galaxy (letras gregas + hairline).
 */
export function CardNovasTrilhas() {
  return (
    <article className="galaxy-card flex flex-col overflow-hidden border-dashed border-[var(--line-2)]">
      <CapaCurso
        src="/images/capa-futuras-trilhas.svg"
        alt="Ilustração de futuras trilhas da plataforma"
        accentColor="emerald"
        alturaClasse="h-48"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="galaxy-mono rounded-[2px] border border-[#e9c47e55] bg-[#06070d]/80 px-2.5 py-0.5 text-[#e9c47e] backdrop-blur-md">
            Roadmap Multi-Cursos
          </span>
          <span className="galaxy-mono text-[#bdb7aa]">Arquitetura Escalável</span>
        </div>

        <span className="galaxy-mono text-[#bdb7aa]">Novas constelações em preparação</span>
      </CapaCurso>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="galaxy-display text-2xl font-medium leading-[1.12] text-[var(--ink)]">
            Novas trilhas <em className="font-normal text-[var(--accent)]">em breve</em>
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-2)]">
            A plataforma já suporta múltiplos cursos independentes com progresso, Raio-X e
            cronograma unificados.
          </p>

          <ul className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {FUTURAS_TRILHAS.map((trilha, idx) => (
              <li
                key={trilha.titulo}
                className="galaxy-row flex items-center justify-between gap-3 py-2.5 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="galaxy-display text-lg italic leading-none text-[var(--accent)]">
                    {LETRAS_GREGAS[idx] ?? `0${idx + 1}`}
                  </span>
                  <span className="font-medium text-[var(--ink)]">{trilha.titulo}</span>
                </div>
                <span className="galaxy-mono text-[var(--ink-3)]">{trilha.categoria}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 border-t border-[var(--line)] pt-4">
          <p className="font-mono text-[11px] leading-relaxed text-[var(--ink-3)]">
            Registro modular em <code className="text-[var(--accent)]">src/data/courses.ts</code>.
          </p>
        </div>
      </div>
    </article>
  );
}
