import { useEffect, useRef } from 'react';

const FRAG_PREC = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

// Shader 1: Nebulosa FBM de 5 oitavas com domain warping (dark) + Pergaminho texturizado (light)
const NEBULA_VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const NEBULA_FRAG = `${FRAG_PREC}
uniform vec2 uRes;
uniform float uTime, uLight, uScroll;

float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(
    mix(h(i), h(i + vec2(1., 0.)), f.x),
    mix(h(i + vec2(0., 1.)), h(i + vec2(1., 1.)), f.x),
    f.y
  );
}
float fbm(vec2 p){
  float v = 0., a = .5;
  for(int i = 0; i < 5; i++){
    v += a * n(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= .5;
  }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes.y;
  vec2 q = uv + vec2(0., uScroll * .12);
  float t = uTime * .012;
  float f1 = fbm(q * 1.35 + vec2(t, -t * .6));
  float f2 = fbm(q * 2.6 + f1 * 1.8 - vec2(t * .7, 0.));
  vec2 c = gl_FragCoord.xy / uRes - .5;
  float r2 = dot(c, c);

  // Modo Escuro: Deep Space + nuvens nebulosas violeta e azul-petróleo
  vec3 d = vec3(.022, .026, .05);
  d += vec3(.17, .10, .30) * pow(smoothstep(.42, .95, f2), 1.6) * .5;
  d += vec3(.04, .12, .17) * pow(smoothstep(.5, 1., f1), 2.) * .42;
  d *= 1. - r2 * 1.1;

  // Modo Claro: Pergaminho astronômico com textura orgânica sutil
  vec3 l = vec3(.937, .906, .839);
  l -= vec3(.045, .055, .075) * (f1 - .45);
  l -= vec3(.05, .075, .11) * smoothstep(.6, .95, fbm(q * 4.5 + 3.)) * .4;
  l += (h(floor(gl_FragCoord.xy)) - .5) * .03;
  l *= 1. - r2 * .22;

  vec3 col = mix(d, l, uLight);
  col += (h(gl_FragCoord.xy + fract(uTime)) - .5) * .01 * (1. - uLight);
  gl_FragColor = vec4(col, 1.);
}`;

// Shader 2: Point Sprites fotorealistas com difração óptica (estrelas + ponto de luz central)
const STAR_VERT = `
attribute vec2 aPos;
attribute float aSize, aAlpha, aKind;
uniform vec2 uRes;
uniform float uDpr, uMaxPs;
varying float vA, vK, vPs;
void main(){
  vec2 p = aPos / uRes * 2. - 1.;
  p.y = -p.y;
  gl_Position = vec4(p, 0., 1.);
  float pad = aKind > 1.5 ? 12. : (aKind > .5 ? 7. : 3.);
  vPs = min(aSize * pad * uDpr, uMaxPs);
  gl_PointSize = vPs;
  vA = aAlpha;
  vK = aKind;
}`;

const STAR_FRAG = `${FRAG_PREC}
uniform float uLight, uDpr;
uniform vec3 uStarD, uStarL, uHeroD, uHeroL;
varying float vA, vK, vPs;
void main(){
  vec2 c = gl_PointCoord * 2. - 1.;
  float pad = vK > 1.5 ? 12. : (vK > .5 ? 7. : 3.);
  float hf = vPs * .5;
  vec2 pc = c * hf;
  float d = length(pc);
  float R = max(hf / pad, .5);
  float edge = 1. - smoothstep(.72, 1., length(c));

  // Brilho físico no Dark (núcleo + duplo halo exponencial + spikes de difração óptica)
  float I = smoothstep(R + uDpr * .6, R * .3, d)
          + exp(-d * d / (R * R * 5.)) * .5
          + exp(-d / (R * 2.4)) * .22;
  if(vK > .5){
    float sp = exp(-abs(pc.y) / (.6 * uDpr)) * exp(-abs(pc.x) / (R * 3.4))
             + exp(-abs(pc.x) / (.6 * uDpr)) * exp(-abs(pc.y) / (R * 3.4));
    I += sp * (vK > 1.5 ? .95 : .45);
  }
  I *= edge;

  // Render cartográfico no Light (ponto nítido + anel + 8 raios finos na estrela hero)
  float aa = uDpr * .75;
  float L = 1. - smoothstep(R * .85 - aa, R * .85 + aa, d);
  if(vK > .5){
    L = max(L, (1. - smoothstep(0., uDpr * .85, abs(d - R * 2.2))) * .85);
  }
  if(vK > 1.5){
    float a = atan(pc.y, pc.x);
    float rays = pow(abs(cos(a * 4.)), 70.) * step(R * 3., d) * (1. - smoothstep(R * 4.5, R * 10., d));
    L = max(L, rays * .9);
  }
  L *= edge;

  vec3 cd = vK > 1.5 ? uHeroD : uStarD;
  vec3 cl = vK > 1.5 ? uHeroL : uStarL;
  float ad = I * vA;
  float al = clamp(L * vA, 0., 1.);
  gl_FragColor = mix(vec4(cd * ad, 0.), vec4(cl * al, al), uLight);
}`;

