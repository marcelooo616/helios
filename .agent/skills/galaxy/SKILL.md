---
name: galaxy
description: Sistema de design autoral "Observatório Astronômico / Carta Celeste" extraído de nextlevelbuilder.io ("Single Point of Light"). Use para aplicar estética cósmica editorial de alto luxo técnico (Dark Deep Space + Starlight Gold e Light Parchment + Vermilion), tipografia Cormorant Garamond + Be Vietnam Pro + JetBrains Mono, céu estrelado SVG/Canvas, graticule celeste, planisfério rotativo, divisórias de capítulo com numerais romanos, botões pílula com halo luminoso e micro-interações expo-out.
---

# Skill Galaxy — Design System "Carta Celeste & Ponto de Luz"

Esta skill codifica o sistema visual completo extraído por engenharia reversa de `nextlevelbuilder.io`. A estética funde **cartografia astronômica clássica** (planisférios, coordenadas celestes `RA/Dec`, numerais romanos e letras gregas) com **engenharia moderna de interface** (glassmorphism translúcido, `color-mix(in oklab)`, curvas `expo-out`, `tabular-nums` e canvas estelar).

**Regra de ouro:** Nada de roxo neon genérico de IA, nada de preto puro `#000000` nem branco puro `#FFFFFF`. O escuro é **índigo abissal (`#06070d`)** com tinta **marfim estelar (`#ece6d6`)** e acento **ouro estelar (`#e9c47e`)**.

---

## 1. Paleta Oficial e Tokens CSS (Dual Theme)

Sempre declare ambos os temas (com `data-theme="dark"` como padrão para ambientes de foco prolongado, podendo oferecer alternância suave para `light` — pergaminho astronômico):

```css
:root {
  /* Tipografia */
  --f-display: "Cormorant Garamond", "Iowan Old Style", "Times New Roman", serif;
  --f-sans: "Be Vietnam Pro", system-ui, -apple-system, "Segoe UI", sans-serif;
  --f-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;

  /* Curvas e Timings Assinatura */
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-quart: cubic-bezier(0.25, 1, 0.5, 1);
  --d-1: 0.14s;
  --d-2: 0.26s;
  --d-3: 0.6s;
  --d-4: 1s;

  /* Escala Tipográfica Fluida */
  --t-xs: 0.6875rem;
  --t-sm: 0.8125rem;
  --t-base: 1rem;
  --t-md: 1.0625rem;
  --t-lg: clamp(1.125rem, 1.02rem + 0.35vw, 1.3rem);
  --t-xl: clamp(1.4rem, 1.15rem + 0.9vw, 1.9rem);
  --t-2xl: clamp(1.9rem, 1.35rem + 2vw, 3rem);
  --t-3xl: clamp(2.4rem, 1.5rem + 3.6vw, 4.75rem);
  --t-4xl: clamp(2.6rem, 1.2rem + 5.6vw, 7.25rem);

  /* Geometria e Grid */
  --wrap: 1240px;
  --gutter: clamp(1.25rem, 4vw, 3rem);
  --header-h: 64px;
  --r-1: 2px;         /* Cards e contêineres: cantos arquiteturais secos */
  --r-pill: 999px;    /* Botões, controles segmentados e badges */
}

/* MODO ESCURO — Deep Space & Starlight Gold */
[data-theme="dark"] {
  color-scheme: dark;
  --bg: #06070d;
  --bg-2: #0b0d18;
  --surface: #0d0f1cc7;        /* Translúcido sobre o céu estrelado */
  --surface-2: #131628e6;      /* Popovers, toasts e modais */
  --ink: #ece6d6;              /* Marfim estelar (nunca #fff puro) */
  --ink-2: #bdb7aa;            /* Texto secundário */
  --ink-3: #8d8a9f;            /* Metadados, coordenadas e legendas */
  --line: #ece6d61c;           /* Hairline sutil (~11% opacidade) */
  --line-2: #ece6d638;         /* Hairline forte / hover (~22% opacidade) */
  --accent: #e9c47e;           /* Ouro estelar */
  --accent-2: #f4dcaa;         /* Ouro estelar brilhante (hover) */
  --cta-bg: #e9c47e;
  --cta-fg: #16110a;           /* Ébano quente de altíssimo contraste */
  --cta-bg-h: #f4dcaa;
  --glow: #e9c47e80;
  --star: #fff6e4;             /* Núcleo incandescente de estrelas */
  --sel: #e9c47e4d;
  --shadow: 0 30px 60px -30px #000c;
  --success: #8dd1a4;
  --warning: #f1be59;
  --destructive: #f0897a;
}

/* MODO CLARO — Pergaminho Astronômico & Vermelhão */
[data-theme="light"] {
  color-scheme: light;
  --bg: #efe7d6;
  --bg-2: #e6dbc4;
  --surface: #f6f0e3db;
  --surface-2: #faf6ecf0;
  --ink: #1c2947;              /* Azul-marinho nanquim */
  --ink-2: #3a4563;
  --ink-3: #59617b;
  --line: #1c294726;
  --line-2: #1c29474d;
  --accent: #a3391f;           /* Vermelhão cartográfico */
  --accent-2: #c2502f;
  --cta-bg: #1c2947;
  --cta-fg: #f6f0e3;
  --cta-bg-h: #2b3b63;
  --glow: #a3391f40;
  --star: #a3391f;
  --sel: #a3391f2e;
  --shadow: 0 24px 40px -28px #3c280a73;
}
```

