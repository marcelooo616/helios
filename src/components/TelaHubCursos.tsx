import { useMemo, useState } from 'react';
import { ArrowRight, Play, Search } from 'lucide-react';
import type { Course } from '../types/course';
import { calcularCursosComProgresso } from '../services/progressoHub';
import { CardCurso } from './CardCurso';
import { CardNovasTrilhas } from './CardNovasTrilhas';

interface TelaHubCursosProps {
  cursos: Course[];
  aoAbrirCurso: (courseId: string, itemId?: string) => void;
}

function normalizar(valor: string): string {
  return valor
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Tela "Meus Cursos" limpa e focada apenas na seleção de trilhas.
 * Métricas detalhadas e Raio-X de desempenho vivem agora na aba Perfil.
 */
export function TelaHubCursos({ cursos, aoAbrirCurso }: TelaHubCursosProps) {
  const [busca, setBusca] = useState('');
  const [filtroAtivo, setFiltroAtivo] = useState('Todos');

  const { dadosPorCurso, dadosContinue } = useMemo(
    () => calcularCursosComProgresso(cursos),
    [cursos]
  );

  const filtrosDisponiveis = useMemo(() => {
    const conjunto = new Set<string>(['Todos']);
    for (const curso of cursos) {
      conjunto.add(curso.category);
      for (const tag of curso.tags) conjunto.add(tag);
    }
    return Array.from(conjunto);
  }, [cursos]);

  const cursosFiltrados = useMemo(() => {
    const consulta = normalizar(busca);
    return dadosPorCurso.filter(({ curso }) => {
      const passaFiltro =
        filtroAtivo === 'Todos' ||
        curso.category === filtroAtivo ||
        curso.tags.includes(filtroAtivo);
      if (!passaFiltro) return false;
      if (!consulta) return true;
      const texto = normalizar(
        `${curso.title} ${curso.subtitle} ${curso.category} ${curso.tags.join(' ')}`
      );
      return texto.includes(consulta);
    });
  }, [dadosPorCurso, busca, filtroAtivo]);

  return (
    <div className="galaxy-fade-up space-y-10">
      {/* Cabeçalho Editorial Enxuto */}
      <div className="space-y-4">
        <div className="galaxy-plate">
          <span className="rn">I</span>
          <span className="rule" />
          <span className="galaxy-mono text-[var(--ink-3)]">Catálogo de Trilhas</span>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="galaxy-display text-4xl font-light leading-tight text-[var(--ink)] sm:text-5xl">
              Meus <em className="font-normal text-[var(--accent)]">Cursos</em>
            </h1>
            <p className="mt-2 max-w-[52ch] text-sm text-[var(--ink-2)]">
              Escolha uma trilha para entrar no modo de leitura focada e resolver questões.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-3)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar curso ou tag..."
              className="w-full rounded-[2px] border border-[var(--line-2)] bg-[var(--surface)] py-2 pr-3 pl-10 text-xs text-[var(--ink)] placeholder:text-[var(--ink-3)] transition-colors focus:border-[var(--accent)]"
            />
          </div>
        </div>
      </div>

      {/* Faixa Discreta de Retomada (1 linha, sem poluição) */}
      {dadosContinue.iniciado && (
        <div className="galaxy-card flex flex-col items-start justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="galaxy-star-dot shrink-0" aria-hidden="true" />
            <div className="text-xs">
              <span className="galaxy-mono text-[var(--ink-3)]">Último acesso · </span>
              <span className="font-medium text-[var(--ink)]">{dadosContinue.curso.title}</span>
              <span className="mx-2 text-[var(--accent)]">→</span>
              <span className="text-[var(--ink-2)]">{dadosContinue.itemRotulo}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => aoAbrirCurso(dadosContinue.curso.id, dadosContinue.itemId)}
            className="galaxy-btn-primary group shrink-0 px-4 py-2 text-xs"
          >
            <Play className="h-3 w-3 fill-current" aria-hidden="true" />
            <span>Retomar</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      )}

      {/* Filtros Limpos */}
      <div className="flex flex-wrap items-center gap-2">
        {filtrosDisponiveis.map((filtro) => {
          const ativo = filtroAtivo === filtro;
          return (
            <button
              key={filtro}
              type="button"
              onClick={() => setFiltroAtivo(filtro)}
              className={`galaxy-mono cursor-pointer rounded-full border px-3.5 py-1.5 transition-colors duration-200 ${
                ativo
                  ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                  : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--line-2)] hover:text-[var(--ink)]'
              }`}
            >
              {filtro}
            </button>
          );
        })}
      </div>

      {/* Grid de Cursos */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {cursosFiltrados.map(({ curso, estatisticas, concluidas, percentual }) => (
          <CardCurso
            key={curso.id}
            curso={curso}
            estatisticas={estatisticas}
            concluidas={concluidas}
            percentual={percentual}
            aoAbrirCurso={(id) => aoAbrirCurso(id)}
          />
        ))}
        <CardNovasTrilhas />
      </div>
    </div>
  );
}
