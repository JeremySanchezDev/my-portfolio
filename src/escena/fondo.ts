/* Fondo de toda la web: una tela de color con pliegues en 3D que cambia de tono según la sección.
 * Se dibuja en pequeño y se amplía (es suave, no se nota), así que casi no gasta. */
import { Regulador } from "./calidad";

type Color = [number, number, number];
interface Paleta {
  base: string;
  a: string;
  b: string;
  c: string;
  brillo: number;
}

export const PALETAS: Record<string, Paleta> = {
  inicio: { base: "#0d0610", a: "#ff5a3c", b: "#a3186f", c: "#0f8f8a", brillo: 0.95 },
  web: { base: "#04100f", a: "#00b89a", b: "#0b5a63", c: "#b9d84a", brillo: 0.8 },
  agentes: { base: "#0c0518", a: "#8b3dff", b: "#d42c8f", c: "#3a2bd0", brillo: 0.85 },
  rust: { base: "#140703", a: "#ff6a1a", b: "#9c1f1f", c: "#ffbe45", brillo: 0.75 },
  novix: { base: "#120713", a: "#d92c96", b: "#6a1ba6", c: "#ff5a78", brillo: 0.6 },
  experiencia: { base: "#06100f", a: "#0f9c8c", b: "#1f4d6b", c: "#e2683a", brillo: 0.42 },
  proyectos: { base: "#10060f", a: "#b0246f", b: "#5a1f8a", c: "#ff7a3c", brillo: 0.45 },
  stack: { base: "#130804", a: "#e0561c", b: "#8a1c3e", c: "#ffb547", brillo: 0.45 },
  sobre: { base: "#070b10", a: "#6a3df0", b: "#0f7f86", c: "#d42c8f", brillo: 0.42 },
};

const rgb = (h: string): Color => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as Color;

/** Color principal de la sección actual; la luz del 3D lo usa para teñirse igual. */
export const tinte: Color = rgb(PALETAS.inicio.a);

const VERTICE = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }";
const FRAGMENTO = `
precision highp float;
uniform vec2 uR, uM; uniform float uT, uBrillo; uniform vec3 c0, c1, c2, c3;
float alto(vec2 p){
  float t = uT * 0.13;
  p += 0.60 * vec2(sin(p.y * 1.2 + t * 1.7), cos(p.x * 1.05 - t * 1.3));
  p += 0.34 * vec2(sin(p.y * 2.3 - t * 2.1 + 1.3), cos(p.x * 2.0 + t * 1.9));
  return 0.52 * sin(p.x * 1.5 + p.y * 0.8 + t * 2.0) + 0.36 * sin(p.x * 0.7 - p.y * 2.0 - t * 1.4) + 0.14 * sin((p.x + p.y) * 3.0 + t * 2.6);
}
void main(){
  vec2 u = gl_FragCoord.xy / uR;
  vec2 p = (gl_FragCoord.xy - 0.5 * uR) / min(uR.x, uR.y * 1.25) * 2.5 + uM * 0.12;
  float e = 0.03, h = alto(p);
  vec2 g = vec2(alto(p + vec2(e, 0.0)) - h, alto(p + vec2(0.0, e)) - h) / e;
  vec3 n = normalize(vec3(-g * 0.62, 1.0));
  float luz = max(dot(n, normalize(vec3(-0.55, 0.65, 0.55))), 0.0);
  float filo = pow(max(dot(n, normalize(vec3(-0.45, 0.35, 0.82))), 0.0), 26.0);
  vec3 c = mix(c2, c1, smoothstep(-0.55, 0.75, h));
  c = mix(c, c3, 0.75 * smoothstep(0.1, 0.95, alto(p * 0.62 + vec2(4.0, 1.5))));
  c = c * (0.10 + 0.95 * luz * luz) + mix(c1, c3, 0.5) * filo * 0.22;
  // Más oscuro en el centro, donde va el texto, y vivo hacia los lados.
  float lado = smoothstep(0.05, 0.62, abs(u.x - 0.5) + 0.22 * abs(u.y - 0.45));
  c = mix(c0, c, uBrillo * mix(0.34, 1.0, lado));
  // Grano mínimo para que el degradado no haga escalones.
  float r = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uT) * 43758.5453);
  gl_FragColor = vec4(c + (r - 0.5) / 160.0, 1.0);
}`;

