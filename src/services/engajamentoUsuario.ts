import { supabase } from '../lib/supabase';
import type {
  AnotacaoSecao,
  AulaFavorita,
  DadosEngajamentoUsuario,
  FeedbackIAAnotacao,
  ResumoStreak,
} from '../types/auth';
import { obterCacheNuvem, persistirEspelhoLocal } from './cacheNuvemUsuario';
import { obterDataHojeIso } from './datasCronograma';

export function carregarEngajamentoUsuario(): DadosEngajamentoUsuario {
  return obterCacheNuvem().engajamento;
}

function somarDiasIso(iso: string, delta: number): string {
  const [ano, mes, dia] = iso.split('-').map(Number);
  const dt = new Date(ano, mes - 1, dia + delta);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calcularResumoStreak(metaDiaria: number): ResumoStreak {
  const dados = carregarEngajamentoUsuario();
  const hoje = obterDataHojeIso();
  const atividadesHoje = dados.atividadesPorDia[hoje] ?? 0;

  let diasSeguidos = 0;
  let cursor = atividadesHoje > 0 ? hoje : somarDiasIso(hoje, -1);
  while ((dados.atividadesPorDia[cursor] ?? 0) > 0) {
    diasSeguidos += 1;
    cursor = somarDiasIso(cursor, -1);
  }

  const datasAtivas = Object.entries(dados.atividadesPorDia)
    .filter(([, qtd]) => qtd > 0)
    .map(([data]) => data)
    .sort();

  let melhorSequencia = diasSeguidos;
  let seqAtual = 0;
  let anterior: string | null = null;
  for (const data of datasAtivas) {
    if (anterior && somarDiasIso(anterior, 1) === data) {
      seqAtual += 1;
    } else {
      seqAtual = 1;
    }
    if (seqAtual > melhorSequencia) melhorSequencia = seqAtual;
    anterior = data;
  }

  return {
    diasSeguidos,
    melhorSequencia,
    atividadesHoje,
    metaDiaria: Math.max(1, metaDiaria),
    metaAtingidaHoje: atividadesHoje >= Math.max(1, metaDiaria),
  };
}

/**
 * Registra uma atividade concluída no dia atual e persiste streak + mapa de dias em `profiles`.
 */
export function registrarAtividadeDoDia(metaDiaria = 2): DadosEngajamentoUsuario {
  const cache = obterCacheNuvem();
  const hoje = obterDataHojeIso();
  const atual = cache.engajamento.atividadesPorDia[hoje] ?? 0;

  cache.engajamento.atividadesPorDia = {
    ...cache.engajamento.atividadesPorDia,
    [hoje]: atual + 1,
  };
  persistirEspelhoLocal();

  if (cache.userId) {
    const resumo = calcularResumoStreak(metaDiaria);
    void supabase
      .from('profiles')
      .update({
        atividades_por_dia: cache.engajamento.atividadesPorDia,
        streak_atual: resumo.diasSeguidos,
        recorde_streak: resumo.melhorSequencia,
        ultimo_dia_estudo: hoje,
        atualizado_em: new Date().toISOString(),
      })
      .eq('id', cache.userId);
  }

  return cache.engajamento;
}

export function estaFavoritada(courseId: string, secaoId: string): boolean {
  const dados = carregarEngajamentoUsuario();
  return dados.favoritos.some((f) => f.courseId === courseId && f.secaoId === secaoId);
}

export function alternarAulaFavorita(aula: Omit<AulaFavorita, 'salvoEmIso'>): boolean {
  const cache = obterCacheNuvem();
  const existe = cache.engajamento.favoritos.some(
    (f) => f.courseId === aula.courseId && f.secaoId === aula.secaoId
  );

  if (existe) {
    cache.engajamento.favoritos = cache.engajamento.favoritos.filter(
      (f) => !(f.courseId === aula.courseId && f.secaoId === aula.secaoId)
    );
    persistirEspelhoLocal();
    if (cache.userId) {
      void supabase
        .from('aulas_favoritas')
        .delete()
        .eq('user_id', cache.userId)
        .eq('curso_id', aula.courseId)
        .eq('secao_id', aula.secaoId);
    }
    return false;
  }

  const novoFav: AulaFavorita = {
    ...aula,
    salvoEmIso: new Date().toISOString(),
  };
  cache.engajamento.favoritos = [novoFav, ...cache.engajamento.favoritos];
  persistirEspelhoLocal();

  if (cache.userId) {
    void supabase.from('aulas_favoritas').upsert(
      {
        user_id: cache.userId,
        curso_id: aula.courseId,
        secao_id: aula.secaoId,
        modulo_numero: aula.moduloNumero,
        secao_numero: aula.secaoNumero,
        titulo: aula.titulo,
        criado_em: novoFav.salvoEmIso,
      },
      { onConflict: 'user_id,curso_id,secao_id' }
    );
  }

  return true;
}

export function obterAnotacaoSecao(courseId: string, secaoId: string): string {
  const dados = carregarEngajamentoUsuario();
  return dados.anotacoes[`${courseId}:${secaoId}`]?.texto ?? '';
}

export function obterFeedbackAnotacaoSecao(
  courseId: string,
  secaoId: string
): FeedbackIAAnotacao | null {
  const dados = carregarEngajamentoUsuario();
  return dados.anotacoes[`${courseId}:${secaoId}`]?.feedbackIa ?? null;
}

export function salvarAnotacaoSecao(params: {
  courseId: string;
  secaoId: string;
  secaoNumero: string;
  secaoTitulo: string;
  texto: string;
}): void {
  const cache = obterCacheNuvem();
  const chave = `${params.courseId}:${params.secaoId}`;
  const proximas = { ...cache.engajamento.anotacoes };

  if (params.texto.trim().length === 0) {
    delete proximas[chave];
    cache.engajamento.anotacoes = proximas;
    persistirEspelhoLocal();
    if (cache.userId) {
      void supabase
        .from('anotacoes_secao')
        .delete()
        .eq('user_id', cache.userId)
        .eq('curso_id', params.courseId)
        .eq('secao_id', params.secaoId);
    }
    return;
  }

  const existente = proximas[chave];
  const registro: AnotacaoSecao = {
    courseId: params.courseId,
    secaoId: params.secaoId,
    secaoNumero: params.secaoNumero,
    secaoTitulo: params.secaoTitulo,
    texto: params.texto,
    atualizadoEmIso: new Date().toISOString(),
    feedbackIa: existente?.feedbackIa ?? null,
  };
  proximas[chave] = registro;
  cache.engajamento.anotacoes = proximas;
  persistirEspelhoLocal();

  if (cache.userId) {
    const payloadBase = {
      user_id: cache.userId,
      curso_id: params.courseId,
      secao_id: params.secaoId,
      secao_numero: params.secaoNumero,
      secao_titulo: params.secaoTitulo,
      conteudo: params.texto,
      atualizado_em: registro.atualizadoEmIso,
    };
    const payloadCompleto = registro.feedbackIa
      ? { ...payloadBase, feedback_ia: registro.feedbackIa }
      : payloadBase;

    void supabase
      .from('anotacoes_secao')
      .upsert(payloadCompleto, { onConflict: 'user_id,curso_id,secao_id' })
      .then(({ error }) => {
        if (error && registro.feedbackIa) {
          void supabase
            .from('anotacoes_secao')
            .upsert(payloadBase, { onConflict: 'user_id,curso_id,secao_id' });
        }
      });
  }
}

export async function salvarFeedbackAnotacaoSecao(params: {
  courseId: string;
  secaoId: string;
  secaoNumero: string;
  secaoTitulo: string;
  texto: string;
  feedbackIa: FeedbackIAAnotacao;
}): Promise<void> {
  const cache = obterCacheNuvem();
  const chave = `${params.courseId}:${params.secaoId}`;
  const agora = new Date().toISOString();

  const registro: AnotacaoSecao = {
    courseId: params.courseId,
    secaoId: params.secaoId,
    secaoNumero: params.secaoNumero,
    secaoTitulo: params.secaoTitulo,
    texto: params.texto,
    atualizadoEmIso: agora,
    feedbackIa: params.feedbackIa,
  };

  cache.engajamento.anotacoes = {
    ...cache.engajamento.anotacoes,
    [chave]: registro,
  };
  persistirEspelhoLocal();

  if (cache.userId) {
    const { error } = await supabase.from('anotacoes_secao').upsert(
      {
        user_id: cache.userId,
        curso_id: params.courseId,
        secao_id: params.secaoId,
        secao_numero: params.secaoNumero,
        secao_titulo: params.secaoTitulo,
        conteudo: params.texto,
        feedback_ia: params.feedbackIa,
        atualizado_em: agora,
      },
      { onConflict: 'user_id,curso_id,secao_id' }
    );
    if (error) {
      // Fallback caso o ALTER TABLE ainda não tenha sido executado no Supabase
      await supabase.from('anotacoes_secao').upsert(
        {
          user_id: cache.userId,
          curso_id: params.courseId,
          secao_id: params.secaoId,
          secao_numero: params.secaoNumero,
          secao_titulo: params.secaoTitulo,
          conteudo: params.texto,
          atualizado_em: agora,
        },
        { onConflict: 'user_id,curso_id,secao_id' }
      );
    }
  }
}

export function listarAnotacoesUsuario(): AnotacaoSecao[] {
  const dados = carregarEngajamentoUsuario();
  return Object.values(dados.anotacoes).sort((a, b) =>
    b.atualizadoEmIso.localeCompare(a.atualizadoEmIso)
  );
}
