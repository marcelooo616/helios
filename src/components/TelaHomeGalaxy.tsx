import { useEffect, useState } from 'react';
import { ArrowRight, Play, ShieldCheck, Target, User } from 'lucide-react';
import { OrbitaTecnologias } from './OrbitaTecnologias';
import { PlanisferioHero } from './PlanisferioHero';

interface TelaHomeGalaxyProps {
  temProgresso: boolean;
  aoIrParaCursos: () => void;
  aoRetomarUltimoEstudo: () => void;
  aoIrParaPerfil: () => void;
}

function formatarCoordenadaCeleste(clientX: number, clientY: number): string {
  const w = Math.max(window.innerWidth, 1);
  const h = Math.max(window.innerHeight, 1);
  const raHorasTotal = (clientX / w) * 24;
  const raH = Math.floor(raHorasTotal);
  const raM = Math.floor((raHorasTotal - raH) * 60);
  const raS = Math.floor(((raHorasTotal - raH) * 60 - raM) * 60);

  const decGrausTotal = (0.5 - clientY / h) * 180;
  const sinal = decGrausTotal >= 0 ? '+' : '−';
  const absDec = Math.abs(decGrausTotal);
  const decG = Math.floor(absDec);
  const decM = Math.floor((absDec - decG) * 60);

  const p2 = (n: number) => String(n).padStart(2, '0');
  return `RA ${p2(raH)}h ${p2(raM)}m ${p2(raS)}s · Dec ${sinal}${p2(decG)}° ${p2(decM)}′`;
}

/**
 * Home editorial completa da plataforma Helios:
 * - Dobra 0 (Hero): 100% clean com Planisfério rotativo, coordenadas ao vivo e CTA direto.
 * - Capítulo I: Sobre a Helios (foco em cursos de TI).
 * - Capítulo II: Ecossistema de tecnologias flutuando à deriva no espaço.
 * - Capítulo III: Qualidade das questões focadas em concursos públicos (Cesgranrio).
 */
