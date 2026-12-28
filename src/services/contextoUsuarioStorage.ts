/**
 * Contexto central de isolamento de chaves do localStorage por userId.
 * Permite que todos os serviços existentes (progresso, quizzes, cronograma e engajamento)
 * isolem dados por conta sem quebrar contratos existentes e com migração silenciosa
 * de dados anônimos anteriores para a primeira conta autenticada.
 */

const CHAVE_LEGADA_MIGRADA = 'helios_migracao_anonima_concluida_v1';

let usuarioAtivoId: string | null = null;

export function definirUsuarioStorageAtivo(userId: string | null): void {
  usuarioAtivoId = userId;
}

export function obterUsuarioStorageAtivo(): string | null {
  return usuarioAtivoId;
}

export function chaveIsolada(base: string, userIdExplicito?: string | null): string {
  const uid = userIdExplicito !== undefined ? userIdExplicito : usuarioAtivoId;
  if (!uid) return base;
  return `helios_u_${uid}_${base}`;
}

/**
 * Migra silenciosamente dados anônimos pré-existentes (progresso, histórico de quizzes
 * e cronograma) para o namespace do primeiro usuário cadastrado/logado, garantindo
 * zero perda de progresso já conquistado antes da criação da conta.
 */
export function migrarDadosAnonimosParaUsuario(userId: string): void {
  if (typeof window === 'undefined' || !userId) return;

  try {
    if (window.localStorage.getItem(CHAVE_LEGADA_MIGRADA)) return;

    const chavesParaMigrar = [
      'plataforma_estudos_progresso_v2',
      'ccna_itn_progresso_v1',
      'ccna_itn_quiz_historico_v1',
      'ccna_itn_cronograma_v1',
    ];

    let migrouAlgo = false;
    for (const chave of chavesParaMigrar) {
      const valorBruto = window.localStorage.getItem(chave);
      if (!valorBruto) continue;

      const chaveDestino =
        chave === 'ccna_itn_progresso_v1'
          ? null
          : chaveIsolada(chave, userId);

      if (chaveDestino && !window.localStorage.getItem(chaveDestino)) {
        window.localStorage.setItem(chaveDestino, valorBruto);
        migrouAlgo = true;
      }
    }

    if (migrouAlgo) {
      window.localStorage.setItem(CHAVE_LEGADA_MIGRADA, userId);
    }
  } catch {
    // Ignora restrições de armazenamento local
  }
}

/**
 * Remove todos os dados isolados de um usuário (usado na exclusão de conta).
 */
export function limparDadosDoUsuario(userId: string): void {
  if (typeof window === 'undefined' || !userId) return;
  try {
    const prefixo = `helios_u_${userId}_`;
    const remover: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(prefixo)) remover.push(k);
    }
    for (const k of remover) {
      window.localStorage.removeItem(k);
    }
  } catch {
    // Ignora restrições de armazenamento local
  }
}
