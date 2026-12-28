import type {
  CesgranrioQuestion,
  Difficulty,
  DistractorTechnique,
  LessonSection,
  OptionLetter,
} from '../types/course';
import type {
  DesempenhoDificuldade,
  DetalheQuestaoCorrigida,
  DiagnosticoTecnica,
  DiagnosticoTopico,
  RelatorioRaioX,
} from '../types/quiz';

export const META_PETROBRAS_PERCENTUAL = 80;

const DIFICULDADES_ORDEM: Difficulty[] = ['Fácil', 'Média', 'Difícil'];

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Associa uma questão (pelo sectionId ou topicTag) à seção correspondente do módulo
 * para permitir navegação direta ao ponto que precisa de reforço.
 */
export function resolverSecaoDoTopico(
  questao: CesgranrioQuestion,
  secoesModulo: LessonSection[]
): { secaoId?: string; secaoRotulo?: string } {
  if (questao.sectionId) {
    const direta = secoesModulo.find((s) => s.id === questao.sectionId);
    if (direta) {
      return { secaoId: direta.id, secaoRotulo: `Seção ${direta.numero} — ${direta.titulo}` };
    }
  }

  const termos = normalizar(questao.topicTag)
    .split(/[^a-z0-9]+/)
    .filter((termo) => termo.length >= 2);

  let melhorSecao: LessonSection | undefined;
  let maiorPontuacao = 0;

  for (const secao of secoesModulo) {
    const alvo = normalizar(
      `${secao.titulo} ${secao.palavrasChave.join(' ')} ${secao.resumoCurto}`
    );
    let pontos = 0;
    for (const termo of termos) {
      if (alvo.includes(termo)) {
        pontos += 1;
      }
    }
    if (pontos > maiorPontuacao) {
      maiorPontuacao = pontos;
      melhorSecao = secao;
    }
  }

  if (!melhorSecao) {
    return {};
  }

  return {
    secaoId: melhorSecao.id,
    secaoRotulo: `Seção ${melhorSecao.numero} — ${melhorSecao.titulo}`,
  };
}

/**
 * Gera o diagnóstico completo pós-envio agrupando desempenho, tópicos e técnicas de distratores.
 */
export function calcularRaioX(
  questoes: CesgranrioQuestion[],
  respostas: Record<string, OptionLetter>,
  secoesModulo: LessonSection[]
): RelatorioRaioX {
  const totalQuestoes = questoes.length;
  let acertos = 0;

  const mapaDificuldade: Record<Difficulty, { acertos: number; total: number }> = {
    Fácil: { acertos: 0, total: 0 },
    Média: { acertos: 0, total: 0 },
    Difícil: { acertos: 0, total: 0 },
  };

  const mapaTopicos = new Map<string, DiagnosticoTopico>();
  const mapaTecnicas = new Map<DistractorTechnique, number>();
  const detalhes: DetalheQuestaoCorrigida[] = [];

  for (const questao of questoes) {
    const letraMarcada = respostas[questao.id] ?? 'A';
    const acertou = letraMarcada === questao.correctLetter;

    mapaDificuldade[questao.difficulty].total += 1;

    if (acertou) {
      acertos += 1;
      mapaDificuldade[questao.difficulty].acertos += 1;
      detalhes.push({ questao, letraMarcada, acertou: true });
      continue;
    }

    const opcaoEscolhida = questao.options.find((opt) => opt.letter === letraMarcada);
    const tecnicaErro = opcaoEscolhida?.distractorTechnique;

    if (tecnicaErro) {
      mapaTecnicas.set(tecnicaErro, (mapaTecnicas.get(tecnicaErro) ?? 0) + 1);
    }

    const existente = mapaTopicos.get(questao.topicTag);
    if (existente) {
      existente.erros += 1;
    } else {
      const secao = resolverSecaoDoTopico(questao, secoesModulo);
      mapaTopicos.set(questao.topicTag, {
        topicTag: questao.topicTag,
        erros: 1,
        secaoId: secao.secaoId,
        secaoRotulo: secao.secaoRotulo,
      });
    }

    detalhes.push({ questao, letraMarcada, acertou: false, tecnicaErro });
  }

  const percentual = totalQuestoes > 0 ? Math.round((acertos / totalQuestoes) * 100) : 0;

  const desempenhoDificuldade: DesempenhoDificuldade[] = DIFICULDADES_ORDEM.map((dificuldade) => {
    const item = mapaDificuldade[dificuldade];
    return {
      dificuldade,
      acertos: item.acertos,
      total: item.total,
      percentual: item.total > 0 ? Math.round((item.acertos / item.total) * 100) : 0,
    };
  });

  const diagnosticoTopicos = Array.from(mapaTopicos.values()).sort((a, b) => b.erros - a.erros);
  const diagnosticoTecnicas: DiagnosticoTecnica[] = Array.from(mapaTecnicas.entries())
    .map(([tecnica, quantidade]) => ({ tecnica, quantidade }))
    .sort((a, b) => b.quantidade - a.quantidade);

  return {
    totalQuestoes,
    acertos,
    erros: totalQuestoes - acertos,
    percentual,
    atingiuMetaPetrobras: percentual >= META_PETROBRAS_PERCENTUAL,
    desempenhoDificuldade,
    diagnosticoTopicos,
    diagnosticoTecnicas,
    detalhes,
  };
}

/**
 * Monta frase objetiva descrevendo os padrões de distratores que causaram erro.
 */
export function formatarResumoPadraoErro(tecnicas: DiagnosticoTecnica[]): string {
  if (tecnicas.length === 0) {
    return 'Nenhum padrão de distrator registrado.';
  }
  const partes = tecnicas.map((item) => `${item.quantidade}x em ${item.tecnica}`);
  if (partes.length === 1) {
    return `Você caiu ${partes[0]}.`;
  }
  const ultimo = partes.pop();
  return `Você caiu ${partes.join(', ')} e ${ultimo}.`;
}

/**
 * Embaralha uma cópia das questões via Fisher-Yates para novo treino.
 */
export function embaralharQuestoes(questoes: CesgranrioQuestion[]): CesgranrioQuestion[] {
  const copia = [...questoes];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}