/** Sin aceleración gráfica: degradados de CSS que solo cambian al pasar de sección. */
export function fondoQuieto(lienzo: HTMLCanvasElement) {
  const vigia = new IntersectionObserver(
    (cambios) => {
      for (const c of cambios) {
        if (!c.isIntersecting) continue;
        const p = PALETAS[(c.target as HTMLElement).dataset.paleta!];
        lienzo.style.setProperty("--f0", p.base);
        lienzo.style.setProperty("--f1", p.a);
        lienzo.style.setProperty("--f2", p.b);
        lienzo.style.setProperty("--f3", p.c);
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  document.querySelectorAll("[data-paleta]").forEach((s) => vigia.observe(s));
}

export function montarFondo(lienzo: HTMLCanvasElement) {
  const gl = lienzo.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return fondoQuieto(lienzo);
  const programa = gl.createProgram()!;
  for (const [tipo, fuente] of [
    [gl.VERTEX_SHADER, VERTICE],
    [gl.FRAGMENT_SHADER, FRAGMENTO],
  ] as const) {
    const s = gl.createShader(tipo)!;
    gl.shaderSource(s, fuente);
    gl.compileShader(s);
    gl.attachShader(programa, s);
  }
  gl.linkProgram(programa);
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return fondoQuieto(lienzo);
  gl.useProgram(programa);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(programa, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(programa, "p"), 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(["uR", "uM", "uT", "uBrillo", "c0", "c1", "c2", "c3"].map((n) => [n, gl.getUniformLocation(programa, n)]));

  const raiz = document.documentElement;
  const secciones = [...document.querySelectorAll<HTMLElement>("[data-paleta]")];
  const paletas = secciones.map((s) => {
    const p = PALETAS[s.dataset.paleta!];
    return { colores: [p.base, p.a, p.b, p.c].map(rgb), brillo: p.brillo };
  });
  let limites: number[] = [];
  const regulador = new Regulador(() => medir());
  function medir() {
    const w = lienzo.clientWidth || innerWidth;
    const h = lienzo.clientHeight || innerHeight;
    const k = (Math.min(1, 560 / Math.max(w, h)) || 1) * regulador.escala;
    lienzo.width = Math.max(2, Math.round(w * k));
    lienzo.height = Math.max(2, Math.round(h * k));
    gl!.viewport(0, 0, lienzo.width, lienzo.height);
    limites = secciones.slice(1).map((s) => s.getBoundingClientRect().top + scrollY);
  }
  const ro = new ResizeObserver(medir);
  ro.observe(lienzo);
  ro.observe(document.body);
  medir();

  const raton = [0, 0];
  const suave = [0, 0];
  addEventListener(
    "pointermove",
    (e) => {
      raton[0] = (e.clientX / innerWidth) * 2 - 1;
      raton[1] = 1 - (e.clientY / innerHeight) * 2;
    },
    { passive: true },
  );

  const color = paletas[0].colores.map((c) => [...c]);
  let tiempo = 20;
  let ultimo = 0;
  function cuadro(ahora: number) {
    const ms = ultimo ? ahora - ultimo : 16;
    ultimo = ahora;
    const dt = Math.min(0.05, ms / 1000);
    regulador.medir(ms);
    if (!raiz.hasAttribute("data-pausa")) {
      tiempo += dt;
      for (const i of [0, 1]) suave[i] += (raton[i] - suave[i]) * (1 - Math.exp(-dt * 2.5));
    }

    // Mezcla las paletas de las secciones vecinas alrededor de cada límite.
    const centro = scrollY + innerHeight * 0.5;
    let brillo = paletas[0].brillo;
    color.forEach((c, i) => c.splice(0, 3, ...paletas[0].colores[i]));
    limites.forEach((y, s) => {
      const t = Math.min(1, Math.max(0, (centro - y) / (innerHeight * 0.8) + 0.5));
      if (t <= 0) return;
      const k = t * t * (3 - 2 * t);
      const q = paletas[s + 1];
      brillo += (q.brillo - brillo) * k;
      color.forEach((c, i) => c.forEach((v, j) => (c[j] = v + (q.colores[i][j] - v) * k)));
    });
    color[1].forEach((v, i) => (tinte[i] = v));

    gl!.uniform2f(u.uR, lienzo.width, lienzo.height);
    gl!.uniform2f(u.uM, suave[0], suave[1]);
    gl!.uniform1f(u.uT, tiempo);
    gl!.uniform1f(u.uBrillo, brillo);
    color.forEach((c, i) => gl!.uniform3f(u[`c${i}`], c[0], c[1], c[2]));
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    requestAnimationFrame(cuadro);
  }
  requestAnimationFrame(cuadro);
}
