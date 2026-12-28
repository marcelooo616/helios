import type { Course, CourseModule, TelaAtivaPlataforma } from '../types/course';
import type { ModuloFiltrado } from '../hooks/useNavegacaoCurso';
import type { ResumoProgressoModulo } from '../hooks/useProgressoCurso';
import { AcordeaoModulo } from './AcordeaoModulo';
import { CampoBusca } from './CampoBusca';

interface PainelCursoSidebarProps {
  cursoAtivo: Course;
  totalConcluidas: number;
  totalSecoes: number;
  percentualGeral: number;
  termoBusca: string;
  aoAlterarBusca: (valor: string) => void;
  modulosFiltrados: ModuloFiltrado[];
  itemAtivoId: string;
  telaAtiva: TelaAtivaPlataforma;
  estaConcluida: (secaoId: string) => boolean;
  obterProgressoModulo: (modulo: CourseModule) => ResumoProgressoModulo;
  aoTrocarCurso: () => void;
  aoAbrirRaioXCurso: () => void;
  aoSelecionarItem: (id: string) => void;
}

/**
 * Painel enxuto do curso ativo na sidebar: título, barra fina, busca discreta e módulos.
 */
export function PainelCursoSidebar({
  cursoAtivo,
  totalConcluidas,
  totalSecoes,
  percentualGeral,
  termoBusca,
  aoAlterarBusca,
  modulosFiltrados,
  itemAtivoId,
  telaAtiva,
  estaConcluida,
  obterProgressoModulo,
  aoSelecionarItem,
}: PainelCursoSidebarProps) {
  return (
    <>
      <div className="space-y-3.5 border-b border-[var(--line)] px-4 py-4">
        <div>
          <h2 className="galaxy-display text-xl font-medium leading-tight text-[var(--ink)]">
            {cursoAtivo.title}
          </h2>
          <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[var(--ink-3)]">
            <span className="tabular-nums text-[var(--accent)]">{percentualGeral}%</span>
            <span className="tabular-nums">
              {totalConcluidas}/{totalSecoes} etapas
            </span>
          </div>
          <div className="mt-1.5 h-[2px] w-full overflow-hidden bg-[var(--line)]">
            <div
              className="h-full bg-[var(--accent)] transition-[width] duration-300"
              style={{ width: `${percentualGeral}%` }}
            />
          </div>
        </div>

        <CampoBusca valor={termoBusca} aoAlterar={aoAlterarBusca} />
      </div>

      <nav aria-label="Módulos do curso" className="flex-1 space-y-1.5 overflow-y-auto px-2.5 py-3">
        {modulosFiltrados.length === 0 ? (
          <div className="rounded-[2px] border border-[var(--line)] px-3 py-4 text-center text-xs text-[var(--ink-3)]">
            Nenhuma seção encontrada para &ldquo;{termoBusca}&rdquo;.
          </div>
        ) : (
          modulosFiltrados.map(({ modulo, secoesVisiveis, exibirSimulado }) => (
            <AcordeaoModulo
              key={modulo.id}
              modulo={modulo}
              secoesVisiveis={secoesVisiveis}
              exibirSimulado={exibirSimulado}
              itemAtivoId={telaAtiva === 'estudo' ? itemAtivoId : ''}
              estaConcluida={estaConcluida}
              progressoModulo={obterProgressoModulo(modulo)}
              forcarAberto={termoBusca.trim().length > 0}
              aoSelecionarItem={aoSelecionarItem}
            />
          ))
        )}
      </nav>
    </>
  );
}