// Shader 3: Linhas ultrafinas entre pares de estrelas vizinhas próximas ao cursor
const LINE_VERT = `
attribute vec2 aPos;
attribute float aAlpha;
uniform vec2 uRes;
varying float vA;
void main(){
  vec2 p = aPos / uRes * 2. - 1.;
  p.y = -p.y;
  gl_Position = vec4(p, 0., 1.);
  vA = aAlpha;
}`;

const LINE_FRAG = `${FRAG_PREC}
uniform float uLight;
uniform vec3 uLineD, uLineL;
varying float vA;
void main(){
  gl_FragColor = mix(vec4(uLineD * vA, 0.), vec4(uLineL * vA, vA), uLight);
}`;

function criarRng(semente: number) {
  let s = semente;
  return () => ((s = (16807 * s) % 0x7fffffff) - 1) / 0x7ffffffe;
}

const clamp = (v: number, min: number, max: number) => (v < min ? min : v > max ? max : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeExpoOut = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const smoothstep = (t: number) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

function compilarShader(gl: WebGLRenderingContext, tipo: number, fonte: string) {
  const shader = gl.createShader(tipo);
  if (!shader) throw new Error('Falha ao criar shader');
  gl.shaderSource(shader, fonte);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'Erro ao compilar shader');
  }
  return shader;
}

function criarPrograma(gl: WebGLRenderingContext, vert: string, frag: string) {
  const prog = gl.createProgram();
  if (!prog) throw new Error('Falha ao criar programa WebGL');
  gl.attachShader(prog, compilarShader(gl, gl.VERTEX_SHADER, vert));
  gl.attachShader(prog, compilarShader(gl, gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(prog) ?? 'Erro ao linkar programa WebGL');
  }
  return prog;
}

interface CeuEstreladoGalaxyProps {
  /** Apenas na Home o scroll expande/retrai a galáxia; nas demais abas as estrelas ficam sempre abertas */
  modoHome: boolean;
}

/**
 * Motor WebGL autoral (skill Galaxy / nextlevelbuilder.io):
 * - Nebulosa FBM de 5 oitavas com domain warping que se move com o scroll
 * - Único Ponto de Luz com difração óptica no centro da bússola em scroll = 0 (na Home)
 * - 520 estrelas em galáxia espiral de 2 braços que emergem do centro com o scroll na Home
 *   e permanecem sempre abertas nas demais abas
 * - Atração gravitacional suave ao passar o mouse + linhas entre estrelas vizinhas
 */
