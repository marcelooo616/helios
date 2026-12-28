import { supabase } from '../lib/supabase';
import {
  obterCacheNuvem,
  persistirEspelhoLocal,
  type EstadoPlataformaCache,
  type EstadoProgressoCursoCache,
} from './cacheNuvemUsuario';

export type EstadoProgressoSalvo = EstadoProgressoCursoCache;
export type EstadoPlataformaSalvo = EstadoPlataformaCache;

const PROGRESSO_PADRAO: EstadoProgressoSalvo = {
  secoesConcluidas: [],
  simuladosConcluidos: [],
  itemAtivoId: null,
};

export function carregarEstadoPlataforma(): EstadoPlataformaSalvo {
  return obterCacheNuvem().progresso;
}

export function carregarProgressoCurso(courseId: string): EstadoProgressoSalvo {
  const plataforma = obterCacheNuvem().progresso;
  return plataforma.cursos[courseId] ?? { ...PROGRESSO_PADRAO };
}

/**
 * Atualiza o cache da sessão imediatamente (UX instantânea) e sincroniza as alterações
 * diretamente nas tabelas `progresso_aulas` e `profiles` no PostgreSQL (Supabase).
 */
export function salvarProgressoCurso(
  courseId: string,
  parcial: Partial<EstadoProgressoSalvo>,
  atualizarUltimoCurso = false
): void {
  const cache = obterCacheNuvem();
  const userId = cache.userId;

  const atual = cache.progresso.cursos[courseId] ?? { ...PROGRESSO_PADRAO };
  const secoesAntes = atual.secoesConcluidas;
  const simuladosAntes = atual.simuladosConcluidos;

  const proximoCurso: EstadoProgressoSalvo = {
    secoesConcluidas: parcial.secoesConcluidas ?? atual.secoesConcluidas,
    simuladosConcluidos: parcial.simuladosConcluidos ?? atual.simuladosConcluidos,
    itemAtivoId: parcial.itemAtivoId !== undefined ? parcial.itemAtivoId : atual.itemAtivoId,
    ultimoAcessoIso: parcial.ultimoAcessoIso ?? new Date().toISOString(),
  };

  cache.progresso.cursos[courseId] = proximoCurso;
  if (atualizarUltimoCurso) {
    cache.progresso.ultimoCursoId = courseId;
  }
  persistirEspelhoLocal();

  if (!userId) return;

  // Sincronização assíncrona das seções alteradas em `progresso_aulas`
  if (parcial.secoesConcluidas) {
    const adicionadas = proximoCurso.secoesConcluidas.filter((id) => !secoesAntes.includes(id));
    const removidas = secoesAntes.filter((id) => !proximoCurso.secoesConcluidas.includes(id));

    if (adicionadas.length > 0) {
      void supabase.from('progresso_aulas').upsert(
        adicionadas.map((secaoId) => ({
          user_id: userId,
          curso_id: courseId,
          modulo_id: '',
          secao_id: secaoId,
          tipo: 'secao',
          concluido: true,
          atualizado_em: new Date().toISOString(),
        })),
        { onConflict: 'user_id,curso_id,secao_id,tipo' }
      );
    }

    if (removidas.length > 0) {
      void supabase
        .from('progresso_aulas')
        .delete()
        .eq('user_id', userId)
        .eq('curso_id', courseId)
        .eq('tipo', 'secao')
        .in('secao_id', removidas);
    }
  }

  // Sincronização assíncrona dos simulados concluídos em `progresso_aulas`
  if (parcial.simuladosConcluidos) {
    const adicionados = proximoCurso.simuladosConcluidos.filter(
      (id) => !simuladosAntes.includes(id)
    );
    if (adicionados.length > 0) {
      void supabase.from('progresso_aulas').upsert(
        adicionados.map((moduloId) => ({
          user_id: userId,
          curso_id: courseId,
          modulo_id: moduloId,
          secao_id: moduloId,
          tipo: 'simulado',
          concluido: true,
          atualizado_em: new Date().toISOString(),
        })),
        { onConflict: 'user_id,curso_id,secao_id,tipo' }
      );
    }
  }

  // Atualiza último curso / item ativo em `profiles`
  if (atualizarUltimoCurso || parcial.itemAtivoId !== undefined) {
    const mapaItens: Record<string, string> = {};
    for (const [cid, dados] of Object.entries(cache.progresso.cursos)) {
      if (dados.itemAtivoId) mapaItens[cid] = dados.itemAtivoId;
    }
    void supabase
      .from('profiles')
      .update({
        ultimo_curso_id: cache.progresso.ultimoCursoId,
        ultimo_item_por_curso: mapaItens,
        atualizado_em: new Date().toISOString(),
      })
      .eq('id', userId);
  }
}

export function registrarAcessoCurso(courseId: string, itemAtivoId?: string | null): void {
  salvarProgressoCurso(
    courseId,
    {
      ...(itemAtivoId !== undefined ? { itemAtivoId } : {}),
      ultimoAcessoIso: new Date().toISOString(),
    },
    true
  );
}
