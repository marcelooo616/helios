import { useState } from 'react';
import { CalendarClock, X } from 'lucide-react';
import type { Course } from '../types/course';
import type { ConfiguracaoRotina, DiaSemanaIndex } from '../types/cronograma';
import { CamposCargaRotina } from './CamposCargaRotina';
import { SeletorCursosRotina } from './SeletorCursosRotina';

interface ModalRotinaCronogramaProps {
  aberto: boolean;
  configuracaoAtual: ConfiguracaoRotina;
  cursos: Course[];
  aoFechar: () => void;
  aoSalvar: (novaConfig: ConfiguracaoRotina) => void;
}

/**
 * Modal de configuração de rotina ("Determine sua rotina") no padrão Galaxy.
 */
export function ModalRotinaCronograma({
  aberto,
  configuracaoAtual,
  cursos,
  aoFechar,
  aoSalvar,
}: ModalRotinaCronogramaProps) {
  const [config, setConfig] = useState<ConfiguracaoRotina>({
    ...configuracaoAtual,
    cursosIncluidos:
      configuracaoAtual.cursosIncluidos && configuracaoAtual.cursosIncluidos.length > 0
        ? configuracaoAtual.cursosIncluidos
        : cursos.map((c) => c.id),
  });
  const [erro, setErro] = useState<string | null>(null);

  if (!aberto) return null;

  const cursosIncluidos = config.cursosIncluidos ?? cursos.map((c) => c.id);

  const alternarDia = (dia: DiaSemanaIndex) => {
    setErro(null);
    setConfig((prev) => {
      const existe = prev.diasAtivos.includes(dia);
      const diasAtivos = existe
        ? prev.diasAtivos.filter((d) => d !== dia)
        : [...prev.diasAtivos, dia].sort((a, b) => a - b);
      return { ...prev, diasAtivos };
    });
  };

  const alternarCurso = (courseId: string) => {
    setErro(null);
    const cursoAlvo = cursos.find((c) => c.id === courseId);
    const idsModulosCurso = cursoAlvo ? cursoAlvo.modules.map((m) => m.id) : [];

    setConfig((prev) => {
      const atuais = prev.cursosIncluidos ?? cursos.map((c) => c.id);
      const jaIncluso = atuais.includes(courseId);
      const proximosCursos = jaIncluso
        ? atuais.filter((id) => id !== courseId)
        : [...atuais, courseId];
      const proximosModulos = jaIncluso
        ? prev.modulosIncluidos.filter((mId) => !idsModulosCurso.includes(mId))
        : Array.from(new Set([...prev.modulosIncluidos, ...idsModulosCurso]));

      return { ...prev, cursosIncluidos: proximosCursos, modulosIncluidos: proximosModulos };
    });
  };

  const alternarModulo = (moduloId: string) => {
    setErro(null);
    setConfig((prev) => {
      const existe = prev.modulosIncluidos.includes(moduloId);
      const modulosIncluidos = existe
        ? prev.modulosIncluidos.filter((id) => id !== moduloId)
        : [...prev.modulosIncluidos, moduloId];
      return { ...prev, modulosIncluidos };
    });
  };

  const submeter = (evento: React.FormEvent) => {
    evento.preventDefault();
    if (config.diasAtivos.length === 0) {
      setErro('Selecione pelo menos um dia da semana para estudar.');
      return;
    }
    if (cursosIncluidos.length === 0 || config.modulosIncluidos.length === 0) {
      setErro('Selecione pelo menos um curso e um módulo para compor o cronograma.');
      return;
    }
    aoSalvar({ ...config, cursosIncluidos });
    aoFechar();
  };

  const inputClasse =
    'w-full rounded-[2px] border border-[var(--line-2)] bg-[var(--bg-2)] px-3 py-2 text-sm text-[var(--ink)] focus:border-[var(--accent)]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg)]/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-modal-rotina"
    >
      <div className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[2px] border border-[var(--line-2)] bg-[var(--surface-2)] shadow-[var(--shadow)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-4">
          <div className="flex items-center gap-3">
            <CalendarClock className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <div>
              <h2 id="titulo-modal-rotina" className="galaxy-display text-2xl font-medium text-[var(--ink)]">
                Determine sua rotina
              </h2>
              <p className="text-xs text-[var(--ink-2)]">
                Escolha os cursos, dias, carga horária e tempo estimado das atividades
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar configurador de rotina"
            className="rounded-full p-2 text-[var(--ink-3)] transition-colors hover:bg-[var(--line)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={submeter} className="space-y-5 p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="galaxy-mono text-[var(--ink-3)]">Data de início</span>
              <input
                type="date"
                value={config.dataInicio}
                onChange={(e) => setConfig({ ...config, dataInicio: e.target.value })}
                className={inputClasse}
                required
              />
            </label>

            <label className="block space-y-1.5">
              <span className="galaxy-mono text-[var(--ink-3)]">Horário de início padrão</span>
              <input
                type="time"
                value={config.horarioInicio}
                onChange={(e) => setConfig({ ...config, horarioInicio: e.target.value })}
                className={inputClasse}
                required
              />
            </label>
          </div>

          <CamposCargaRotina
            config={config}
            aoAtualizar={setConfig}
            aoAlternarDia={alternarDia}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="galaxy-mono text-[var(--ink-3)]">
                Seção (Leitura + Fixação) em min
              </span>
              <input
                type="number"
                min={10}
                max={180}
                step={5}
                value={config.minutosPorSecao}
                onChange={(e) =>
                  setConfig({ ...config, minutosPorSecao: Number(e.target.value) || 30 })
                }
                className={`${inputClasse} font-mono tabular-nums`}
              />
            </label>
            <label className="block space-y-1.5">
              <span className="galaxy-mono text-[var(--ink-3)]">
                Simulado Final de Módulo em min
              </span>
              <input
                type="number"
                min={15}
                max={240}
                step={5}
                value={config.minutosPorSimulado}
                onChange={(e) =>
                  setConfig({ ...config, minutosPorSimulado: Number(e.target.value) || 45 })
                }
                className={`${inputClasse} font-mono tabular-nums`}
              />
            </label>
          </div>

          <SeletorCursosRotina
            cursos={cursos}
            cursosIncluidos={cursosIncluidos}
            modulosIncluidos={config.modulosIncluidos}
            aoAlternarCurso={alternarCurso}
            aoAlternarModulo={alternarModulo}
          />

          {erro && <p className="text-xs font-medium text-[var(--destructive)]">{erro}</p>}

          <div className="flex justify-end gap-2.5 border-t border-[var(--line)] pt-4">
            <button type="button" onClick={aoFechar} className="galaxy-btn-ghost px-5 py-2 text-xs">
              Cancelar
            </button>
            <button type="submit" className="galaxy-btn-primary px-6 py-2 text-xs">
              Gerar Cronograma
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
