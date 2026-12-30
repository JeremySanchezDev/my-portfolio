/* Dibuja los objetos 3D dentro de sus huecos.
 *
 * En la página hay elementos vacíos con data-objeto="portatil", "motor"… Cada objeto ocupa el suyo y sube con él al
 * bajar por la página. Como el hueco reserva su sitio, el 3D nunca pisa el texto. */
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferGeometry,
  DirectionalLight,
  Float32BufferAttribute,
  Matrix4,
  PerspectiveCamera,
  PMREMGenerator,
  Points,
  Ray,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { Regulador, type Ajustes } from "./calidad";
import { ambiente, tinte } from "./fondo";
import { FABRICA, type NombreObjeto, type Objeto } from "./objetos";
import { ANCHO, FONDO, GROSOR, type Punto } from "./piezas";

interface Hueco {
  el: HTMLElement;
  x: number; // centro, en coordenadas de la página
  y: number;
  w: number;
  h: number;
  giro: number;
}

/** Un objeto que se puede agarrar. Si es del DOM (el retrato), se mueve su elemento en vez de una malla. */
interface Cuerpo {
  objeto: Objeto | null;
  hueco: Hueco;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  giro: number; // giro añadido al arrastrar, y cabeceo
  cabeceo: number;
  vg: number;
  vc: number;
  crece: number;
  entra: number;
  toque: number;
}

const ceder = () => new Promise<void>((r) => setTimeout(r, 0));
const rebote = (x: number) => (x >= 1 ? 1 : 1 - Math.exp(-6 * x) * Math.cos(6.8 * x));

