import { useEffect, useRef } from 'react';

const HORAS_PLANISFERIO = [
  { label: '0h', x: 0, y: -428 },
  { label: '2h', x: 216, y: -370.1 },
  { label: '4h', x: 374.1, y: -212 },
  { label: '6h', x: 432, y: 4 },
  { label: '8h', x: 374.1, y: 220 },
  { label: '10h', x: 216, y: 378.1 },
  { label: '12h', x: 0, y: 436 },
  { label: '14h', x: -216, y: 378.1 },
  { label: '16h', x: -374.1, y: 220 },
  { label: '18h', x: -432, y: 4 },
  { label: '20h', x: -374.1, y: -212 },
  { label: '22h', x: -216, y: -370.1 },
];

interface PlanisferioHeroProps {
  className?: string;
}

/**
 * Planisfério / Bússola astronômica minimalista:
 * - Linhas ultrafinas e coordenadas horárias 0h–22h
 * - Rotação suave acoplada ao scroll do mouse (com inércia)
 * - Expõe [data-compass-center="true"] para o Canvas desenhar o ponto de luz
 *   de difração óptica e emitir as micro-estrelas exatamente desse ponto
 */
export function PlanisferioHero({ className = '' }: PlanisferioHeroProps) {
  const grupoRotRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (movimentoReduzido) return;

    let anguloAtual = 0;
    let velocidadeScroll = 0;
    let rafId = 0;

    const aoWheel = (e: WheelEvent) => {
      const delta = Math.max(-120, Math.min(120, e.deltaY));
      velocidadeScroll += delta * 0.008;
    };

    window.addEventListener('wheel', aoWheel, { passive: true });

    const animar = () => {
      anguloAtual += 0.02 + velocidadeScroll;
      velocidadeScroll *= 0.92;

      if (grupoRotRef.current) {
        grupoRotRef.current.style.transform = `rotate(${anguloAtual.toFixed(3)}deg)`;
      }
      rafId = window.requestAnimationFrame(animar);
    };

    rafId = window.requestAnimationFrame(animar);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', aoWheel);
    };
  }, []);

  return (
    <div className={`galaxy-planisphere ${className}`} aria-hidden="true">
      {/* Âncora exata do centro da bússola para o ponto de luz e expansão no Canvas */}
      <span
        data-compass-center="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2"
      />

      <div className="galaxy-planisphere-intro h-full w-full">
        <svg viewBox="-500 -500 1000 1000" className="h-full w-full overflow-visible">
          <g ref={grupoRotRef} style={{ transformOrigin: '0px 0px' }}>
            <circle className="pl-faint" r="486" strokeWidth="0.9" />
            <circle
              className="pl-tick"
              r="474"
              pathLength={360}
              strokeDasharray=".07 .93"
              strokeWidth="12"
              opacity=".62"
            />
            <circle
              className="pl-tick"
              r="469"
              pathLength={72}
              strokeDasharray=".035 .965"
              strokeWidth="22"
              opacity=".8"
            />
            <circle className="pl-faint" r="456" strokeWidth="0.9" />
            <g>
              {HORAS_PLANISFERIO.map((h) => (
                <text key={h.label} x={h.x} y={h.y} textAnchor="middle">
                  {h.label}
                </text>
              ))}
            </g>
            <circle className="pl-faint" r="330" strokeDasharray="2 7" strokeWidth="0.8" />
            <circle className="pl-faint" r="200" strokeDasharray="2 7" strokeWidth="0.8" />
            <circle className="pl-faint" r="80" strokeDasharray="1 5" strokeWidth="0.7" />
            <path className="pl-faint" d="M-456 0H456M0-456V456" strokeDasharray="1 6" strokeWidth="0.7" />
            <ellipse
              className="pl-ecl"
              rx="450"
              ry="150"
              transform="rotate(-23.4)"
              strokeDasharray="5 6"
              strokeWidth="0.9"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
