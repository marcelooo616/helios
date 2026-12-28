import { useEffect, useRef } from 'react';

/**
 * Cursor astronômico sutil (anel + ponto estelar) que responde a hover/clique
 * em elementos interativos, inspirado diretamente em nextlevelbuilder.io.
 */
export function CursorGalaxy() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ponteiroFino = window.matchMedia('(pointer: fine)').matches;
    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ponteiroFino || movimentoReduzido) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let rx = window.innerWidth / 2;
    let ry = window.innerHeight / 2;
    let tx = rx;
    let ty = ry;
    let visivel = false;
    let rafId = 0;

    const animar = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      rafId = window.requestAnimationFrame(animar);
    };
    rafId = window.requestAnimationFrame(animar);

    const aoMover = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visivel) {
        visivel = true;
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }
      const alvo = e.target as HTMLElement | null;
      const interativo = Boolean(alvo?.closest('a, button, [role="button"], input, summary'));
      ring.classList.toggle('is-hover', interativo);
    };

    const aoPressionar = () => ring.classList.add('is-down');
    const aoSoltar = () => ring.classList.remove('is-down');
    const aoSair = () => {
      visivel = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    window.addEventListener('mousemove', aoMover, { passive: true });
    window.addEventListener('mousedown', aoPressionar);
    window.addEventListener('mouseup', aoSoltar);
    document.addEventListener('mouseleave', aoSair);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', aoMover);
      window.removeEventListener('mousedown', aoPressionar);
      window.removeEventListener('mouseup', aoSoltar);
      document.removeEventListener('mouseleave', aoSair);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="galaxy-cursor galaxy-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="galaxy-cursor galaxy-cursor-dot" aria-hidden="true" />
    </>
  );
}
