import type { CSSProperties } from 'react';

interface TecnologiaOrbital {
  nome: string;
  categoria: string;
  top: string;
  left: string;
  dx: string;
  dy: string;
  dr: string;
  dur: string;
  delay: string;
  cor: string;
  icone: React.ReactNode;
}

const TECNOLOGIAS: TecnologiaOrbital[] = [
  {
    nome: 'HTML5',
    categoria: 'Web',
    top: '14%',
    left: '8%',
    dx: '14px',
    dy: '-16px',
    dr: '3deg',
    dur: '13s',
    delay: '0s',
    cor: '#e34f26',
    icone: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" />
        <path d="M16 7.5H8.5l.4 4h6.7l-.5 5-3.1 1-3.1-1-.2-2" />
      </svg>
    ),
  },
  {
    nome: 'CSS3',
    categoria: 'Estilos',
    top: '62%',
    left: '12%',
    dx: '-12px',
    dy: '-18px',
    dr: '-2.5deg',
    dur: '15s',
    delay: '-3s',
    cor: '#38bdf8',
    icone: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" />
        <path d="M8 7.5h8l-.6 4H9m6.4 0l-.5 4.8-2.9.9-2.9-.9-.2-2" />
      </svg>
    ),
  },
  {
    nome: 'GitHub',
    categoria: 'Versionamento',
    top: '18%',
    left: '31%',
    dx: '16px',
    dy: '14px',
    dr: '2deg',
    dur: '16s',
    delay: '-5s',
    cor: '#ece6d6',
    icone: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    ),
  },
  {
    nome: 'TypeScript',
    categoria: 'Tipagem',
    top: '56%',
    left: '35%',
    dx: '-14px',
    dy: '-12px',
    dr: '3.2deg',
    dur: '14s',
    delay: '-2s',
    cor: '#60a5fa',
    icone: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7.5 11.5h5M10 11.5V17M14.5 16.2c.5.5 1.2.8 2 .8 1.1 0 1.8-.5 1.8-1.4 0-.9-.6-1.2-1.8-1.5-1.1-.3-1.7-.7-1.7-1.5 0-.8.7-1.4 1.7-1.4.7 0 1.3.2 1.7.6" />
      </svg>
    ),
  },
  {
    nome: 'Python',
    categoria: 'Automação',
    top: '12%',
    left: '56%',
    dx: '12px',
    dy: '16px',
    dr: '-3deg',
    dur: '17s',
    delay: '-7s',
    cor: '#e9c47e',
    icone: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3c-3 0-3 1.5-3 3v2h5v1H7.5C5.5 9 4 10.5 4 12.5S5.5 16 7.5 16H9v-2c0-1.5 1.2-2.5 3-2.5h3c1.5 0 2.5-1 2.5-2.5V6c0-1.8-1.5-3-5.5-3z" />
        <path d="M12 21c3 0 3-1.5 3-3v-2h-5v-1h6.5c2 0 3.5-1.5 3.5-3.5S18.5 8 16.5 8H15v2c0 1.5-1.2 2.5-3 2.5H9c-1.5 0-2.5 1-2.5 2.5v3c0 1.8 1.5 3 5.5 3z" />
      </svg>
    ),
  },
  {
    nome: 'Linux',
    categoria: 'Servidores',
    top: '64%',
    left: '58%',
    dx: '15px',
    dy: '-15px',
    dr: '2.4deg',
    dur: '15.5s',
    delay: '-4s',
    cor: '#f59e0b',
    icone: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 10l3 2.5L7 15M12.5 15h4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    nome: 'Redes / CCNA',
    categoria: 'Infraestrutura',
    top: '20%',
    left: '79%',
    dx: '-14px',
    dy: '14px',
    dr: '-2.2deg',
    dur: '13.5s',
    delay: '-1.5s',
    cor: '#e9c47e',
    icone: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    nome: 'Docker',
    categoria: 'Containers',
    top: '60%',
    left: '81%',
    dx: '-12px',
    dy: '-14px',
    dr: '2.8deg',
    dur: '16.5s',
    delay: '-6s',
    cor: '#38bdf8',
    icone: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 13h18c-.5 4-3.5 6.5-8.5 6.5S4 17 3 13z" />
        <path d="M6 10h3v3H6zM10 10h3v3h-3zM14 10h3v3h-3zM10 7h3v3h-3z" />
      </svg>
    ),
  },
  {
    nome: 'SQL',
    categoria: 'Dados',
    top: '38%',
    left: '21%',
    dx: '10px',
    dy: '-12px',
    dr: '-2deg',
    dur: '18s',
    delay: '-8s',
    cor: '#8dd1a4',
    icone: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <ellipse cx="12" cy="6" rx="7.5" ry="3" />
        <path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
        <path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
      </svg>
    ),
  },
  {
    nome: 'JavaScript',
    categoria: 'Runtime',
    top: '39%',
    left: '69%',
    dx: '-10px',
    dy: '13px',
    dr: '2.6deg',
    dur: '14.5s',
    delay: '-9s',
    cor: '#f1be59',
    icone: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M10.5 10.5v5c0 1.2-.6 1.8-1.6 1.8-.6 0-1.1-.2-1.4-.6M14 16.2c.5.5 1.1.8 1.9.8 1.1 0 1.8-.5 1.8-1.4 0-.8-.5-1.2-1.7-1.5-1.1-.3-1.7-.7-1.7-1.5 0-.8.7-1.4 1.6-1.4.7 0 1.2.2 1.6.6" />
      </svg>
    ),
  },
];

