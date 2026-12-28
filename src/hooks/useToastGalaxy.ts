import { useCallback, useState } from 'react';
import type { ToastMensagem } from '../types/auth';

/**
 * Hook leve para exibir notificações toast no padrão visual Galaxy.
 */
export function useToastGalaxy() {
  const [toasts, setToasts] = useState<ToastMensagem[]>([]);

  const removerToast = useCallback((id: string) => {
    setToasts((atuais) => atuais.filter((t) => t.id !== id));
  }, []);

  const dispararToast = useCallback(
    (tipo: ToastMensagem['tipo'], titulo: string, descricao?: string) => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setToasts((atuais) => [...atuais.slice(-2), { id, tipo, titulo, descricao }]);
      window.setTimeout(() => {
        setToasts((atuais) => atuais.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  return { toasts, dispararToast, removerToast };
}