export function CeuEstreladoGalaxy({ modoHome }: CeuEstreladoGalaxyProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modoHomeRef = useRef(modoHome);
  const splitHomeRef = useRef(0);

  useEffect(() => {
    modoHomeRef.current = modoHome;
  }, [modoHome]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ponteiroFino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', {
        antialias: false,
        alpha: false,
        premultipliedAlpha: true,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance',
      });
    } catch {
      gl = null;
    }
    if (!gl) return;

    let progNebula: WebGLProgram;
    let progStar: WebGLProgram;
    let progLine: WebGLProgram;
    try {
      progNebula = criarPrograma(gl, NEBULA_VERT, NEBULA_FRAG);
      progStar = criarPrograma(gl, STAR_VERT, STAR_FRAG);
      progLine = criarPrograma(gl, LINE_VERT, LINE_FRAG);
    } catch {
      return;
    }

    const uNeb = {
      res: gl.getUniformLocation(progNebula, 'uRes'),
      time: gl.getUniformLocation(progNebula, 'uTime'),
      light: gl.getUniformLocation(progNebula, 'uLight'),
      scroll: gl.getUniformLocation(progNebula, 'uScroll'),
    };
    const uStar = {
      res: gl.getUniformLocation(progStar, 'uRes'),
      dpr: gl.getUniformLocation(progStar, 'uDpr'),
      max: gl.getUniformLocation(progStar, 'uMaxPs'),
      light: gl.getUniformLocation(progStar, 'uLight'),
      sd: gl.getUniformLocation(progStar, 'uStarD'),
      sl: gl.getUniformLocation(progStar, 'uStarL'),
      hd: gl.getUniformLocation(progStar, 'uHeroD'),
      hl: gl.getUniformLocation(progStar, 'uHeroL'),
    };
    const uLine = {
      res: gl.getUniformLocation(progLine, 'uRes'),
      light: gl.getUniformLocation(progLine, 'uLight'),
      ld: gl.getUniformLocation(progLine, 'uLineD'),
      ll: gl.getUniformLocation(progLine, 'uLineL'),
    };

    const aNebPos = gl.getAttribLocation(progNebula, 'p');
    const aStar = {
      pos: gl.getAttribLocation(progStar, 'aPos'),
      size: gl.getAttribLocation(progStar, 'aSize'),
      alpha: gl.getAttribLocation(progStar, 'aAlpha'),
      kind: gl.getAttribLocation(progStar, 'aKind'),
    };
    const aLine = {
      pos: gl.getAttribLocation(progLine, 'aPos'),
      alpha: gl.getAttribLocation(progLine, 'aAlpha'),
    };

    const pointRange = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE);
    const maxPointSize = (pointRange && pointRange[1]) || 64;

    const bufQuad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufQuad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const bufStars = gl.createBuffer();
    const bufLines = gl.createBuffer();

    const mobile = Math.min(window.innerWidth, window.innerHeight) < 600 || window.innerWidth < 760;
    const q = mobile ? 240 : 520; // Galáxia espiral de 2 braços
    const H = mobile ? 180 : 400; // Estrelas distantes sutis (aparecem com scroll)
    const rng = criarRng(0x1352895);

    const V = new Float32Array(q);
    const X = new Float32Array(q);
    const J = new Float32Array(q);
    const Z = new Float32Array(q);
    const ee = new Float32Array(q);
    const et = new Float32Array(q);
    const er = new Float32Array(q);
    const ei = new Float32Array(q);
    const eo = new Float32Array(q);
    const es = new Float32Array(q);
    const ea = new Float32Array(q);

    for (let i = 0; i < q; i++) {
      const braco = i % 2;
      const r = Math.pow(rng(), 0.75);
      const ang = braco * Math.PI + 4.2 * r + (rng() - 0.5) * 1.1;
      V[i] = Math.cos(ang) * r * 1.05 + (rng() - 0.5) * 0.25;
      X[i] = Math.sin(ang) * r * 0.62 + (rng() - 0.5) * 0.25;
      ee[i] = 6.283 * rng();
      et[i] = 0.4 + 0.9 * rng();
      er[i] = rng();
      if (i < 16) {
        J[i] = 1.9 + rng() * 1.4;
        Z[i] = 0.92;
      } else {
        J[i] = 0.6 + 1.6 * Math.pow(rng(), 3);
        Z[i] = 0.28 + 0.55 * rng();
      }
    }

    const eu = new Float32Array(H);
    const ed = new Float32Array(H);
    const eh = new Float32Array(H);
    const ep = new Float32Array(H);
    const ef = new Float32Array(H);
    for (let i = 0; i < H; i++) {
      eu[i] = rng();
      ed[i] = rng();
      eh[i] = 0.5 + 1.5 * Math.pow(rng(), 4);
      ep[i] = 0.14 + 0.48 * rng();
      ef[i] = 6.283 * rng();
    }

    const totalStars = q + H;
    const starData = new Float32Array(5 * totalStars);
    const maxLines = 180;
    const lineData = new Float32Array(6 * maxLines);

    let vw = 1;
    let vh = 1;
    let dpr = 1;
    let scaleGalaxia = 1;
    let origem = { x: 0, y: 0, presente: false };

    const atualizarCentro = () => {
      const ancora = document.querySelector<HTMLElement>('[data-compass-center="true"]');
      if (ancora) {
        const rect = ancora.getBoundingClientRect();
        if (rect.left !== 0 || rect.top !== 0) {
          origem = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
            presente: true,
          };
          return;
        }
      }
      origem = { x: vw * 0.64, y: vh * 0.38, presente: false };
    };

    const redimensionar = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      gl!.viewport(0, 0, canvas.width, canvas.height);
      scaleGalaxia = 0.55 * Math.max(vw, vh);
      atualizarCentro();
    };
    redimensionar();

    let themeAtual = document.documentElement.getAttribute('data-theme') === 'light' ? 1 : 0;
    let themeAlvo = themeAtual;

    // Estado controlado pelo scroll do mouse na Home (0 = ponto de luz, 1 = galáxia completa)
    // Fora da Home, as estrelas ficam sempre abertas (1) e não retraem no scroll
    let splitAtual = modoHomeRef.current ? (reduzido ? 0.35 : splitHomeRef.current) : 1;
    let scrollAcumulado = 0;
    let scrollSuave = 0;
    let intro = 0;

    const mouse = { x: -9999, y: -9999, ativo: false };

    const aoWheel = (e: WheelEvent) => {
      if (reduzido) return;
      // Nuvens nebulosas sempre reagem suavemente ao scroll em qualquer aba
      scrollAcumulado += e.deltaY * 0.0022;

      if (!modoHomeRef.current) return;

      const areaScroll = document.querySelector<HTMLElement>('.scroll-area-principal');
      const noTopo = !areaScroll || areaScroll.scrollTop <= 2;

      // Descendo no topo: segura a página no Hero até a galáxia abrir completamente
      if (e.deltaY > 0 && noTopo && splitHomeRef.current < 1) {
        e.preventDefault();
        splitHomeRef.current = clamp(splitHomeRef.current + e.deltaY * 0.0013, 0, 1);
        return;
      }

      // Subindo já no topo: recolhe as estrelas de volta para o ponto de luz central
      if (e.deltaY < 0 && noTopo && splitHomeRef.current > 0) {
        e.preventDefault();
        splitHomeRef.current = clamp(splitHomeRef.current + e.deltaY * 0.0013, 0, 1);
      }
    };

    const aoMover = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.ativo = true;
    };

    const aoSair = () => {
      mouse.ativo = false;
    };

    const obsTema = new MutationObserver(() => {
      themeAlvo = document.documentElement.getAttribute('data-theme') === 'light' ? 1 : 0;
    });
    obsTema.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    window.addEventListener('resize', redimensionar);
    window.addEventListener('wheel', aoWheel, { passive: false });
    window.addEventListener('pointermove', aoMover, { passive: true });
    document.documentElement.addEventListener('pointerleave', aoSair);

    let rafId = 0;
    let destruido = false;

    const renderizar = (ms: number) => {
      if (destruido) return;
      const t = 0.001 * ms;

      intro = Math.min(1, intro + 0.035);
      themeAtual += (themeAlvo - themeAtual) * 0.08;
      if (Math.abs(themeAlvo - themeAtual) < 0.002) themeAtual = themeAlvo;

      const alvoSplit = modoHomeRef.current ? (reduzido ? 0.35 : splitHomeRef.current) : 1;
      splitAtual += (alvoSplit - splitAtual) * 0.095;
      scrollSuave += (scrollAcumulado - scrollSuave) * 0.09;

      atualizarCentro();

      const boostLight = lerp(1, 1.25, themeAtual);
      const interacaoMouse = mouse.ativo && ponteiroFino && !reduzido;
      const motion = reduzido ? 0 : 1;

      let ptr = 0;

      // 1. Galáxia espiral de 2 braços que sai do centro da bússola conforme o scroll (splitAtual)
      for (let i = 0; i < q; i++) {
        const gx = 0.5 * vw + (V[i] + 0.018 * Math.sin(0.06 * t * et[i] + ee[i]) * motion) * scaleGalaxia;
        const gy = 0.5 * vh + (X[i] + 0.018 * Math.cos(0.05 * t * et[i] + 1.3 * ee[i]) * motion) * scaleGalaxia;

        const n = easeExpoOut(clamp(1.3 * splitAtual - 0.3 * er[i], 0, 1));
        let px = lerp(origem.x, gx, n);
        let py = lerp(origem.y, gy, n);
        let alpha = Z[i] * Math.min(1, 2.5 * n);
        let size = J[i];
        let kind = i < 16 ? 1 : 0;

        // Estrela Hero (índice 8): o único "Single Point of Light" no centro da bússola
        if (i === 8) {
          if (origem.presente) {
            size = lerp(7.5 * intro * (1 + 0.1 * Math.sin(2.2 * t) * motion), 2.8, smoothstep(1.6 * splitAtual));
            alpha = 1;
            kind = splitAtual < 0.45 ? 2 : 1;
          } else {
            alpha = Z[i] * Math.min(1, 2.5 * n);
          }
        }

        // Atração gravitacional suave ao passar o mouse (exatamente como no NLB)
        let ax = 0;
        let ay = 0;
        if (interacaoMouse && splitAtual > 0.08) {
          const dx = mouse.x - px;
          const dy = mouse.y - py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 170 && dist > 0.01) {
            let f = 1 - dist / 170;
            f *= f;
            ax = (dx / dist) * f * 26;
            ay = (dy / dist) * f * 26;
            alpha = Math.min(1, alpha + 0.45 * f);
          }
        }
        ei[i] += (ax - ei[i]) * 0.08;
        eo[i] += (ay - eo[i]) * 0.08;
        px += ei[i];
        py += eo[i];
        es[i] = px;
        ea[i] = py;

        starData[ptr++] = px;
        starData[ptr++] = py;
        starData[ptr++] = size;
        starData[ptr++] = clamp(alpha * (kind === 0 ? boostLight : 1), 0, 1);
        starData[ptr++] = kind;
      }

      // 2. Estrelas de fundo distantes (sem deslocamento de scroll fora da Home; efeito de scroll fica apenas nas nuvens)
      const fundoVisibilidade = smoothstep(splitAtual * 1.4) * 0.65;
      const offsetScrollY = modoHomeRef.current ? (Math.abs(scrollSuave) * 28) % vh : 0;
      for (let i = 0; i < H; i++) {
        const py = (ed[i] * vh - offsetScrollY + vh) % vh;
        const cint = reduzido ? 1 : 0.65 + 0.35 * Math.sin(t * (0.6 + ep[i]) + ef[i]);
        starData[ptr++] = eu[i] * vw;
        starData[ptr++] = py;
        starData[ptr++] = eh[i];
        starData[ptr++] = ep[i] * cint * fundoVisibilidade * boostLight;
        starData[ptr++] = 0;
      }

      // 3. Linhas ultrafinas entre pares de estrelas vizinhas próximas ao cursor (só quando expandido)
      let numLines = 0;
      if (interacaoMouse && splitAtual > 0.2) {
        const vizinhas: number[] = [];
        for (let i = 0; i < q && vizinhas.length < 46; i++) {
          const dx = es[i] - mouse.x;
          const dy = ea[i] - mouse.y;
          if (dx * dx + dy * dy < 23120) vizinhas.push(i);
        }
        for (let a = 0; a < vizinhas.length && numLines < maxLines; a++) {
          for (let b = a + 1; b < vizinhas.length && numLines < maxLines; b++) {
            const ia = vizinhas[a];
            const ib = vizinhas[b];
            const dx = es[ia] - es[ib];
            const dy = ea[ia] - ea[ib];
            const d2 = dx * dx + dy * dy;
            if (d2 > 10000) continue;
            const op =
              (1 - Math.sqrt(d2) / 100) *
              (1 - Math.hypot((es[ia] + es[ib]) * 0.5 - mouse.x, (ea[ia] + ea[ib]) * 0.5 - mouse.y) / 170) *
              0.4 *
              lerp(1, 1.4, themeAtual);
            if (op > 0.01) {
              lineData.set([es[ia], ea[ia], op, es[ib], ea[ib], op], 6 * numLines);
              numLines++;
            }
          }
        }
      }

      // DRAW PASS 1: Nebulosa FBM + Pergaminho
      gl!.disable(gl!.BLEND);
      gl!.useProgram(progNebula);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, bufQuad);
      gl!.enableVertexAttribArray(aNebPos);
      gl!.vertexAttribPointer(aNebPos, 2, gl!.FLOAT, false, 0, 0);
      gl!.uniform2f(uNeb.res, canvas.width, canvas.height);
      gl!.uniform1f(uNeb.time, reduzido ? 40 : t);
      gl!.uniform1f(uNeb.light, themeAtual);
      gl!.uniform1f(uNeb.scroll, scrollSuave + splitAtual * 2.2);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      gl!.disableVertexAttribArray(aNebPos);

      // DRAW PASS 2: Linhas de constelação por proximidade
      gl!.enable(gl!.BLEND);
      gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);
      if (numLines > 0) {
        gl!.useProgram(progLine);
        gl!.bindBuffer(gl!.ARRAY_BUFFER, bufLines);
        gl!.bufferData(gl!.ARRAY_BUFFER, lineData.subarray(0, 6 * numLines), gl!.DYNAMIC_DRAW);
        gl!.enableVertexAttribArray(aLine.pos);
        gl!.vertexAttribPointer(aLine.pos, 2, gl!.FLOAT, false, 12, 0);
        gl!.enableVertexAttribArray(aLine.alpha);
        gl!.vertexAttribPointer(aLine.alpha, 1, gl!.FLOAT, false, 12, 8);
        gl!.uniform2f(uLine.res, vw, vh);
        gl!.uniform1f(uLine.light, themeAtual);
        gl!.uniform3f(uLine.ld, 0.93, 0.89, 0.8);
        gl!.uniform3f(uLine.ll, 0.11, 0.16, 0.28);
        gl!.drawArrays(gl!.LINES, 0, 2 * numLines);
        gl!.disableVertexAttribArray(aLine.pos);
        gl!.disableVertexAttribArray(aLine.alpha);
      }

      // DRAW PASS 3: Estrelas + Ponto de Luz Óptico
      gl!.useProgram(progStar);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, bufStars);
      gl!.bufferData(gl!.ARRAY_BUFFER, starData, gl!.DYNAMIC_DRAW);
      gl!.enableVertexAttribArray(aStar.pos);
      gl!.vertexAttribPointer(aStar.pos, 2, gl!.FLOAT, false, 20, 0);
      gl!.enableVertexAttribArray(aStar.size);
      gl!.vertexAttribPointer(aStar.size, 1, gl!.FLOAT, false, 20, 8);
      gl!.enableVertexAttribArray(aStar.alpha);
      gl!.vertexAttribPointer(aStar.alpha, 1, gl!.FLOAT, false, 20, 12);
      gl!.enableVertexAttribArray(aStar.kind);
      gl!.vertexAttribPointer(aStar.kind, 1, gl!.FLOAT, false, 20, 16);
      gl!.uniform2f(uStar.res, vw, vh);
      gl!.uniform1f(uStar.dpr, dpr);
      gl!.uniform1f(uStar.max, maxPointSize);
      gl!.uniform1f(uStar.light, themeAtual);
      gl!.uniform3f(uStar.sd, 1, 0.96, 0.88);
      gl!.uniform3f(uStar.sl, 0.11, 0.16, 0.29);
      gl!.uniform3f(uStar.hd, 1, 0.86, 0.6);
      gl!.uniform3f(uStar.hl, 0.64, 0.22, 0.12);
      gl!.drawArrays(gl!.POINTS, 0, totalStars);

      if (!reduzido) {
        rafId = window.requestAnimationFrame(renderizar);
      }
    };

    rafId = window.requestAnimationFrame(renderizar);

    return () => {
      destruido = true;
      window.cancelAnimationFrame(rafId);
      obsTema.disconnect();
      window.removeEventListener('resize', redimensionar);
      window.removeEventListener('wheel', aoWheel);
      window.removeEventListener('pointermove', aoMover);
      document.documentElement.removeEventListener('pointerleave', aoSair);
      [bufQuad, bufStars, bufLines].forEach((b) => b && gl?.deleteBuffer(b));
      [progNebula, progStar, progLine].forEach((p) => p && gl?.deleteProgram(p));
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        id="sky"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
      <div className="galaxy-graticule" aria-hidden="true" />
    </>
  );
}