---

## 2. Sistema Tipográfico (3 Vozes)

Carregue no `index.html`:
- `Cormorant Garamond` (`300`, `400`, `500`, `600`, incluindo *italic*)
- `Be Vietnam Pro` (`400`, `500`, `600`)
- `JetBrains Mono` (`400`, `500`)

Regras de aplicação:
1. **Títulos Display (`Cormorant Garamond`):**
   - `font-weight: 300` (Light) em `H1` e `H2` monumentais (`line-height: 0.98`, `letter-spacing: -0.02em`, `text-wrap: balance`).
   - Palavras-chave de destaque usam `<em>` em itálico (`font-weight: 400`).
   - Números de destaque (estatísticas, contadores, preços) usam `Cormorant Garamond` com `font-variant-numeric: tabular-nums lining-nums`.
   - Marcadores ordinais usam numerais romanos (`I`, `II`, `III`) ou letras gregas (`α`, `β`, `γ`) em itálico com cor `var(--accent)`.
2. **Corpo e UI (`Be Vietnam Pro`):**
   - Leitura longa e descrições em `var(--ink-2)`, `line-height: 1.55–1.7`, largura máxima controlada (`65ch–68ch`).
3. **Telemetria e Etiquetas (`JetBrains Mono`):**
   - Classe `.mono`: `font-size: 0.6875rem`, `letter-spacing: 0.08em`, `text-transform: uppercase`, cor `var(--ink-3)`.
   - Usada em breadcrumbs, coordenadas, códigos de módulo, badges de status e cabeçalhos de tabela.

---

## 3. Camadas Atmosféricas Fotorealistas (O Efeito "Galaxy")

A profundidade visual é construída por **3 camadas fixas (`pointer-events: none`)** atrás do conteúdo (`z-index: 0` e `1`), seguindo rigorosamente o princípio **"Single Point of Light"** (nunca cartunizado):

**Proibições explícitas:**
- Nunca espalhar estrelas grandes/cartunizadas na tela antes do scroll.
- Nunca desenhar linhas de "teia de aranha / constelação" seguindo o cursor (visual genérico).
- Nunca usar estrela de 4 pontas grossa em SVG no centro do planisfério; use **difração óptica sub-pixel em Canvas**.

### Camada 1: Motor WebGL com 3 Shaders GLSL (`<canvas id="sky">`)
Implementação fiel ao motor original de `nextlevelbuilder.io` (GPU 60fps, `premultipliedAlpha: true`, `blendFunc(ONE, ONE_MINUS_SRC_ALPHA)`):

1. **Shader 1 — Nebulosa FBM de 5 Oitavas com Domain Warping (Dark) + Pergaminho Orgânico (Light):**
   - Usa `fbm` de 5 oitavas com deslocamento acoplado ao scroll (`q = uv + vec2(0., uScroll * .12)`):
     - `f1 = fbm(q * 1.35 + vec2(t, -t * .6))`
     - `f2 = fbm(q * 2.6 + f1 * 1.8 - vec2(t * .7, 0.))`
   - **Dark:** base `vec3(.022, .026, .05)` + nuvem violeta `vec3(.17, .10, .30)` + nuvem azul-petróleo `vec3(.04, .12, .17)` + vinheta `1. - r2 * 1.1` + dithering grain.
   - **Light:** pergaminho `vec3(.937, .906, .839)` com manchas sutis `fbm(q * 4.5 + 3.)` e granulação fina.
   - Transição contínua entre os temas via `mix(d, l, uLight)`.

