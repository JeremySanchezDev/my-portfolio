/* Escena 3D de la portada: monta las tres capas y mueve la cámara con el scroll. */
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  Box3,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Float32BufferAttribute,
  InstancedMesh,
  Object3D,
  PerspectiveCamera,
  PMREMGenerator,
  Points,
  Ray,
  Scene,
  SRGBColorSpace,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { ANCHO, FONDO, GROSOR, AMBAR, CIAN, capaAgentes, capaRust, capaWeb, suave } from "./piezas";
import { Regulador, type Ajustes } from "./calidad";
import { tinte } from "./fondo";

interface Toma {
  giro: number;
  alto: number;
  dist: number;
  ancho: number; // lo que debe caber a lo ancho
  mira: number; // altura a la que apunta la cámara
  sube: number; // desplaza la imagen en pantalla (fracción del alto)
  capas: [number, number, number];
  foco: [number, number, number];
  union: number;
}

const PORTADA: Toma = { giro: 0.7, alto: 0.42, dist: 21.5, ancho: 8.2, mira: 0, sube: 0.012, capas: [1.5, 0, -1.5], foco: [0.45, 0.45, 0.45], union: 1 };
const TOMAS: Toma[] = [
  PORTADA,
  { giro: 0.36, alto: 0.62, dist: 14.6, ancho: 7.4, mira: 1.5, sube: 0.2, capas: [1.5, -11, -15], foco: [1, 0, 0], union: 0 },
  { giro: -0.34, alto: 0.7, dist: 15, ancho: 7.4, mira: 0.3, sube: 0.2, capas: [9.5, 0, -11], foco: [0, 1, 0], union: 0 },
  { giro: 0.34, alto: 0.66, dist: 14.6, ancho: 7.4, mira: -1.5, sube: 0.2, capas: [15, 8, -1.5], foco: [0, 0, 1], union: 0 },
];
/** Coloca las capas en el hueco libre [arriba, abajo] de la pantalla, en píxeles, para que nunca pisen el texto.
 *  `mide` es lo que ocupan a una distancia 1 y `centro` dónde caen, como fracción del alto. */
function encajar(toma: Toma, mide: number, centro: number, arriba: number, abajo: number, alto: number) {
  const hueco = Math.max(alto * 0.2, abajo - arriba);
  toma.dist = Math.max(14, (mide * alto) / hueco);
  toma.sube = centro - (arriba + abajo) / 2 / alto;
}
const CIERRE: Toma = { ...PORTADA, giro: 0.24, alto: 0.4, dist: 24, ancho: 9, sube: 0.19 };

export interface Montaje {
  lienzo: HTMLCanvasElement;
  portada: HTMLElement;
  pasos: HTMLElement[];
  cierre: HTMLElement;
  salida: HTMLElement;
  etiquetas: HTMLElement[];
  ajustes: Ajustes;
  alPerder(): void;
}

const mezclar = (a: number, b: number, t: number) => a + (b - a) * t;
function entre(a: Toma, b: Toma, t: number): Toma {
  const tres = (x: Toma["capas"], y: Toma["capas"]) => x.map((v, i) => mezclar(v, y[i], t)) as Toma["capas"];
  return {
    giro: mezclar(a.giro, b.giro, t),
    alto: mezclar(a.alto, b.alto, t),
    dist: mezclar(a.dist, b.dist, t),
    ancho: mezclar(a.ancho, b.ancho, t),
    mira: mezclar(a.mira, b.mira, t),
    sube: mezclar(a.sube, b.sube, t),
    capas: tres(a.capas, b.capas),
    foco: tres(a.foco, b.foco),
    union: mezclar(a.union, b.union, t),
  };
}

const ceder = () => new Promise<void>((r) => setTimeout(r, 0));

