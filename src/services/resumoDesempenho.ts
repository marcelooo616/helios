import type { DistractorTechnique } from '../types/course';
import type { TentativaQuiz } from '../types/quiz';
import { META_PETROBRAS_PERCENTUAL } from './analiseRaioX';
import { obterTentativasPorCurso } from './armazenamentoQuiz';

export interface TopicoCriticoResumo {
  topicTag: string;
  erros: number;
  courseId: string;
  secaoId?: string;
}

export interface TecnicaResumo {
  tecnica: DistractorTechnique;
  quantidade: number;
}

export interface ResumoDesempenhoRaioX {
  totalTentativas: number;
  totalSimulados: number;
  totalFixacoes: number;
  totalQuestoesRespondidas: number;
  totalAcertos: number;
  percentualMedio: number;
  atingiuMetaPetrobras: boolean;
  topicosCriticos: TopicoCriticoResumo[];
  tecnicasMaisFrequentes: TecnicaResumo[];
  tentativasRecentes: TentativaQuiz[];
}

/**
 * Consolida o Raio-X de desempenho para toda a plataforma (Hub) ou filtrado por curso.
 */
export function calcularResumoDesempenho(courseId?: string): ResumoDesempenhoRaioX {
  const tentativas = obterTentativasPorCurso(courseId);

  let totalQuestoesRespondidas = 0;
  let totalAcertos = 0;
  let totalSimulados = 0;
  let totalFixacoes = 0;

  const mapaTopicos = new Map<string, TopicoCriticoResumo>();
  const mapaTecnicas = new Map<DistractorTechnique, number>();

  for (const tentativa of tentativas) {
    totalQuestoesRespondidas += tentativa.totalQuestoes;
    totalAcertos += tentativa.acertos;
    if (tentativa.tipo === 'simulado') totalSimulados += 1;
    else totalFixacoes += 1;

    const cursoTentativa = tentativa.courseId ?? 'ccna-itn';

    for (const [topicTag, erros] of Object.entries(tentativa.errosPorTopico ?? {})) {
      const chave = `${cursoTentativa}::${topicTag}`;
      const atual = mapaTopicos.get(chave);
      if (atual) {
        atual.erros += erros;
      } else {
        mapaTopicos.set(chave, {
          topicTag,
          erros,
          courseId: cursoTentativa,
          secaoId: tentativa.secaoId,
        });
      }
    }

    for (const [tecnica, qtd] of Object.entries(tentativa.errosPorTecnica ?? {})) {
      if (!qtd) continue;
      const t = tecnica as DistractorTechnique;
      mapaTecnicas.set(t, (mapaTecnicas.get(t) ?? 0) + qtd);
    }
  }

  const percentualMedio =
    totalQuestoesRespondidas > 0
      ? Math.round((totalAcertos / totalQuestoesRespondidas) * 100)
      : 0;

  const topicosCriticos = Array.from(mapaTopicos.values())
    .sort((a, b) => b.erros - a.erros)
    .slice(0, 6);

  const tecnicasMaisFrequentes: TecnicaResumo[] = Array.from(mapaTecnicas.entries())
    .map(([tecnica, quantidade]) => ({ tecnica, quantidade }))
    .sort((a, b) => b.quantidade - a.quantidade);

  return {
    totalTentativas: tentativas.length,
    totalSimulados,
    totalFixacoes,
    totalQuestoesRespondidas,
    totalAcertos,
    percentualMedio,
    atingiuMetaPetrobras:
      totalQuestoesRespondidas > 0 && percentualMedio >= META_PETROBRAS_PERCENTUAL,
    topicosCriticos,
    tecnicasMaisFrequentes,
    tentativasRecentes: tentativas.slice(0, 6),
  };
}
