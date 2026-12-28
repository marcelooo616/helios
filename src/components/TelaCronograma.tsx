import { useState } from 'react';
import type { Course } from '../types/course';
import type {
  AtividadeCronogramaResolvida,
  ConfiguracaoRotina,
  CronogramaSalvo,
} from '../types/cronograma';
import { CalendarioMensal } from './CalendarioMensal';
import { ModalRotinaCronograma } from './ModalRotinaCronograma';
import { ResumoCronograma } from './ResumoCronograma';

interface TelaCronogramaProps {
  cursos: Course[];
  cronograma: CronogramaSalvo | null;
  configuracaoInicial: ConfiguracaoRotina;
  atividadesResolvidas: AtividadeCronogramaResolvida[];
  totalAtividades: number;
  totalConcluidas: number;
  totalAtrasadas: number;
  percentualConcluido: number;
  aoGerarRotina: (config: ConfiguracaoRotina) => void;
  aoRecalcularAtrasados: () => void;
  aoSelecionarAtividade: (id: string) => void;
}

/**
 * Orquestra as duas visões do Cronograma (Resumo e Calendário Mensal) e o modal de rotina.
 */
export function TelaCronograma({
  cursos,
  cronograma,
  configuracaoInicial,
  atividadesResolvidas,
  totalAtividades,
  totalConcluidas,
  totalAtrasadas,
  percentualConcluido,
  aoGerarRotina,
  aoRecalcularAtrasados,
  aoSelecionarAtividade,
}: TelaCronogramaProps) {
  const [visao, setVisao] = useState<'resumo' | 'calendario'>('resumo');
  const [modalRotinaAberto, setModalRotinaAberto] = useState(false);

  const ehMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div className="space-y-6">
      {visao === 'resumo' || !cronograma ? (
        <ResumoCronograma
          possuiCronograma={Boolean(cronograma)}
          dataFinalizacaoPrevista={cronograma?.dataFinalizacaoPrevista ?? null}
          totalAtividades={totalAtividades}
          totalConcluidas={totalConcluidas}
          totalAtrasadas={totalAtrasadas}
          percentualConcluido={percentualConcluido}
          atividadesResolvidas={atividadesResolvidas}
          aoAbrirRotina={() => setModalRotinaAberto(true)}
          aoAbrirCalendario={() => setVisao('calendario')}
          aoRecalcularAtrasados={aoRecalcularAtrasados}
          aoSelecionarAtividade={aoSelecionarAtividade}
        />
      ) : (
        <CalendarioMensal
          atividadesResolvidas={atividadesResolvidas}
          totalAtrasadas={totalAtrasadas}
          modoInicialLista={ehMobile}
          aoVoltarResumo={() => setVisao('resumo')}
          aoAbrirRotina={() => setModalRotinaAberto(true)}
          aoRecalcularAtrasados={aoRecalcularAtrasados}
          aoSelecionarAtividade={aoSelecionarAtividade}
        />
      )}

      {modalRotinaAberto && (
        <ModalRotinaCronograma
          aberto={modalRotinaAberto}
          configuracaoAtual={configuracaoInicial}
          cursos={cursos}
          aoFechar={() => setModalRotinaAberto(false)}
          aoSalvar={aoGerarRotina}
        />
      )}
    </div>
  );
}
