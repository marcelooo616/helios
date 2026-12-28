import { useMemo, useState } from 'react';
import { ArrowLeft, RefreshCw, SlidersHorizontal } from 'lucide-react';
import type { AtividadeCronogramaResolvida } from '../types/cronograma';
import { gerarGradeMensal, obterDataHojeIso } from '../services/datasCronograma';
import { BarraCalendarioMensal } from './BarraCalendarioMensal';
import { GradeCalendarioMensal } from './GradeCalendarioMensal';
import { ListaCronograma } from './ListaCronograma';
import { ModalAtividadesDia } from './ModalAtividadesDia';

interface CalendarioMensalProps {
  atividadesResolvidas: AtividadeCronogramaResolvida[];
  totalAtrasadas: number;
  modoInicialLista?: boolean;
  aoVoltarResumo: () => void;
  aoAbrirRotina: () => void;
  aoRecalcularAtrasados: () => void;
  aoSelecionarAtividade: (id: string) => void;
}

/**
 * Visão completa de Calendário Mensal no sistema Galaxy (Mês | Lista + filtros).
 */
export function CalendarioMensal({
  atividadesResolvidas,
  totalAtrasadas,
  modoInicialLista = false,
  aoVoltarResumo,
  aoAbrirRotina,
  aoRecalcularAtrasados,
  aoSelecionarAtividade,
}: CalendarioMensalProps) {
  const hoje = obterDataHojeIso();
  const [anoAtual, setAnoAtual] = useState(() => new Date().getFullYear());
  const [mesAtual, setMesAtual] = useState(() => new Date().getMonth());
  const [modoVisao, setModoVisao] = useState<'mes' | 'lista'>(
    modoInicialLista ? 'lista' : 'mes'
  );
  const [apenasAtrasados, setApenasAtrasados] = useState(false);
  const [busca, setBusca] = useState('');
  const [diaModalIso, setDiaModalIso] = useState<string | null>(null);

  const atividadesFiltradas = useMemo(() => {
    const termo = busca.toLowerCase().trim();
    return atividadesResolvidas.filter((item) => {
      if (apenasAtrasados && item.status !== 'atrasado') return false;
      if (!termo) return true;
      return (
        item.titulo.toLowerCase().includes(termo) ||
        item.moduloTitulo.toLowerCase().includes(termo)
      );
    });
  }, [atividadesResolvidas, apenasAtrasados, busca]);

  const mapaPorDia = useMemo(() => {
    const mapa = new Map<string, AtividadeCronogramaResolvida[]>();
    for (const item of atividadesFiltradas) {
      const lista = mapa.get(item.data) ?? [];
      lista.push(item);
      mapa.set(item.data, lista);
    }
    return mapa;
  }, [atividadesFiltradas]);

  const celulas = useMemo(() => gerarGradeMensal(anoAtual, mesAtual), [anoAtual, mesAtual]);

  const irParaHoje = () => {
    const agora = new Date();
    setAnoAtual(agora.getFullYear());
    setMesAtual(agora.getMonth());
  };

  const mudarMes = (delta: number) => {
    const data = new Date(anoAtual, mesAtual + delta, 1);
    setAnoAtual(data.getFullYear());
    setMesAtual(data.getMonth());
  };

  return (
    <div className="galaxy-fade-up space-y-6">
      <div className="space-y-4">
        <div className="galaxy-plate">
          <span className="rn">I</span>
          <span className="rule" />
          <span className="galaxy-mono text-[var(--ink-3)]">Calendário Mensal</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={aoVoltarResumo}
              className="galaxy-btn-ghost px-4 py-2 text-xs"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resumo</span>
            </button>
            <h1 className="galaxy-display text-3xl font-light text-[var(--ink)] sm:text-4xl">
              Cronograma de <em className="font-normal text-[var(--accent)]">Estudos</em>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {totalAtrasadas > 0 && (
              <button
                type="button"
                onClick={aoRecalcularAtrasados}
                className="galaxy-btn-ghost border-[var(--warning)]/45 px-4 py-2 text-xs text-[var(--warning)]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Recalcular atrasados</span>
              </button>
            )}
            <button
              type="button"
              onClick={aoAbrirRotina}
              className="galaxy-btn-primary px-5 py-2 text-xs"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Determine sua rotina</span>
            </button>
          </div>
        </div>
      </div>

      <BarraCalendarioMensal
        anoAtual={anoAtual}
        mesAtual={mesAtual}
        busca={busca}
        apenasAtrasados={apenasAtrasados}
        totalAtrasadas={totalAtrasadas}
        modoVisao={modoVisao}
        aoIrHoje={irParaHoje}
        aoMudarMes={mudarMes}
        aoAlterarBusca={setBusca}
        aoAlternarAtrasados={() => setApenasAtrasados((prev) => !prev)}
        aoMudarModoVisao={setModoVisao}
      />

      {modoVisao === 'lista' ? (
        <ListaCronograma
          atividades={atividadesFiltradas}
          aoSelecionarAtividade={aoSelecionarAtividade}
        />
      ) : (
        <GradeCalendarioMensal
          celulas={celulas}
          hojeIso={hoje}
          mapaPorDia={mapaPorDia}
          aoSelecionarAtividade={aoSelecionarAtividade}
          aoAbrirDiaCompleto={setDiaModalIso}
        />
      )}

      <ModalAtividadesDia
        dataIso={diaModalIso}
        itens={diaModalIso ? mapaPorDia.get(diaModalIso) ?? [] : []}
        aoFechar={() => setDiaModalIso(null)}
        aoSelecionarAtividade={aoSelecionarAtividade}
      />
    </div>
  );
}