export async function montar(lienzo: HTMLCanvasElement, ajustes: Ajustes, alPerder: () => void) {
  const raiz = document.documentElement;
  const render = new WebGLRenderer({ canvas: lienzo, alpha: true, antialias: ajustes.suavizado, powerPreference: "high-performance", stencil: false });
  render.toneMapping = ACESFilmicToneMapping;
  render.setClearColor(0x000000, 0);

  // La unidad es el píxel: así un hueco de 300 px mide 300 en la escena.
  const FOV = 24;
  const escena = new Scene();
  const camara = new PerspectiveCamera(FOV, 1, 10, 9000);

  const pmrem = new PMREMGenerator(render);
  escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  const sol = new DirectionalLight("#FFF3E8", 2);
  sol.position.set(-4, 8, 7);
  const frente = new DirectionalLight("#FFE3EC", 0.9);
  frente.position.set(3, 1, 9);
  const contra = new DirectionalLight("#ffffff", 2.4);
  contra.position.set(6, 2, -5);
  escena.add(sol, frente, contra);
  await ceder();

  /* ---------- Cuerpos ---------- */
  const cuerpos = new Map<string, Cuerpo>();
  for (const el of document.querySelectorAll<HTMLElement>("[data-objeto]")) {
    const nombre = el.dataset.objeto!;
    const objeto = nombre in FABRICA ? FABRICA[nombre as NombreObjeto](el) : null;
    if (objeto) escena.add(objeto.grupo);
    const hueco = { el, x: 0, y: 0, w: 1, h: 1, giro: Number(el.dataset.giro ?? 0) };
    cuerpos.set(nombre, { objeto, hueco, ox: 0, oy: 0, vx: 0, vy: 0, giro: 0, cabeceo: 0, vg: 0, vc: 0, crece: 0, entra: 0, toque: -Infinity });
    await ceder();
  }

  /* ---------- Polvo ---------- */
  const reloj = { value: 0 };
  const caja = { value: new Vector3() };
  const punto = { value: 1 };
  if (ajustes.polvo) {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(Float32Array.from({ length: ajustes.polvo * 3 }, () => Math.random() - 0.5), 3));
    const polvo = new Points(
      geo,
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: { uT: reloj, uCaja: caja, uPunto: punto },
        vertexShader: `
          uniform float uT, uPunto; uniform vec3 uCaja; varying float vA;
          void main(){
            vec3 p = position;
            p.y = fract(p.y + 0.5 + uT * (0.006 + 0.012 * fract(position.x * 7.3))) - 0.5;
            p.x += sin(uT * 0.3 + position.z * 9.0) * 0.012;
            vA = (0.3 + 0.7 * fract(position.z * 5.1)) * (1.0 - smoothstep(0.38, 0.5, abs(p.y)));
            gl_PointSize = uPunto * (1.6 + 2.6 * fract(position.x * 3.7));
            gl_Position = projectionMatrix * viewMatrix * vec4(p * uCaja, 1.0);
          }`,
        fragmentShader: `
          varying float vA;
          void main(){ gl_FragColor = vec4(1.0, 0.86, 0.74, (1.0 - smoothstep(0.0, 1.0, length(gl_PointCoord - 0.5) * 2.0)) * vA * 0.6); }`,
      }),
    );
    polvo.frustumCulled = false;
    polvo.position.z = -200;
    escena.add(polvo);
  }

  /* ---------- Medidas ---------- */
  let ancho = 1;
  let alto = 1;
  const regulador = new Regulador(() => medir());
  function medir() {
    ancho = lienzo.clientWidth || innerWidth;
    alto = lienzo.clientHeight || innerHeight;
    // Tope de ~5 millones de píxeles: en pantallas 4K no hace falta más.
    const densidad = Math.min(devicePixelRatio || 1, ajustes.densidad, Math.sqrt(5e6 / (ancho * alto))) * regulador.escala;
    render.setPixelRatio(densidad);
    render.setSize(ancho, alto, false);
    camara.aspect = ancho / alto;
    camara.position.set(0, 0, alto / 2 / Math.tan((FOV * Math.PI) / 360));
    camara.updateProjectionMatrix();
    camara.updateMatrixWorld();
    caja.value.set(ancho * 1.3, alto * 1.3, 700);
    punto.value = densidad;
    for (const c of cuerpos.values()) {
      const h = c.hueco;
      const r = h.el.getBoundingClientRect();
      Object.assign(h, { x: r.left + r.width / 2, y: r.top + scrollY + r.height / 2, w: r.width, h: r.height });
      c.objeto?.ajustar?.(h.w, h.h);
    }
    raiz.dataset.densidad = densidad.toFixed(2);
  }
  const ro = new ResizeObserver(medir);
  ro.observe(lienzo);
  ro.observe(document.body);
  medir();

  /* ---------- Entrada ---------- */
  const raton = { x: 0, y: 0, sx: 0, sy: 0, px: 0, py: 0, vx: 0, vy: 0, t: 0 };
  let sobre: Hueco | null = null;
  let agarrado: { cuerpo: Cuerpo; id: number; dx: number; dy: number; recorrido: number } | null = null;

  addEventListener(
    "pointermove",
    (e) => {
      const ms = Math.max(8, e.timeStamp - raton.t);
      raton.vx = ((e.clientX - raton.px) / ms) * 1000;
      raton.vy = ((e.clientY - raton.py) / ms) * 1000;
      raton.px = e.clientX;
      raton.py = e.clientY;
      raton.t = e.timeStamp;
      if (e.pointerType !== "touch") {
        raton.x = (e.clientX / innerWidth) * 2 - 1;
        raton.y = (e.clientY / innerHeight) * 2 - 1;
      }
      if (agarrado && agarrado.id === e.pointerId) {
        const c = agarrado.cuerpo;
        const nx = e.clientX - agarrado.dx;
        const ny = e.clientY - agarrado.dy;
        agarrado.recorrido += Math.abs(nx - c.ox) + Math.abs(ny - c.oy);
        c.vg += (nx - c.ox) * 0.05;
        c.vc += (ny - c.oy) * 0.03;
        c.ox = nx;
        c.oy = ny;
        c.vx = raton.vx;
        c.vy = raton.vy;
      }
    },
    { passive: true },
  );
  let sinClic = false;
  addEventListener(
    "click",
    (e) => {
      if (!sinClic) return;
      e.preventDefault();
      e.stopPropagation();
    },
    { capture: true },
  );
  const soltar = (e: PointerEvent) => {
    if (!agarrado || agarrado.id !== e.pointerId) return;
    const c = agarrado.cuerpo;
    // Se lanza con la velocidad del puntero, si no se había parado antes de soltar.
    const fresco = e.timeStamp - raton.t < 80 ? 1 : 0;
    c.vx = Math.max(-2600, Math.min(2600, raton.vx)) * fresco;
    c.vy = Math.max(-2600, Math.min(2600, raton.vy)) * fresco;
    delete raiz.dataset.agarrando;
    const movido = agarrado.recorrido > 8;
    agarrado = null;
    if (movido) {
      // El clic que llega justo al soltar no debe abrir el enlace.
      sinClic = true;
      setTimeout(() => (sinClic = false), 60);
    }
  };
  addEventListener("pointerup", soltar);
  addEventListener("pointercancel", soltar);

  for (const c of cuerpos.values()) {
    const h = c.hueco;
    h.el.addEventListener("dragstart", (e) => e.preventDefault());
    h.el.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      sobre = h;
      // Pasar rápido por encima lo empuja.
      if (!agarrado && Math.hypot(raton.vx, raton.vy) > 500) {
        c.vx += Math.max(-900, Math.min(900, raton.vx)) * 0.35;
        c.vy += Math.max(-900, Math.min(900, raton.vy)) * 0.35;
        c.vg += Math.max(-1, Math.min(1, raton.vx / 1500)) * 3;
      }
    });
    h.el.addEventListener("pointerleave", () => {
      if (sobre === h) sobre = null;
    });
    h.el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      agarrado = { cuerpo: c, id: e.pointerId, dx: e.clientX - c.ox, dy: e.clientY - c.oy, recorrido: 0 };
      raton.px = e.clientX;
      raton.py = e.clientY;
      raton.t = e.timeStamp;
      raiz.dataset.agarrando = "";
    });
    if (c.objeto) {
      h.el.addEventListener("click", (e) => {
        c.toque = performance.now();
        c.objeto!.tocar(e.detail ? puntoEn(c.objeto!, e.clientX, e.clientY) : null);
        c.vy -= 160;
      });
    }
  }

  /* ---------- Rayos: qué punto de la pantalla del portátil o del chip hay bajo el puntero ---------- */
  const rayo = new Ray();
  const inversa = new Matrix4();
  function puntoEn(o: Objeto, x: number, y: number): Punto | null {
    if (!o.plano) return { x: 0, z: 0 };
    rayo.origin.setFromMatrixPosition(camara.matrixWorld);
    rayo.direction.set((x / ancho) * 2 - 1, 1 - (y / alto) * 2, 0.5).unproject(camara).sub(rayo.origin).normalize();
    rayo.applyMatrix4(inversa.copy(o.plano.matrixWorld).invert());
    const [w, d, g] = o.limites ?? [ANCHO, FONDO, GROSOR + 0.1];
    const t = (g - rayo.origin.y) / rayo.direction.y;
    if (!(t > 0)) return null;
    const p = { x: rayo.origin.x + rayo.direction.x * t, z: rayo.origin.z + rayo.direction.z * t };
    return Math.abs(p.x) < w / 2 && Math.abs(p.z) < d / 2 ? p : null;
  }

  /* ---------- Qué hay cerca de la vista ---------- */
  const cerca = new Set<Element>();
  const vistas = new IntersectionObserver(
    (es) => {
      for (const e of es) e.isIntersecting ? cerca.add(e.target) : cerca.delete(e.target);
      arrancar();
    },
    { rootMargin: "35% 0px" },
  );
  for (const c of cuerpos.values()) vistas.observe(c.hueco.el);

  let avance = scrollY; // el desplazamiento, sin los saltos de la rueda del ratón

  /* ---------- Bucle ---------- */
  let tiempo = 0;
  let ultimo = 0;
  let id = 0;
  let listo = false;
  let pausada = raiz.hasAttribute("data-pausa");
  let limpio = false;

  function dibujar(dt: number, ahora: number) {
    if (!pausada) tiempo += dt;
    reloj.value = tiempo;
    // Persigue a la página con suavidad. En un salto largo (un enlace del menú) no cruza toda la web.
    const falta = scrollY - avance;
    avance = Math.abs(falta) > alto * 1.5 ? scrollY : avance + falta * (1 - Math.exp(-dt * 8));
    raton.sx += (raton.x - raton.sx) * (1 - Math.exp(-dt * 4));
    raton.sy += (raton.y - raton.sy) * (1 - Math.exp(-dt * 4));
    contra.color.setRGB(tinte[0], tinte[1], tinte[2], SRGBColorSpace);
    // Con las luces apagadas solo queda lo que brilla por sí mismo.
    const luz = ambiente.luz;
    sol.intensity = 2 * luz;
    frente.intensity = 0.9 * luz;
    contra.intensity = 2.4 * (0.25 + 0.75 * luz);
    escena.environmentIntensity = 0.06 + 0.54 * luz;
    render.toneMappingExposure = 1.12;

    let n = 0;
    let algo = false;
    for (const c of cuerpos.values()) {
      const hueco = c.hueco;
      const y = hueco.y - avance;
      const enMano = agarrado?.cuerpo === c;
      // Muelle que lo devuelve a su sitio.
      if (!enMano) {
        c.vx += (-c.ox * 46 - c.vx * 5.2) * dt;
        c.vy += (-c.oy * 46 - c.vy * 5.2) * dt;
        c.ox += c.vx * dt;
        c.oy += c.vy * dt;
      }
      c.giro += c.vg * dt;
      c.cabeceo += c.vc * dt;
      c.vg += (-Math.sin(c.giro / 2) * 2 * 5 - c.vg * 1.5) * dt;
      c.vc += (-c.cabeceo * 14 - c.vc * 3.2) * dt;
      c.crece += ((enMano ? 1.35 : sobre === hueco ? 1 : 0) - c.crece) * (1 - Math.exp(-dt * 10));

      const r = Math.max(hueco.w, hueco.h) * 0.75;
      // En el escenario de las áreas solo se dibuja el elegido; al volver, entra girando otra vez.
      const fuera = hueco.el.closest("[data-fuera]") !== null;
      if (fuera) c.entra = 0;
      const visible = !fuera && y > -r && y < alto + r;
      if (visible && listo) c.entra = Math.min(1, c.entra + dt);
      const flota = Math.sin(tiempo * 0.9 + n * 1.9) * Math.min(9, hueco.h * 0.028);
      const llega = rebote(c.entra);
      n++;

      if (!c.objeto) {
        const el = hueco.el.firstElementChild as HTMLElement;
        const delante = el.lastElementChild as HTMLElement;
        if (!visible) continue;
        el.style.transform = `translate3d(${c.ox.toFixed(1)}px, ${(c.oy + flota).toFixed(1)}px, 0) rotate(${(Math.tanh(c.giro * 0.5) * 14).toFixed(2)}deg) scale(${(1 + c.crece * 0.05).toFixed(3)})`;
        delante.style.transform = `translate3d(${(raton.sx * hueco.h * 0.016).toFixed(1)}px, ${(raton.sy * hueco.h * 0.01).toFixed(1)}px, 0)`;
        continue;
      }
      const { grupo, medio, inclina, gira = 1 } = c.objeto;
      grupo.visible = visible;
      if (!visible) {
        c.objeto.apuntar?.(null);
        continue;
      }
      algo = true;
      const escala = Math.min(hueco.w / (2 * medio[0]), hueco.h / (2 * medio[1])) * (1 + c.crece * 0.06) * Math.max(0.001, 0.25 + 0.75 * llega);
      // Entra volando desde fuera, en la dirección en la que está.
      const fx = (hueco.x - ancho / 2) * (1 - llega) * 1.6;
      const fy = (y - alto / 2) * (1 - llega) * 1.6;
      grupo.position.set(hueco.x - ancho / 2 + c.ox + fx, alto / 2 - y - c.oy - fy + flota, enMano ? 60 : 0);
      grupo.scale.setScalar(escala);
      const paso = y / alto - 0.5; // gira un poco al cruzar la pantalla
      grupo.rotation.set(inclina + c.cabeceo + raton.sy * 0.12 - paso * 0.25, hueco.giro + (c.giro + raton.sx * 0.2 + Math.sin(tiempo * 0.5 + n) * 0.13 + paso * 0.55 + (1 - llega) * 2.4) * gira, 0);

      const encima = sobre === hueco && !enMano;
      if (encima && c.objeto.plano) grupo.updateMatrixWorld(true);
      const p = encima ? puntoEn(c.objeto, raton.px, raton.py) : null;
      c.objeto.apuntar?.(p);
      if (hueco.el.tagName === "BUTTON") hueco.el.style.cursor = p && hueco.el.dataset.objeto === "portatil" && !pausada ? "none" : "";
      const vivo = !pausada || ahora - c.toque < 2500;
      c.objeto.animar(tiempo + n * 0.7, vivo ? dt : 0, 0.5 + c.crece * 0.5);
    }
    if (algo || !limpio) render.render(escena, camara);
    limpio = !algo;
  }

  function cuadro(ahora: number) {
    id = 0;
    const ms = ultimo ? ahora - ultimo : 16;
    ultimo = ahora;
    if (ahora - inicio > 2500) regulador.medir(ms);
    dibujar(Math.min(0.033, ms / 1000), ahora);
    // No para hasta haber alcanzado a la página y borrado lo último que dibujó.
    if (cerca.size || agarrado || !limpio || Math.abs(scrollY - avance) > 1) id = requestAnimationFrame(cuadro);
    else ultimo = 0; // nada a la vista: la GPU descansa
  }
  function arrancar() {
    if (id || !listo || !cerca.size) return;
    if (!ultimo) avance = scrollY;
    id = requestAnimationFrame(cuadro);
  }
  addEventListener("novedad-pausa", () => (pausada = raiz.hasAttribute("data-pausa")));
  lienzo.addEventListener("webglcontextlost", () => {
    listo = false;
    cancelAnimationFrame(id);
    alPerder();
  });

  medir();
  await Promise.all([...cuerpos.values()].map((c) => c.objeto?.preparado));
  await render.compileAsync(escena, camara);
  // La gráfica termina de preparar cada objeto la primera vez que lo dibuja. Se hace ya, en una esquina de
  // 4 píxeles, para que no dé un tirón al llegar a su sección.
  render.setViewport(0, 0, 4, 4);
  const mallas = [...cuerpos.values()].flatMap((c) => (c.objeto ? [c.objeto] : []));
  for (const o of mallas) {
    for (const otro of mallas) otro.grupo.visible = otro === o;
    o.grupo.position.set(0, 0, 0);
    o.animar(3, 0.016, 0.5);
    o.calentar?.(true);
    render.render(escena, camara);
    o.calentar?.(false);
    await ceder();
  }
  render.clear();
  medir();
  listo = true;
  const inicio = performance.now();
  // Si se recarga a mitad de página, lo que ya está a la vista aparece colocado.
  if (scrollY > alto * 0.5) for (const c of cuerpos.values()) c.entra = 1;
  if (import.meta.env.PUBLIC_FOTOS) {
    // Solo al generar las imágenes de reserva: retrata un objeto con fondo transparente.
    (globalThis as any).foto = (nombre: string, giro: number, lado = 640) => {
      cancelAnimationFrame(id);
      for (const [k, c] of cuerpos) if (c.objeto) c.objeto.grupo.visible = k === nombre;
      const { objeto } = cuerpos.get(nombre)!;
      const { grupo, medio, inclina } = objeto!;
      escena.children.forEach((x) => x.type === "Points" && (x.visible = false));
      render.setPixelRatio(1);
      render.setSize(lado, Math.round((lado * medio[1]) / medio[0]), false);
      camara.aspect = medio[0] / medio[1];
      const h = (lado * medio[1]) / medio[0];
      camara.position.z = h / 2 / Math.tan((FOV * Math.PI) / 360);
      camara.updateProjectionMatrix();
      grupo.position.set(0, 0, 0);
      grupo.scale.setScalar((lado / (2 * medio[0])) * 0.88);
      grupo.rotation.set(inclina, giro, 0);
      for (let i = 0; i < 90; i++) objeto!.animar(i / 60 + 3, 1 / 60, 0.6);
      render.render(escena, camara);
      return lienzo.toDataURL("image/webp", 0.86);
    };
  }
  arrancar();
}
