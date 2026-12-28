import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Monitora o percentual de rolagem vertical da área de leitura e reseta ao mudar de seção/tela.
 */
export function useProgressoLeitura(chaveReset: string) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progressoLeitura, setProgressoLeitura] = useState(0);

  useEffect(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    setProgressoLeitura(0);
  }, [chaveReset]);

  const aoRolar = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const maximo = el.scrollHeight - el.clientHeight;
    if (maximo <= 0) {
      setProgressoLeitura(100);
      return;
    }
    setProgressoLeitura(Math.min(100, Math.max(0, Math.round((el.scrollTop / maximo) * 100))));
  }, []);

  return { containerRef, progressoLeitura, aoRolar };
}