/**
 * Palco espacial com ícones vetoriais de linguagens e tecnologias de TI
 * flutuando suavemente à deriva em gravidade zero (respeita prefers-reduced-motion).
 */
export function OrbitaTecnologias() {
  return (
    <div className="galaxy-card relative overflow-hidden">
      {/* Órbitas sutis de fundo */}
      <svg
        viewBox="0 0 1200 420"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        aria-hidden="true"
      >
        <ellipse
          cx="600"
          cy="210"
          rx="520"
          ry="150"
          fill="none"
          stroke="var(--line-2)"
          strokeDasharray="3 7"
        />
        <ellipse
          cx="600"
          cy="210"
          rx="340"
          ry="100"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.28"
          strokeDasharray="5 6"
          transform="rotate(-8 600 210)"
        />
        <line x1="0" y1="210" x2="1200" y2="210" stroke="var(--line)" strokeDasharray="2 6" />
      </svg>

      {/* Desktop: flutuando livremente em coordenadas espaciais */}
      <div className="relative hidden h-[380px] w-full md:block">
        {TECNOLOGIAS.map((tec) => {
          const estilo = {
            top: tec.top,
            left: tec.left,
            '--dx': tec.dx,
            '--dy': tec.dy,
            '--dr': tec.dr,
            '--dur': tec.dur,
            '--delay': tec.delay,
          } as CSSProperties;

          return (
            <div
              key={tec.nome}
              style={estilo}
              className="galaxy-float-item group absolute flex items-center gap-3 rounded-[2px] border border-[var(--line-2)] bg-[var(--surface-2)] px-4 py-2.5 shadow-[var(--shadow)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--accent)]"
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)]/70 transition-transform duration-500 group-hover:scale-110"
                style={{ color: tec.cor }}
                aria-hidden="true"
              >
                {tec.icone}
              </span>
              <div>
                <p className="text-xs font-medium text-[var(--ink)]">{tec.nome}</p>
                <p className="galaxy-mono text-[9px] text-[var(--ink-3)]">{tec.categoria}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile: grade compacta mantendo a flutuação sutil */}
      <div className="relative grid grid-cols-2 gap-3 p-5 md:hidden">
        {TECNOLOGIAS.map((tec) => (
          <div
            key={tec.nome}
            className="flex items-center gap-2.5 rounded-[2px] border border-[var(--line-2)] bg-[var(--surface-2)] px-3 py-2.5 backdrop-blur-md"
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)]/70"
              style={{ color: tec.cor }}
              aria-hidden="true"
            >
              {tec.icone}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-[var(--ink)]">{tec.nome}</p>
              <p className="galaxy-mono truncate text-[9px] text-[var(--ink-3)]">{tec.categoria}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
