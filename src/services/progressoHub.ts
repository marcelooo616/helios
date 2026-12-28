import type { Course } from '../types/course';
import { calcularEstatisticasCurso, type EstatisticasCurso } from '../data/courses';
import {
  carregarEstadoPlataforma,
  type EstadoProgressoSalvo,
} from './armazenamentoProgresso';
import { obterIdSimulado } from '../hooks/useNavegacaoCurso';

export interface CursoComProgressoHub {
  curso: Course;
  estatisticas: EstatisticasCurso;
  salvo?: EstadoProgressoSalvo;
  concluidas: number;
  percentual: number;
}

export interface DadosRetomadaHub {
  curso: Course;
  moduloRotulo: string;
  itemRotulo: string;
  itemId: string;
  percentualCurso: number;
  iniciado: boolean;
}

export function calcularCursosComProgresso(cursos: Course[]): {
  dadosPorCurso: CursoComProgressoHub[];
  dadosContinue: DadosRetomadaHub;
} {
  const estadoPlataforma = carregarEstadoPlataforma();

  const dadosPorCurso: CursoComProgressoHub[] = cursos.map((curso) => {
    const estatisticas = calcularEstatisticasCurso(curso);
    const salvo = estadoPlataforma.cursos[curso.id];
    const secoesValidas = new Set(curso.modules.flatMap((m) => m.secoes.map((s) => s.id)));
    const modulosValidos = new Set(curso.modules.map((m) => m.id));

    const qtdSecoes = (salvo?.secoesConcluidas ?? []).filter((id) => secoesValidas.has(id)).length;
    const qtdSimulados = (salvo?.simuladosConcluidos ?? []).filter((id) =>
      modulosValidos.has(id)
    ).length;
    const concluidas = qtdSecoes + qtdSimulados;
    const percentual =
      estatisticas.totalEtapas > 0 ? Math.round((concluidas / estatisticas.totalEtapas) * 100) : 0;

    return { curso, estatisticas, salvo, concluidas, percentual };
  });

  const alvo =
    dadosPorCurso.find((d) => d.curso.id === estadoPlataforma.ultimoCursoId) ?? dadosPorCurso[0];
  const salvoId = alvo.salvo?.itemAtivoId;

  let moduloRotulo = `Módulo ${alvo.curso.modules[0]?.numero ?? 1}`;
  let itemRotulo = alvo.curso.modules[0]?.secoes[0]
    ? `${alvo.curso.modules[0].secoes[0].numero} ${alvo.curso.modules[0].secoes[0].titulo}`
    : 'Iniciar estudos';
  let itemId = alvo.curso.modules[0]?.secoes[0]?.id ?? '';

  if (salvoId) {
    for (const mod of alvo.curso.modules) {
      const sec = mod.secoes.find((s) => s.id === salvoId);
      if (sec) {
        moduloRotulo = `Módulo ${mod.numero}: ${mod.titulo}`;
        itemRotulo = `${sec.numero} ${sec.titulo}`;
        itemId = sec.id;
        break;
      }
      if (obterIdSimulado(mod.id) === salvoId) {
        moduloRotulo = `Módulo ${mod.numero}: ${mod.titulo}`;
        itemRotulo = `Simulado Final do Módulo ${mod.numero}`;
        itemId = salvoId;
        break;
      }
    }
  }

  return {
    dadosPorCurso,
    dadosContinue: {
      curso: alvo.curso,
      moduloRotulo,
      itemRotulo,
      itemId,
      percentualCurso: alvo.percentual,
      iniciado: Boolean(alvo.salvo?.itemAtivoId || alvo.concluidas > 0),
    },
  };
}
