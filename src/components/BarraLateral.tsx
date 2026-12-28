import { useEffect } from 'react';
import { ArrowLeft, PanelLeftClose, X } from 'lucide-react';
import type { Course, CourseModule, TelaAtivaPlataforma } from '../types/course';
import type { ModuloFiltrado } from '../hooks/useNavegacaoCurso';
import type { ResumoProgressoModulo } from '../hooks/useProgressoCurso';
import { PainelCursoSidebar } from './PainelCursoSidebar';

interface BarraLateralProps {
  abertaDesktop: boolean;
  abertaMobile: boolean;
  aoFecharDesktop: () => void;
  aoFecharMobile: () => void;
  cursoAtivo: Course;
  totalConcluidas: number;
  totalSecoes: number;
  percentualGeral: number;
  termoBusca: string;
  aoAlterarBusca: (valor: string) => void;
  modulosFiltrados: ModuloFiltrado[];
  itemAtivoId: string;
  telaAtiva: TelaAtivaPlataforma;
  totalAtrasadasCronograma: number;
  estaConcluida: (secaoId: string) => boolean;
  obterProgressoModulo: (modulo: CourseModule) => ResumoProgressoModulo;
  aoAbrirHub: () => void;
  aoAbrirCronograma: () => void;
  aoAbrirRaioXCurso: () => void;
  aoSelecionarItem: (id: string) => void;
}

/**
 * Barra lateral ultra-clean do modo estudo no padrão Galaxy:
 * apenas retorno direto a Meus Cursos, título/progresso fino, busca e árvore de módulos.
 */
export function BarraLateral(props: BarraLateralProps) {
  const { abertaDesktop, abertaMobile, aoFecharDesktop, aoFecharMobile, cursoAtivo, telaAtiva } =
    props;

  useEffect(() => {
    if (!abertaMobile) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFecharMobile();
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [abertaMobile, aoFecharMobile]);

  const executarEFechar = (acao: () => void) => {
    acao();
    aoFecharMobile();
  };

  const conteudoSidebar = (
    <div className="galaxy-sidebar flex h-full flex-col">
      {/* Cabeçalho compacto de 1 linha */}
      <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-[var(--line)] px-4">
        <button
          type="button"
          onClick={() => executarEFechar(props.aoAbrirHub)}
          className="group inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-2)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Meus Cursos</span>
        </button>

        <button
          type="button"
          onClick={aoFecharDesktop}
          title="Recolher menu lateral"
          aria-label="Recolher menu lateral"
          className="hidden rounded-full p-1.5 text-[var(--ink-3)] transition-colors hover:bg-[var(--line)] hover:text-[var(--ink)] lg:inline-flex"
        >
          <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={aoFecharMobile}
          aria-label="Fechar menu"
          className="inline-flex rounded-full p-1.5 text-[var(--ink-3)] transition-colors hover:bg-[var(--line)] hover:text-[var(--ink)] lg:hidden"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <PainelCursoSidebar
        cursoAtivo={cursoAtivo}
        totalConcluidas={props.totalConcluidas}
        totalSecoes={props.totalSecoes}
        percentualGeral={props.percentualGeral}
        termoBusca={props.termoBusca}
        aoAlterarBusca={props.aoAlterarBusca}
        modulosFiltrados={props.modulosFiltrados}
        itemAtivoId={props.itemAtivoId}
        telaAtiva={telaAtiva}
        estaConcluida={props.estaConcluida}
        obterProgressoModulo={props.obterProgressoModulo}
        aoTrocarCurso={() => executarEFechar(props.aoAbrirHub)}
        aoAbrirRaioXCurso={() => executarEFechar(props.aoAbrirRaioXCurso)}
        aoSelecionarItem={(id) => executarEFechar(() => props.aoSelecionarItem(id))}
      />
    </div>
  );

  return (
    <>
      <aside
        aria-label="Índice do curso"
        className={`hidden shrink-0 transition-[width] duration-200 ease-out lg:block ${
          abertaDesktop ? 'w-72' : 'w-0 overflow-hidden'
        }`}
      >
        <div className="h-[100dvh] w-72">{conteudoSidebar}</div>
      </aside>

      {abertaMobile && (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            onClick={aoFecharMobile}
            className="fixed inset-0 bg-[var(--bg)]/80 backdrop-blur-sm"
            aria-hidden="true"
          />
          <aside className="relative z-50 h-full w-72 max-w-[85vw] shadow-[var(--shadow)]">
            {conteudoSidebar}
          </aside>
        </div>
      )}
    </>
  );
}
