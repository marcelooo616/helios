import { useCallback, useEffect, useState } from 'react';

export type TemaGalaxy = 'dark' | 'light';

const CHAVE_TEMA = 'infraprep_theme_v1';

function lerTemaInicial(): TemaGalaxy {
  if (typeof window === 'undefined') return 'dark';
  const salvo = window.localStorage.getItem(CHAVE_TEMA);
  return salvo === 'light' || salvo === 'dark' ? salvo : 'dark';
}

/**
 * Gerencia o tema dual da skill Galaxy:
 * - 'dark': Deep Space (#06070d) + Starlight Gold (#e9c47e)
 * - 'light': Pergaminho Astronômico (#efe7d6) + Vermelhão (#a3391f)
 */
export function useTemaGalaxy() {
  const [tema, setTema] = useState<TemaGalaxy>(lerTemaInicial);

  useEffect(() => {
    const raiz = document.documentElement;
    raiz.setAttribute('data-theme', tema);
    raiz.style.colorScheme = tema;
    try {
      window.localStorage.setItem(CHAVE_TEMA, tema);
    } catch {
      // Ignora erro de armazenamento em modo privado
    }
  }, [tema]);

  const alterarTema = useCallback((novoTema: TemaGalaxy) => {
    const raiz = document.documentElement;
    raiz.classList.add('theme-anim');
    setTema(novoTema);
    window.setTimeout(() => {
      raiz.classList.remove('theme-anim');
    }, 650);
  }, []);

  return { tema, alterarTema };
}