2. **Shader 2 — Point Sprites com Difração Óptica + Galáxia Espiral de 2 Braços:**
   - **Estado inicial (`split = 0`):** todas as `520` estrelas (`240` no mobile) ficam comprimidas no centro exato da bússola (`[data-compass-center="true"]`) com `alpha = 0`, deixando visível **apenas a estrela-hero (`vK = 2`, tamanho `7.5`)** com duplo halo exponencial e spikes de difração óptica (`exp(-abs(pc.y)/(.6*uDpr)) * exp(-abs(pc.x)/(R*3.4))` no dark; anel + 8 raios cartográficos `pow(abs(cos(a*4.)), 70.)` no light).
   - **Expansão pelo Scroll (`split: 0 → 1`):** ao rolar o mouse, as `520` estrelas emergem do centro para formar uma **galáxia espiral de 2 braços** (`ang = (i % 2) * PI + 4.2 * r`) com curva `expo-out` (`1 - 2^(-10t)`). Ao rolar de volta, recolhem suavemente ao ponto de luz central.
   - **Cores físicas:** `uStarD = (1, .96, .88)`, `uHeroD = (1, .86, .6)`, `uStarL = (.11, .16, .29)`, `uHeroL = (.64, .22, .12)`.

3. **Shader 3 — Atração Gravitacional e Constelações por Proximidade:**
   - Ao passar o mouse sobre a galáxia expandida (`split > 0.2`), estrelas a `< 170px` sofrem atração gravitacional suave (`26px` com inércia `0.08`) e pares vizinhos (`dist < 100px`) se conectam com linhas ultrafinas (nunca ligando uma linha diretamente ao cursor).

### Camada 2: Grade Celeste (`.graticule`)
- Malha de 12 colunas (`8.33333%`) por `120px` com máscara radial concentrada no centro-topo:
```css
.graticule {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: 0.26; /* 0.45 no light */
  background-image:
    linear-gradient(to right, var(--line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--line) 1px, transparent 1px);
  background-size: 8.33333% 120px;
  -webkit-mask-image: radial-gradient(at 50% 35%, #000 0%, transparent 78%);
  mask-image: radial-gradient(at 50% 35%, #000 0%, transparent 78%);
}
```

### Camada 3: Planisfério / Bússola Rotativa (`.planisphere`)
- Posicionado no quadrante direito-superior da Home (`min(78vmin, 680px)`, `opacity: 0.5`, `pointer-events: none`).
- SVG `viewBox="-500 -500 1000 1000"` com traços ultrafinos (`0.7–0.9px`): anel externo (`r="486"`), 360 ticks (`r="474"`), 72 ticks maiores (`r="469"`), rótulos horários (`0h` a `22h`) em `JetBrains Mono`, círculos pontilhados (`330`, `200`, `80`) e **elipse eclíptica** (`rx="450" ry="150" transform="rotate(-23.4)"` em `var(--accent)`).
- Rotação contínua lenta acoplada com inércia ao `wheel` do mouse, expondo a âncora `[data-compass-center="true"]` no centro exato.

---

## 4. Componentes e Micro-Interações Assinatura

### A. Cabeçalho de Capítulo / Seção (`.plate`)
Estrutura linear de 3 partes: `[Numeral Romano em Cormorant Italic + Accent]` — `[Linha hairline 1px flex-1]` — `[Coordenada ou Metadado em JetBrains Mono]`.

### B. Cards Translúcidos com Elevação Expo (`.card`)
- `background: var(--surface)` + `backdrop-filter: blur(8px)`, `border: 1px solid var(--line)`, **`border-radius: 2px`** (nunca `rounded-2xl` genérico).
- Hover: `border-color: var(--line-2); transform: translateY(-4px); transition: 0.6s var(--ease-expo)`.
- Quando o card contiver um ícone/estrela focal (`.core` / `.halo` / `.spk`), no hover o núcleo escala `1.5`, o halo escala `1.7` e os raios ganham opacidade `0.8`.

### C. Botões Pílula com Halo Luminoso (`.btn`)
- **Primário (`.btn-primary`):** `border-radius: 999px`, fundo `var(--cta-bg)` (`#e9c47e`), texto `var(--cta-fg)` (`#16110a`).
  - Hover: `background: var(--cta-bg-h); box-shadow: 0 0 0 6px color-mix(in oklab, var(--cta-bg) 18%, transparent), 0 10px 40px -8px var(--glow)`.
  - Seta interna `.arrow` desloca `translateX(3px)` em `0.6s var(--ease-expo)`.
- **Secundário (`.btn-ghost`):** `border: 1px solid var(--line-2)`, `color: var(--ink)`, hover `border-color: var(--ink)`.

### D. Linhas Interativas com Estrela de Magnitude (`.lb-row` / Listas de Módulos)
- Hover suave usando `background: color-mix(in oklab, var(--accent) 6%, transparent)`.
- Indicador de brilho/progresso com ponto estelar radial:
  `background: radial-gradient(circle, var(--star) 0 28%, color-mix(in oklab, var(--accent) 40%, transparent) 42%, transparent 70%)`.
