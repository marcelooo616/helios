# Design System Master — InfraPrep LMS (Multi-Cursos TI & Concursos)

Gerado e calibrado com base na skill `ui-ux-pro-max-skill` (`nextlevelbuilder/ui-ux-pro-max-skill`) combinada à identidade técnica escura da plataforma (estilo Vercel/Linear, foco em leitura longa e preparação Cesgranrio / Petrobras Ênfase 5).

## 1. Arquitetura Visual e Estilo
- **Estilo:** Editorial Dark Engineering inspirado em *Next Level Builders* ("Single Point of Light"), *AgentKit* (precisão técnica, telemetria em monospace, CTAs monocromáticos de alto contraste) e *tose.sha* (tipografia editorial). Sem preto puro (`#000000`), sem sombras pesadas, sem gradientes genéricos e zero emojis.
- **Superfícies Utilitárias:** `.superficie-ponto-luz` (ponto focal radial sutil no topo), `.grade-arquitetural` (malha hairline de 36px com máscara radial) e `.painel-editorial` (borda hairline `rgba(255,255,255,0.08)` com refração interna de 1px no topo).
- **Layout:** Hub assimétrico alinhado à esquerda (`max-w-[1160px]`), leitura longa controlada (`max-w-[740px]`, `65ch`), sidebar recolhível de `320px` no desktop e drawer com `Escape` no mobile.
- **Transições:** Limpas e rápidas (`150ms–200ms ease-out`), restritas a `color`, `background-color`, `border-color`, `opacity` e `transform`.

## 2. Tokens Semânticos (CSS Custom Properties)

| Papel | Valor Hex / RGBA | Variável CSS | Uso |
| :--- | :--- | :--- | :--- |
| Fundo Base | `#070709` | `--surface-base` | Fundo principal da aplicação ("Single Point of Light") |
| Superfície Lateral | `#0B0B0E` | `--surface-sidebar` | Sidebar e cabeçalhos translúcidos |
| Superfície Elevada | `#121216` | `--surface-card` | Painéis editoriais, blocos de código, subcards e métricas |
| Superfície Hover | `#19191F` | `--surface-hover` | Estados interativos de lista e botões neutros |
| Borda Hairline | `rgba(255, 255, 255, 0.08)` | `--border-hairline` | Divisórias e contornos arquiteturais de 1px |
| Borda Sutil | `#27272A` | `--border-subtle` | Inputs e contornos de controles |
| Borda Forte | `#3F3F46` | `--border-strong` | Estados hover em bordas e foco secundário |
| Acento Primário (Foco) | `#8B5CF6` | `--accent-primary` | Navegação ativa, anéis de foco e indicadores laterais |
| Acento Progresso | `#10B981` | `--accent-progress` | Barras de progresso `h-1`, conclusões e meta >= 80% |
| Alerta / Atenção | `#F59E0B` | `--accent-warning` | Atividades atrasadas e alertas de pegadinhas |
| CTA Primário | `#F4F4F5` sobre `#09090B` | Monocromático | Ação principal de alto contraste (padrão editorial) |
| Altura Cabeçalho | `3.5rem` | `--header-height` | Offset de `scroll-padding-top` (WCAG 2.2 AA) |

## 3. Tipografia
- **Display & Títulos:** `Space Grotesk` (`500`, `600`, `700`, `tracking-[-0.03em]`) para Hero, títulos de seção e cabeçalhos editoriais (`.font-display`).
- **UI & Leitura Longa:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`), `line-height: 1.75` na prosa editorial.
- **Dados Técnicos, CLI e Métricas:** `JetBrains Mono` (`400`, `500`, `600`) com `font-variant-numeric: tabular-nums` para comandos Cisco IOS, IPs, badges, contadores, percentuais e horários.

## 4. Diretrizes Obrigatórias de UX & Acessibilidade (WCAG 2.2 AA)
- **Focus Visible:** Anel de foco de alto contraste (`2px solid #8B5CF6`, `outline-offset: 2px`) exclusivamente em `:focus-visible`; nunca remover `outline` sem substituição equivalente.
- **Focus Not Obscured:** `scroll-padding-top` e `scroll-padding-bottom` compensando cabeçalho e rodapé fixos + link "Pular para o conteúdo principal".
- **Reduced Motion:** Respeito integral a `@media (prefers-reduced-motion: reduce)`.
- **Contraste:** Texto principal `#F4F4F5` e leitura `#D4D4D8` sobre `#09090B`/`#111114` (contraste > 12:1, muito acima do mínimo 4.5:1).

## 5. Checklist Pré-Entrega
- [x] Zero emojis como ícones (uso exclusivo de `lucide-react` e SVGs vetoriais)
- [x] `cursor-pointer` em todos os elementos clicáveis
- [x] Estados hover e foco visível para navegação por teclado
- [x] `scroll-padding` compensando barras fixas (WCAG 2.2 AA)
- [x] `prefers-reduced-motion` respeitado
- [x] Responsividade validada para mobile, tablet e desktop