export function TelaHomeGalaxy({
  temProgresso,
  aoIrParaCursos,
  aoRetomarUltimoEstudo,
  aoIrParaPerfil,
}: TelaHomeGalaxyProps) {
  const [coordenadaCursor, setCoordenadaCursor] = useState('RA 12h 00m 00s · Dec +00° 00′');

  useEffect(() => {
    const aoMover = (e: MouseEvent) => {
      setCoordenadaCursor(formatarCoordenadaCeleste(e.clientX, e.clientY));
    };
    window.addEventListener('mousemove', aoMover, { passive: true });
    return () => window.removeEventListener('mousemove', aoMover);
  }, []);

  return (
    <div className="relative w-full">
      {/* DOBRA 0 — HERO CLEAN */}
      <section className="relative flex min-h-[calc(100dvh-4rem)] w-full flex-col justify-between overflow-hidden px-5 py-8 sm:px-8 sm:py-12">
        <PlanisferioHero className="absolute top-[38%] left-[64%] h-[min(78vmin,680px)] w-[min(78vmin,680px)] -translate-x-1/2 -translate-y-1/2" />

        {/* Metadados Astronômicos Superiores */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1240px] items-start justify-between gap-4">
          <div className="galaxy-mono leading-relaxed text-[var(--ink-3)]">
            <p>Ch. 0 — Observatório de Estudos</p>
            <p className="text-[var(--ink-2)]">Tecnologia da Informação · Concursos</p>
          </div>

          <div className="galaxy-mono hidden text-right leading-relaxed text-[var(--ink-3)] sm:block">
            <p>Posição do cursor</p>
            <p className="tabular-nums text-[var(--ink-2)]">{coordenadaCursor}</p>
          </div>
        </div>

        {/* Composição Editorial Principal */}
        <div className="galaxy-fade-up relative z-10 mx-auto my-auto grid w-full max-w-[1240px] grid-cols-1 items-end gap-10 py-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <div className="mb-6 inline-flex items-center gap-2.5">
              <span className="galaxy-pulse" aria-hidden="true" />
              <span className="galaxy-mono text-[var(--ink-3)]">
                Plataforma de formação técnica em TI e aprovação
              </span>
            </div>

            <h1 className="galaxy-display max-w-[13ch] text-[clamp(2.8rem,1.4rem+5.2vw,6.4rem)] font-light leading-[0.96] text-[var(--ink)]">
              Todo domínio começa em um único{' '}
              <em className="font-normal text-[var(--accent)]">ponto de luz.</em>
            </h1>
          </div>

          <div className="flex flex-col gap-6 pb-2 lg:col-span-4">
            <p className="max-w-[36ch] text-[15px] leading-[1.7] text-[var(--ink-2)]">
              Estude com clareza absoluta: cursos de Tecnologia da Informação, leitura sem
              distrações e simulados calibrados para concursos de alto nível.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={aoIrParaCursos}
                className="galaxy-btn-primary group min-h-[50px] px-7 text-sm"
              >
                <span>Ir para Meus Cursos</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              {temProgresso ? (
                <button
                  type="button"
                  onClick={aoRetomarUltimoEstudo}
                  className="galaxy-btn-ghost min-h-[50px] px-5 text-xs"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Continuar aula</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={aoIrParaPerfil}
                  className="galaxy-btn-ghost min-h-[50px] px-5 text-xs"
                >
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Meu Perfil</span>
                </button>
              )}
            </div>

            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-[var(--ink-3)]">
              <li className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span>Cursos de TI</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span>Questões Padrão Banca</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span>Cronograma Integrado</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Indicador "Role para iluminar" */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1240px] items-center justify-between border-t border-[var(--line)] pt-5">
          <span className="galaxy-mono text-[var(--ink-3)]">Helios</span>

          <div className="hidden items-center gap-2.5 sm:inline-flex" aria-hidden="true">
            <span className="h-3.5 w-[1px] bg-gradient-to-b from-[var(--accent)] to-transparent" />
            <span className="galaxy-mono text-[var(--ink-3)]">Role para iluminar o céu</span>
          </div>

          <button
            type="button"
            onClick={aoIrParaPerfil}
            className="galaxy-mono text-[var(--ink-2)] transition-colors hover:text-[var(--accent)]"
          >
            Ver estatísticas no Perfil →
          </button>
        </div>
      </section>

      {/* CAPÍTULO I — SOBRE A PLATAFORMA (CURSOS DE TI) */}
      <section className="relative z-10 mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="galaxy-plate mb-10">
          <span className="rn">I</span>
          <span className="rule" />
          <span className="galaxy-mono text-[var(--ink-3)]">Sobre a Helios</span>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="galaxy-display max-w-[16ch] text-4xl font-light leading-[1.04] text-[var(--ink)] sm:text-5xl">
              Feita para quem estuda{' '}
              <em className="font-normal text-[var(--accent)]">Tecnologia da Informação</em> a
              sério.
            </h2>
            <p className="mt-5 max-w-[50ch] text-sm leading-[1.78] text-[var(--ink-2)] sm:text-[15px]">
              A <strong className="font-medium text-[var(--ink)]">Helios</strong> nasceu para
              eliminar o ruído das plataformas genéricas. Cada trilha combina fundamentos sólidos
              de engenharia — de Redes de Computadores e Linux a Programação, Segurança e Cloud —
              com leitura editorial limpa, diagramas técnicos e revisão orientada por dados.
            </p>
          </div>

          <div className="lg:col-span-6">
            <ul className="divide-y divide-[var(--line)] border-y border-[var(--line-2)]">
              <li className="grid grid-cols-[2.25rem_1fr] gap-3 py-5">
                <span className="galaxy-display text-2xl italic leading-none text-[var(--accent)]">
                  α
                </span>
                <div>
                  <h3 className="text-sm font-medium text-[var(--ink)]">
                    Profundidade de mercado, zero superficialidade
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">
                    Conteúdo estruturado em módulos progressivos com tabelas comparativas, comandos
                    CLI reais e arquitetura aplicada ao dia a dia de infraestrutura e dev.
                  </p>
                </div>
              </li>

              <li className="grid grid-cols-[2.25rem_1fr] gap-3 py-5">
                <span className="galaxy-display text-2xl italic leading-none text-[var(--accent)]">
                  β
                </span>
                <div>
                  <h3 className="text-sm font-medium text-[var(--ink)]">
                    Ambiente de leitura sem distrações
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">
                    Tipografia calibrada para longas sessões de estudo, modo escuro espacial ou
                    pergaminho claro, e progresso salvo automaticamente no seu navegador.
                  </p>
                </div>
              </li>

              <li className="grid grid-cols-[2.25rem_1fr] gap-3 py-5">
                <span className="galaxy-display text-2xl italic leading-none text-[var(--accent)]">
                  γ
                </span>
                <div>
                  <h3 className="text-sm font-medium text-[var(--ink)]">
                    Ritmo real com Cronograma Inteligente
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">
                    Distribua aulas e simulados nos seus dias disponíveis e recalcule pendências
                    com um clique sempre que a rotina apertar.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CAPÍTULO II — ECOSSISTEMA DE TI FLUTUANDO À DERIVA NO ESPAÇO */}
      <section className="relative z-10 mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="galaxy-plate mb-8">
          <span className="rn">II</span>
          <span className="rule" />
          <span className="galaxy-mono text-[var(--ink-3)]">Ecossistema em Órbita</span>
        </div>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="galaxy-display text-4xl font-light leading-[1.06] text-[var(--ink)] sm:text-5xl">
              Tecnologias que formam a{' '}
              <em className="font-normal text-[var(--accent)]">constelação de TI</em>
            </h2>
          </div>
          <p className="max-w-[42ch] text-xs leading-relaxed text-[var(--ink-2)] sm:text-sm">
            Arquitetura modular pronta para conectar trilhas de redes, desenvolvimento web,
            sistemas operacionais, containers e bancos de dados.
          </p>
        </div>

        <OrbitaTecnologias />
      </section>

      {/* CAPÍTULO III — QUALIDADE DAS QUESTÕES PARA CONCURSOS */}
      <section className="relative z-10 mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-28">
        <div className="galaxy-plate mb-10">
          <span className="rn">III</span>
          <span className="rule" />
          <span className="galaxy-mono text-[var(--ink-3)]">Rigor em Concursos Públicos</span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="galaxy-display max-w-[15ch] text-4xl font-light leading-[1.04] text-[var(--ink)] sm:text-5xl">
              Questões calibradas para{' '}
              <em className="font-normal text-[var(--accent)]">bancas de elite.</em>
            </h2>
            <p className="mt-5 text-sm leading-[1.78] text-[var(--ink-2)]">
              Nada de perguntas decoradas ou alternativas óbvias. Cada bateria de fixação e
              simulado final segue auditoria rigorosa no estilo{' '}
              <strong className="font-medium text-[var(--ink)]">
                Fundação Cesgranrio (Petrobras — Ênfase 5)
              </strong>
              , treinando você para reconhecer armadilhas reais de prova.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={aoIrParaCursos}
                className="galaxy-btn-primary group px-6 py-3 text-xs"
              >
                <span>Começar a praticar</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={aoIrParaPerfil}
                className="galaxy-btn-ghost px-5 py-3 text-xs"
              >
                <span>Ver Raio-X no Perfil</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <article className="galaxy-card p-6">
              <div className="flex items-center justify-between">
                <span className="galaxy-mono text-[var(--accent)]">01 · Cenário Real</span>
                <Target className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              </div>
              <h3 className="galaxy-display mt-3 text-2xl font-medium text-[var(--ink)]">
                Enunciados operacionais
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-2)]">
                Situações práticas de infraestrutura, topologias, comandos CLI e cálculos validados
                — exatamente como cai nas provas de Analista de Sistemas.
              </p>
            </article>

            <article className="galaxy-card p-6">
              <div className="flex items-center justify-between">
                <span className="galaxy-mono text-[var(--accent)]">02 · Zero Spoiler</span>
                <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              </div>
              <h3 className="galaxy-display mt-3 text-2xl font-medium text-[var(--ink)]">
                Análise de 6 distratores
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-2)]">
                Após o envio, cada alternativa incorreta revela a técnica usada pela banca
                (Meia-verdade, Inversão de conceitos irmãos, Restrição indevida e outras).
              </p>
            </article>

            <article className="galaxy-card p-6 sm:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
                <span className="galaxy-mono text-[var(--accent)]">
                  03 · Meta Competitiva Petrobras
                </span>
                <span className="galaxy-mono text-[var(--success)]">Referência ≥ 80%</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--ink-2)] sm:text-sm">
                Seu desempenho é consolidado automaticamente no{' '}
                <strong className="font-medium text-[var(--ink)]">Perfil</strong>: o Raio-X
                identifica em quais tópicos e pegadinhas você mais erra e gera atalhos diretos para
                revisar a seção exata da aula.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* RODAPÉ FINAL DA HOME */}
      <footer className="relative z-10 mx-auto max-w-[1240px] px-5 pt-6 pb-16 sm:px-8">
        <div className="galaxy-card flex flex-col items-center justify-between gap-6 px-6 py-10 text-center sm:flex-row sm:px-10 sm:text-left">
          <div>
            <p className="galaxy-mono text-[var(--accent)]">Pronto para começar?</p>
            <h2 className="galaxy-display mt-1 text-3xl font-light text-[var(--ink)] sm:text-4xl">
              Explore suas trilhas na <em className="font-normal text-[var(--accent)]">Helios.</em>
            </h2>
          </div>

          <button
            type="button"
            onClick={aoIrParaCursos}
            className="galaxy-btn-primary group shrink-0 px-7 py-3.5 text-sm"
          >
            <span>Acessar Meus Cursos</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </footer>
    </div>
  );
}