- Barra de progresso ultrafina (`height: 3px`, fundo `var(--line)`, preenchimento `var(--accent)`).

### E. Estatísticas e Listas em Grade Hairline (`.stats` / `.alliance`)
- Sem cards aninhados: grade de colunas separadas apenas por `border-top: 1px solid var(--line-2)`, `border-bottom: 1px solid var(--line-2)` e `border-left: 1px solid var(--line)` entre células.

### F. Animações de Entrada e Progresso
- **Split-Word Rise:** palavras envolvidas em `.w { overflow: hidden; display: inline-block }` com `.wi` animando `cx-rise` (`translateY(115%) -> 0`) em `1.15s var(--ease-expo)` com delay escalonado `45ms`.
- **Fade Up:** `.intro-up` (`opacity: 0; transform: translateY(18px) -> none`) em `1s var(--ease-expo)` com stagger de `80ms`.
- **Pulse Estelar (`.pulse`):** ponto `10px` em `var(--accent)` com pseudo-elemento `:after` expandindo (`scale(0.4) -> scale(1.6)`, `opacity: 1 -> 0`) em `2.6s var(--ease-expo) infinite`.
- **Progresso Orbital (`.orbit-progress`):** anel SVG circular fixo (`56×56px`) com `op-track`, `op-arc` (`stroke: var(--accent)`) e planeta `op-planet` marcando o progresso de leitura/estudo.
- **Cabeçalho Translúcido (`.site-header.scrolled`):** `background: color-mix(in oklab, var(--bg) 78%, transparent); backdrop-filter: blur(14px) saturate(1.2)`.

---

## 5. Arquitetura Clean para Plataformas de Estudo / LMS

Ao aplicar a skill `galaxy` em uma plataforma de cursos (como o InfraPrep LMS):
1. **Home de Apresentação 100% Clean (Sem Sidebar):**
   - Barra superior minimalista (`Início`, `Meus Cursos`, `Cronograma`, `Perfil`, alternador Dark/Light e CTA pílula).
   - Viewport limpa com Planisfério rotativo, coordenadas `RA/Dec` ao vivo do cursor, título monumental em `Cormorant Garamond`, indicação *"Role para iluminar o céu"* e botão principal para **Meus Cursos**. Zero métricas, tabelas ou cards entulhando a Home.
2. **Separação de Contextos:**
   - **Meus Cursos:** catálogo limpo focado apenas na escolha de trilhas.
   - **Perfil:** concentra todas as estatísticas de progresso, aproveitamento e Raio-X de desempenho.
   - **Modo Estudo (dentro do curso):** exibe a sidebar lateral recolhível de módulos/seções + leitura longa focada.
3. **Conforto de Leitura e Semântica Funcional:**
   - Mantenha `Be Vietnam Pro` (15–16px, `line-height: 1.75`) no corpo das aulas e questões; reserve `Cormorant Garamond` para títulos e placares.
   - Use `--accent` (`#e9c47e` ouro estelar) para foco e destaques; mantenha `--success` (`#8dd1a4`) para conclusões/acertos, `--warning` (`#f1be59`) para atrasos/alertas e `--destructive` (`#f0897a`) para erros.
4. **Acessibilidade Obrigatória (WCAG 2.2 AA):**
   - Anel `:focus-visible` de `2px solid var(--accent)` com `outline-offset: 2px`.
   - Desative loops de animação sob `@media (prefers-reduced-motion: reduce)`.

## 6. Checklist de Verificação Galaxy
- [ ] Fundo `#06070d` (dark) ou `#efe7d6` (light) — zero `#000000` ou `#ffffff` puros.
- [ ] Estado inicial (`scroll = 0`) sem estrelas soltas — apenas o Ponto de Luz óptico na bússola e nuvens nebulosas sutis.
- [ ] Micro-estrelas fotorealistas (`0.32px–1.35px`) expandindo radialmente do centro da bússola com o scroll (sem teias de aranha nem visual cartunizado).
- [ ] Nuvens nebulosas multi-camada movendo-se em paralaxe com o scroll.
- [ ] 3 vozes tipográficas carregadas (`Cormorant Garamond`, `Be Vietnam Pro`, `JetBrains Mono`).
- [ ] Home full-screen clean sem sidebar; estatísticas/desempenho isolados em Perfil.
- [ ] Botões primários pílula (`999px`) com halo luminoso no hover e cards com `border-radius: 2px`.
- [ ] Zero emojis; respeito integral a `prefers-reduced-motion` e `:focus-visible`.
