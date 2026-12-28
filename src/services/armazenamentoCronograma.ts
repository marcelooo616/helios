import { supabase } from '../lib/supabase';
import type { Course } from '../types/course';
import type { ConfiguracaoRotina, CronogramaSalvo } from '../types/cronograma';
import { obterCacheNuvem, persistirEspelhoLocal } from './cacheNuvemUsuario';
import { obterDataHojeIso } from './datasCronograma';

export function criarConfiguracaoPadrao(cursos: Course[]): ConfiguracaoRotina {
  return {
    dataInicio: obterDataHojeIso(),
    horarioInicio: '14:00',
    diasAtivos: [1, 2, 3, 4, 5, 6],
    modoHoras: 'unico',
    horasUnicasPorDia: 2,
    horasPorDiaSemana: {
      0: 1,
      1: 2,
      2: 2,
      3: 2,
      4: 2,
      5: 2,
      6: 3,
    },
    minutosPorSecao: 30,
    minutosPorSimulado: 45,
    cursosIncluidos: cursos.map((c) => c.id),
    modulosIncluidos: cursos.flatMap((c) => c.modules.map((m) => m.id)),
  };
}

export function carregarCronogramaSalvo(): CronogramaSalvo | null {
  return obterCacheNuvem().cronograma;
}

/**
 * Atualiza o cronograma na sessão e persiste em `cronograma_usuario` (JSONB) no Supabase.
 */
export function salvarCronograma(cronograma: CronogramaSalvo): void {
  const cache = obterCacheNuvem();
  cache.cronograma = cronograma;
  persistirEspelhoLocal();

  if (!cache.userId) return;

  void supabase.from('cronograma_usuario').upsert(
    {
      user_id: cache.userId,
      dados: cronograma,
      atualizado_em: new Date().toISOString(),
    },
    { onConflict: 'user_id' }
  );
}
