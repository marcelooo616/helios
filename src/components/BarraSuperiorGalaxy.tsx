import { ArrowRight, LogIn, Moon, Sun } from 'lucide-react';
import type { TelaAtivaPlataforma } from '../types/course';
import type { UsuarioHelios } from '../types/auth';
import type { TemaGalaxy } from '../hooks/useTemaGalaxy';
import { MenuUsuarioHeader } from './MenuUsuarioHeader';

interface BarraSuperiorGalaxyProps {
  telaAtiva: TelaAtivaPlataforma;
  tema: TemaGalaxy;
  usuario: UsuarioHelios | null;
  totalAtrasadasCronograma: number;
  aoAlterarTema: (tema: TemaGalaxy) => void;
  aoIrParaHome: () => void;
  aoIrParaCursos: () => void;
  aoIrParaCronograma: () => void;
  aoIrParaPerfil: () => void;
  aoIrParaConfiguracoes: () => void;
  aoIrParaLogin: () => void;
  aoSair: () => void;
}

/**
 * Barra superior minimalista de altura fixa (64px) da Helios com suporte a estado autenticado.
 */
export function BarraSuperiorGalaxy({
  telaAtiva,
  tema,
  usuario,
  totalAtrasadasCronograma,
  aoAlterarTema,
  aoIrParaHome,
  aoIrParaCursos,
  aoIrParaCronograma,
  aoIrParaPerfil,
  aoIrParaConfiguracoes,
  aoIrParaLogin,
  aoSair,
}: BarraSuperiorGalaxyProps) {
  const linkClasse = (ativo: boolean) =>
    `relative py-1 text-xs font-medium transition-colors duration-200 ${
      ativo ? 'text-[var(--ink)]' : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
    }`;

  return (
    <header className="galaxy-header sticky top-0 z-40 h-16 min-h-16 max-h-16 w-full shrink-0">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Marca Estelar */}
        <button
          type="button"
          onClick={aoIrParaHome}
          className="group flex items-center gap-2.5 text-left"
          aria-label="Helios — Ir para o início"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-7 w-7 text-[var(--accent)] transition-transform duration-500 group-hover:rotate-45"
            aria-hidden="true"
          >
            <path
              d="M16 2.5l1.9 11.6L29.5 16l-11.6 1.9L16 29.5l-1.9-11.6L2.5 16l11.6-1.9z"
              fill="currentColor"
            />
            <circle
              cx="16"
              cy="16"
              r="14.5"
              fill="none"
              stroke="currentColor"
              strokeWidth=".75"
              opacity=".45"
            />
          </svg>
          <span className="galaxy-display text-2xl font-medium tracking-tight text-[var(--ink)]">
            <em className="font-normal text-[var(--accent)]">Helios</em>
          </span>
        </button>

        {/* Navegação Central Limpa */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação principal">
          <button type="button" onClick={aoIrParaHome} className={linkClasse(telaAtiva === 'home')}>
            Início
          </button>
          <button type="button" onClick={aoIrParaCursos} className={linkClasse(telaAtiva === 'hub')}>
            Meus Cursos
          </button>
          <button
            type="button"
            onClick={aoIrParaCronograma}
            className={`${linkClasse(telaAtiva === 'cronograma')} inline-flex items-center gap-1.5`}
          >
            <span>Cronograma</span>
            {usuario && totalAtrasadasCronograma > 0 && (
              <span className="tabular-nums rounded-full border border-[var(--warning)]/40 px-1.5 py-0.5 font-mono text-[10px] text-[var(--warning)]">
                {totalAtrasadasCronograma}
              </span>
            )}
          </button>
          {usuario && (
            <button
              type="button"
              onClick={aoIrParaPerfil}
              className={linkClasse(telaAtiva === 'perfil')}
            >
              Perfil
            </button>
          )}
        </nav>

        {/* Ações à Direita: Tema + Menu Usuário ou Entrar + CTA */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Alternar tema"
            className="flex items-center rounded-full border border-[var(--line-2)] bg-[var(--surface)] p-0.5"
          >
            <button
              type="button"
              onClick={() => aoAlterarTema('dark')}
              aria-pressed={tema === 'dark'}
              title="Modo Escuro (Deep Space)"
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                tema === 'dark'
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => aoAlterarTema('light')}
              aria-pressed={tema === 'light'}
              title="Modo Claro (Pergaminho)"
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                tema === 'light'
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-3)] hover:text-[var(--ink)]'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {usuario ? (
            <>
              <MenuUsuarioHeader
                usuario={usuario}
                aoAbrirPerfil={aoIrParaPerfil}
                aoAbrirConfiguracoes={aoIrParaConfiguracoes}
                aoSair={aoSair}
              />
              <button
                type="button"
                onClick={aoIrParaCursos}
                className="galaxy-btn-primary group hidden px-4 py-2 text-xs sm:inline-flex"
              >
                <span>Cursos</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={aoIrParaLogin}
              className="galaxy-btn-primary group px-4 py-2 text-xs sm:px-5"
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Entrar</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