export async function montar({ lienzo, portada, pasos, cierre, salida, etiquetas, ajustes, alPerder }: Montaje) {
  const raiz = document.documentElement;
  const render = new WebGLRenderer({ canvas: lienzo, alpha: true, antialias: ajustes.suavizado, powerPreference: "high-performance", stencil: false });
  render.toneMapping = ACESFilmicToneMapping;
  render.toneMappingExposure = 1.15;
  render.setClearColor(0x000000, 0);

  const escena = new Scene();
  const camara = new PerspectiveCamera(30, 1, 0.5, 80);

  // Reflejos de estudio, calculados una sola vez.
  const pmrem = new PMREMGenerator(render);
  escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  escena.environmentIntensity = 0.55;
  pmrem.dispose();
  const sol = new DirectionalLight("#FFF3E8", 2.1);
  sol.position.set(-4, 9, 5);
  const contra = new DirectionalLight("#ffffff", 2.2);
  contra.position.set(6, 2, -7);
  escena.add(sol, contra);
  await ceder();

  const capas = [capaWeb(), capaAgentes(), capaRust()];
  capas.forEach((c) => escena.add(c.grupo));
  await ceder();

  /* Hilos de luz que unen las capas por las esquinas. */
  const reloj = { value: 0 };
  const hilosMat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uT: reloj, uFuerza: { value: 1 }, uA: { value: new Color(AMBAR) }, uB: { value: new Color(CIAN) } },
    vertexShader: `
      varying float vY; varying float vU;
      void main(){
        vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vY = w.y; vU = w.y * 0.42 + float(gl_InstanceID) * 0.37;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      uniform float uT, uFuerza; uniform vec3 uA, uB; varying float vY; varying float vU;
      void main(){
        float p = fract(vU + uT * 0.33);
        float pulso = smoothstep(0.72, 0.97, p) * (1.0 - smoothstep(0.97, 1.0, p));
        gl_FragColor = vec4(mix(uA, uB, smoothstep(-1.5, 0.3, vY)), (0.16 + pulso) * uFuerza);
        #include <colorspace_fragment>
      }`,
  });
  const hilos = new InstancedMesh(new CylinderGeometry(0.022, 0.022, 1, 6, 1, true).translate(0, 0.5, 0), hilosMat, 8);
  hilos.frustumCulled = false;
  const esquinas = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([x, z]) => [x * (ANCHO / 2 - 0.2), z * (FONDO / 2 - 0.2)]);
  escena.add(hilos);

  /* Polvo en suspensión. */
  const polvoGeo = new BufferGeometry();
  const pos = new Float32Array(ajustes.polvo * 3);
  for (let i = 0; i < ajustes.polvo; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 26;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 26;
  }
  polvoGeo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  const polvoMat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uT: reloj, uEscala: { value: 1 } },
    vertexShader: `
      uniform float uT, uEscala; varying float vA;
      void main(){
        vec3 p = position;
        p.y = mod(p.y + uT * (0.12 + 0.1 * fract(position.x * 7.3)) + 7.0, 14.0) - 7.0;
        p.x += sin(uT * 0.3 + position.z) * 0.3;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        vA = (0.35 + 0.65 * fract(position.z * 5.1)) * (1.0 - smoothstep(4.0, 7.0, abs(p.y)));
        gl_PointSize = uEscala * (28.0 + 26.0 * fract(position.x * 3.7)) / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying float vA;
      void main(){
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(1.0, 0.86, 0.74, (1.0 - smoothstep(0.0, 1.0, d)) * vA * 0.55);
      }`,
  });
  const polvo = new Points(polvoGeo, polvoMat);
  polvo.frustumCulled = false;
  if (ajustes.polvo) escena.add(polvo);

  /* ---------- Tamaño y resolución ---------- */
  let ancho = 1;
  let alto = 1;
  let marcas: number[] = [];
  let finInicio = 0;
  let topeCierre = 0;
  const regulador = new Regulador(() => medir());
  function medir() {
    ancho = lienzo.clientWidth || innerWidth;
    alto = lienzo.clientHeight || innerHeight;
    // Tope de ~5 millones de píxeles: en pantallas 4K no hace falta más.
    const tope = Math.sqrt(5e6 / (ancho * alto));
    const densidad = Math.min(devicePixelRatio || 1, ajustes.densidad, tope) * regulador.escala;
    render.setPixelRatio(densidad);
    render.setSize(ancho, alto, false);
    camara.aspect = ancho / alto;
    polvoMat.uniforms.uEscala.value = densidad;
    marcas = [0, ...pasos.map((p) => p.offsetTop)];
    finInicio = salida.offsetTop;
    topeCierre = cierre.offsetTop;
    const nombre = portada.querySelector("h1")!.getBoundingClientRect();
    const pie = portada.querySelector(".pie")!.getBoundingClientRect();
    encajar(PORTADA, 11.4, 0.52, nombre.bottom + scrollY - nombre.height * 0.12, pie.top + scrollY - 14, alto);
    const titulo = cierre.querySelector("h2")!.getBoundingClientRect();
    const finPagina = raiz.scrollHeight - innerHeight;
    encajar(CIERRE, 10.3, 0.512, 76, titulo.top + scrollY - finPagina - 10, alto);
    // Medidas de cada capa sola: lo que ocupa y dónde cae.
    const medidas = [
      [6.9, 0.521],
      [7.5, 0.55],
      [7.3, 0.529],
    ];
    pasos.forEach((paso, i) => {
      const texto = paso.querySelector<HTMLElement>(".texto")!;
      const fin = texto.offsetTop - paso.offsetTop - (paso.offsetHeight - innerHeight);
      encajar(TOMAS[i + 1], medidas[i][0], medidas[i][1], 74, fin - 6, alto);
    });
    raiz.dataset.densidad = densidad.toFixed(2);
  }
  const observador = new ResizeObserver(medir);
  observador.observe(lienzo);
  observador.observe(document.body);
  medir();

  /* ---------- Entrada del usuario ---------- */
  const raton = new Vector2(0, 0);
  const suavizado = new Vector2(0, 0);
  let zona: HTMLElement | null = null; // sección que hay bajo el puntero, sin contar textos ni botones
  let arrastre = 0; // giro añadido al arrastrar
  let inercia = 0;
  let agarrado = false;
  let recorrido = 0;
  let ultimaX = 0;
  let toque = -Infinity; // cuándo se tocó una capa por última vez
  let encima = -1;
  let etiquetada = -1;
  const zonas = [portada, ...pasos, cierre];
  const zonaDe = (e: Event) => {
    const el = e.target as Element;
    return el.closest?.("a, button, .texto > *") ? null : (zonas.find((z) => z.contains(el)) ?? null);
  };
  const situar = (e: PointerEvent | MouseEvent) => raton.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);

  addEventListener(
    "pointermove",
    (e) => {
      if (agarrado) {
        const dx = e.clientX - ultimaX;
        ultimaX = e.clientX;
        inercia = (dx / Math.min(innerWidth, 1100)) * 6;
        arrastre -= inercia;
        recorrido += Math.abs(dx);
        if (recorrido > 40) raiz.dataset.giro = "";
      }
      if (e.pointerType === "touch") return;
      situar(e);
      zona = zonaDe(e);
    },
    { passive: true },
  );
  for (const z of [portada, cierre]) {
    z.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || !zonaDe(e)) return;
      if (e.pointerType === "mouse") e.preventDefault(); // arrastrar gira la escena, no selecciona texto
      agarrado = true;
      recorrido = 0;
      ultimaX = e.clientX;
    });
  }
  for (const fin of ["pointerup", "pointercancel", "blur"]) addEventListener(fin, () => (agarrado = false));
  document.addEventListener("pointerleave", () => (zona = null));

  portada.addEventListener("click", (e) => {
    if (recorrido > 8 || !zonaDe(e)) return;
    situar(e);
    const i = capaBajoPuntero();
    if (i >= 0) pasos[i].scrollIntoView({ behavior: pausada ? "auto" : "smooth" });
  });
  pasos.forEach((paso, i) =>
    paso.addEventListener("click", (e) => {
      if (!zonaDe(e)) return;
      situar(e);
      const p = puntoEnCapa(i);
      if (!p) return;
      toque = performance.now();
      capas[i].tocar(p);
    }),
  );
  etiquetas.forEach((el, i) => {
    for (const [evento, valor] of [["pointerenter", i], ["pointerleave", -1], ["focus", i], ["blur", -1]] as const) el.addEventListener(evento, () => (etiquetada = valor));
  });

  /* ---------- Qué parte se ve ---------- */
  let veInicio = true;
  let veCierre = false;
  const vistas = new IntersectionObserver((es) => {
    for (const e of es) {
      if (e.target === cierre) veCierre = e.isIntersecting;
      else visibles.set(e.target, e.isIntersecting);
    }
    veInicio = [...visibles.values()].some(Boolean);
    arrancar();
  });
  const visibles = new Map<Element, boolean>();
  [portada, ...pasos, cierre].forEach((el) => vistas.observe(el));

  /* ---------- Bucle ---------- */
  let avance = 0;
  let actual: Toma = PORTADA;
  let tiempo = 0;
  let entrada = 0; // 0 → 1 mientras las capas caen en su sitio
  let ultimo = 0;
  let id = 0;
  let pausada = raiz.hasAttribute("data-pausa");
  const alza = [0, 0, 0];
  const rayo = new Ray();
  const caja = new Box3();
  const golpe = new Vector3();
  const v = new Vector3();
  const objeto = new Object3D();

  const rebote = (x: number) => (x >= 1 ? 1 : 1 - Math.exp(-6.2 * x) * Math.cos(7.5 * x));

  function apuntarRayo() {
    rayo.origin.setFromMatrixPosition(camara.matrixWorld);
    rayo.direction.set(raton.x, raton.y, 0.5).unproject(camara).sub(rayo.origin).normalize();
  }
  function capaBajoPuntero() {
    apuntarRayo();
    let mejor = -1;
    let cerca = Infinity;
    capas.forEach((c, i) => {
      const y = c.grupo.position.y;
      caja.min.set(-ANCHO / 2, y, -FONDO / 2);
      caja.max.set(ANCHO / 2, y + 0.4, FONDO / 2);
      if (!rayo.intersectBox(caja, golpe)) return;
      const d = golpe.distanceToSquared(rayo.origin);
      if (d < cerca) {
        cerca = d;
        mejor = i;
      }
    });
    return mejor;
  }
  /** Punto de la superficie de una capa que hay bajo el puntero, o null si cae fuera. */
  function puntoEnCapa(i: number) {
    apuntarRayo();
    const t = (capas[i].grupo.position.y + GROSOR + 0.1 - rayo.origin.y) / rayo.direction.y;
    if (!(t > 0)) return null;
    const x = rayo.origin.x + rayo.direction.x * t;
    const z = rayo.origin.z + rayo.direction.z * t;
    return Math.abs(x) < ANCHO / 2 && Math.abs(z) < FONDO / 2 ? { x, z } : null;
  }

  function progreso() {
    const y = scrollY;
    for (let i = marcas.length - 1; i > 0; i--) {
      if (y >= marcas[i]) return i;
      if (y >= marcas[i - 1]) {
        const t = (y - marcas[i - 1]) / (marcas[i] - marcas[i - 1]);
        // Se detiene un poco en cada capa y viaja rápido entre ellas.
        return i - 1 + suave((t - 0.14) / 0.72);
      }
    }
    return 0;
  }

  function dibujar(dt: number) {
    const k = 1 - Math.exp(-dt * 7);
    if (!pausada) tiempo += dt;
    reloj.value = tiempo;
    entrada = Math.min(1, entrada + dt / 1.7);

    if (veCierre && !veInicio) {
      actual = CIERRE;
    } else {
      const meta = progreso();
      avance += (meta - avance) * k;
      if (Math.abs(meta - avance) < 0.0004) avance = meta;
      const i = Math.min(TOMAS.length - 2, Math.floor(avance));
      actual = entre(TOMAS[i], TOMAS[i + 1], avance - i);
    }

    // El lienzo se desvanece antes de que llegue el texto de la sección siguiente.
    const ver = veInicio ? suave((finInicio - scrollY - alto * 0.3) / (alto * 0.5)) : suave((scrollY + alto * 0.85 - topeCierre) / (alto * 0.5));
    lienzo.style.opacity = ver.toFixed(3);
    contra.color.setRGB(tinte[0], tinte[1], tinte[2], SRGBColorSpace);

    suavizado.lerp(raton, 1 - Math.exp(-dt * 4));
    if (!agarrado) {
      arrastre -= inercia;
      inercia *= Math.exp(-dt * 5);
      if (actual.union < 0.6) arrastre *= Math.exp(-dt * 6);
    }

    // Cámara.
    const vaiven = Math.sin(tiempo * 0.32) * 0.13 * actual.union;
    const giro = actual.giro + vaiven + arrastre + suavizado.x * 0.12;
    const elevacion = actual.alto - suavizado.y * 0.06 + (1 - rebote(entrada)) * 0.25;
    const cabe = actual.ancho / (2 * Math.tan((camara.fov * Math.PI) / 360) * camara.aspect);
    const dist = Math.max(actual.dist, cabe);
    camara.position.set(Math.sin(giro) * Math.cos(elevacion) * dist, actual.mira + Math.sin(elevacion) * dist, Math.cos(giro) * Math.cos(elevacion) * dist);
    camara.lookAt(0, actual.mira, 0);
    camara.setViewOffset(ancho, alto, 0, actual.sube * alto, ancho, alto);
    camara.updateMatrixWorld();

    // ¿Qué hay bajo el puntero?
    encima = zona === portada && !agarrado && actual.union > 0.8 ? capaBajoPuntero() : -1;
    // En pausa solo se mueve lo que la persona acaba de tocar.
    const vivo = !pausada || performance.now() - toque < 2500;
    const activa = pasos.indexOf(zona as HTMLElement);
    capas.forEach((c, i) => {
      const p = activa >= 0 && actual.foco[i] > 0.85 ? puntoEnCapa(i) : null;
      c.apuntar(p);
      // En la capa web, el cursor 3D sustituye al de verdad.
      pasos[i].style.cursor = p ? (i === 0 && !pausada ? "none" : "pointer") : "";
    });
    const elegida = etiquetada >= 0 ? etiquetada : encima;
    portada.style.cursor = agarrado ? "grabbing" : encima >= 0 ? "pointer" : "grab";

    capas.forEach((c, i) => {
      alza[i] += ((elegida === i ? 1 : 0) - alza[i]) * (1 - Math.exp(-dt * 9));
      const caida = 1 - rebote(Math.min(1, Math.max(0, entrada * 1.35 - (2 - i) * 0.16)));
      const flota = Math.sin(tiempo * 0.9 + i * 1.4) * 0.06;
      c.grupo.position.y = actual.capas[i] + flota + alza[i] * 0.28 + caida * 7;
      const foco = Math.min(1, actual.foco[i] + alza[i] * 0.6);
      c.grupo.visible = Math.abs(c.grupo.position.y - actual.mira) < 9;
      if (c.grupo.visible) c.animar(tiempo + i * 0.7, vivo ? dt : 0, foco);
      etiquetas[i]?.toggleAttribute("data-activa", elegida === i);
    });

    // Hilos entre capas.
    const fuerza = actual.union * suave((entrada - 0.7) / 0.3);
    hilos.visible = fuerza > 0.01;
    hilosMat.uniforms.uFuerza.value = fuerza;
    if (hilos.visible) {
      for (let g = 0; g < 2; g++) {
        const abajo = capas[g + 1].grupo.position.y + GROSOR;
        const largo = Math.max(0.001, capas[g].grupo.position.y - abajo);
        esquinas.forEach(([x, z], e) => {
          objeto.position.set(x, abajo, z);
          objeto.scale.set(1, largo, 1);
          objeto.updateMatrix();
          hilos.setMatrixAt(g * 4 + e, objeto.matrix);
        });
      }
      hilos.instanceMatrix.needsUpdate = true;
    }
    // Etiquetas HTML pegadas a la esquina derecha de cada capa.
    const visibleEtiquetas = veInicio ? suave((actual.union - 0.75) / 0.25) * suave((entrada - 0.75) / 0.25) : 0;
    if (etiquetas.length && etiquetas[0].offsetParent !== null) {
      capas.forEach((c, i) => {
        let mejor = -Infinity;
        let mx = 0;
        let my = 0;
        for (const [x, z] of esquinas) {
          v.set(x * 1.08, c.grupo.position.y + GROSOR, z * 1.08).project(camara);
          if (v.x > mejor) {
            mejor = v.x;
            mx = v.x;
            my = v.y;
          }
        }
        etiquetas[i].style.transform = `translate3d(${((mx * 0.5 + 0.5) * ancho).toFixed(1)}px, ${((0.5 - my * 0.5) * alto).toFixed(1)}px, 0)`;
        etiquetas[i].style.opacity = visibleEtiquetas.toFixed(3);
        etiquetas[i].style.visibility = visibleEtiquetas < 0.02 ? "hidden" : "visible";
      });
    }

    render.render(escena, camara);
  }

  function cuadro(ahora: number) {
    id = 0;
    if (!veInicio && !veCierre) {
      ultimo = 0;
      return; // nada a la vista: la GPU descansa
    }
    const ms = ultimo ? ahora - ultimo : 16;
    ultimo = ahora;
    if (entrada >= 1) regulador.medir(ms);
    dibujar(Math.min(0.05, ms / 1000));
    id = requestAnimationFrame(cuadro);
  }
  function arrancar() {
    if (!id && listo && (veInicio || veCierre)) id = requestAnimationFrame(cuadro);
  }
  let listo = false;

  addEventListener("novedad-pausa", () => {
    pausada = raiz.hasAttribute("data-pausa");
  });
  lienzo.addEventListener("webglcontextlost", () => {
    listo = false;
    cancelAnimationFrame(id);
    alPerder();
  });

  // Prepara los sombreadores sin trabar la página y empieza.
  await render.compileAsync(escena, camara);
  listo = true;
  avance = progreso();
  lienzo.style.transition = "none";
  if (avance > 0.02) entrada = 1; // si se recarga a mitad de página, sin caída
  arrancar();
}
