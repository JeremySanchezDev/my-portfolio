/* Teclado mecánico con las tecnologías en las teclas. Al pulsar una de las cuatro grandes sale de ella su mecanismo
 * y le crecen cables de luz hasta las tecnologías que Jeremy usa con ella.
 * Todas las teclas son una sola malla y sus letras otra: cada vértice sabe a qué tecla pertenece y la tarjeta
 * gráfica la sube, la baja y la enciende. */
import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Float32BufferAttribute,
  Path,
  PlaneGeometry,
  QuadraticBezierCurve3,
  Shape,
  ShaderMaterial,
  SRGBColorSpace,
  TubeGeometry,
  Vector2,
  Vector3,
  type BufferGeometry,
  type Material,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { MECANISMOS } from "./mecanismos";
import type { Objeto } from "./objetos";
import { bloque, extruir, halo, limitar, luz, pintar, redondeado, suave, unir, type Punto } from "./piezas";

interface Tecla {
  texto: string;
  color: string;
  letra: string; // fuente de la leyenda
  tam: number;
  grande: boolean;
  x: number;
  z: number;
  w: number;
  d: number;
}
interface Onda {
  x: number;
  z: number;
  t: number;
}

const FUERTES: Record<string, [color: string, letra: string, tam: number]> = {
  rust: ["#FFB547", '800 1px "Big Shoulders Stencil"', 1.12],
  react: ["#4FE0E6", '700 1px "Bricolage Grotesque"', 0.92],
  supabase: ["#7DF0A4", '800 1px "Unbounded"', 0.6],
  ia: ["#B79BFF", 'italic 600 1px "Fraunces"', 0.86],
};
/** Con qué trabaja cada una: de aquí salen los cables. */
const CABLES: Record<string, string[]> = {
  rust: ["Tauri", "Whisper", "ONNX Runtime"],
  react: ["TypeScript", "Vite", "Next.js"],
  supabase: ["SQL", "PostgreSQL", "Node.js", "RBAC"],
  ia: ["MCP", "Whisper", "ONNX Runtime"],
};
const GRUPOS = ["#FFCF8F", "#8DEFF3", "#A6F5C0", "#D3C4FF", "#FFB3D9"];
const NORMAL = '700 1px "Bricolage Grotesque"';
const TOPE = 48; // teclas que caben en los uniformes
const PASO = 0.95; // fondo de una fila
const PASO_GRANDE = 1.55;
const HUELGO = 0.1;
const ALTO = 0.46;
const ALTO_GRANDE = 0.6;
const AIRE = 2; // sitio que se guarda encima para los mecanismos
const SUBE = 0.34; // lo que se levanta una tecla conectada
const PUNTOS = 170; // píxeles de textura por unidad

/** Tecla más estrecha por arriba, como las de verdad. */
function pieza(t: Tecla, i: number) {
  const w = t.w - HUELGO;
  const d = t.d - HUELGO;
  const h = t.grande ? ALTO_GRANDE : ALTO;
  const g = pintar(bloque(w, h, d, 0, 0, 0, 0.13, 0.05), t.grande ? t.color : `#${new Color("#150D1A").lerp(new Color(t.color), 0.09).getHexString()}`);
  const p = g.attributes.position;
  const n = g.attributes.normal;
  for (let k = 0; k < p.count; k++) {
    const y = limitar(p.getY(k) / h);
    p.setX(k, p.getX(k) * (1 - (y * 0.16) / w));
    p.setZ(k, p.getZ(k) * (1 - (y * 0.16) / d));
    const ny = n.getY(k) + (1 - Math.abs(n.getY(k))) * 0.17;
    const largo = Math.hypot(n.getX(k), ny, n.getZ(k)) || 1;
    n.setXYZ(k, n.getX(k) / largo, ny / largo, n.getZ(k) / largo);
  }
  // Debajo de la gorra va el vástago del interruptor, que asoma cuando la tecla se levanta.
  const vastago = pintar(bloque(t.grande ? 0.7 : 0.4, 0.4, 0.34, 0, -0.4, 0, 0.05, 0), t.color);
  const todo = mergeGeometries([g, vastago]);
  todo.translate(t.x, 0, t.z);
  return numerar(todo, i);
}
function numerar(g: BufferGeometry, i: number) {
  g.setAttribute("aT", new Float32BufferAttribute(new Float32Array(g.attributes.position.count).fill(i), 1));
  return g;
}

/** Reparte las teclas en filas y las estira para que todas las filas midan lo mismo. */
function colocar(fuertes: Tecla[], grupos: Tecla[][], columnas: number) {
  const ancho = (t: Tecla) => 0.6 + t.texto.length * 0.155;
  const filas: Tecla[][] = [];
  if (columnas > 8) filas.push(fuertes, ...grupos);
  else {
    filas.push(fuertes.slice(0, 2), fuertes.slice(2));
    let fila: Tecla[] = [];
    let suma = 0;
    for (const t of grupos.flat()) {
      if (suma + ancho(t) > columnas) {
        filas.push(fila);
        fila = [];
        suma = 0;
      }
      fila.push(t);
      suma += ancho(t);
    }
    filas.push(fila);
  }
  const fondo = filas.reduce((s, f) => s + (f[0].grande ? PASO_GRANDE : PASO), 0);
  let z = -fondo / 2;
  for (const f of filas) {
    const d = f[0].grande ? PASO_GRANDE : PASO;
    const sobra = f[0].grande ? 0 : (columnas - f.reduce((s, t) => s + ancho(t), 0)) / f.length;
    let x = -columnas / 2;
    for (const t of f) {
      t.w = t.grande ? columnas / f.length : ancho(t) + sobra;
      t.d = d;
      t.x = x + t.w / 2;
      t.z = z + d / 2;
      x += t.w;
    }
    z += d;
  }
  return fondo;
}

export function teclado(el: HTMLElement): Objeto {
  const datos = JSON.parse(el.closest<HTMLElement>("[data-teclas]")!.dataset.teclas!) as { fuertes: [string, string][]; grupos: string[][] };
  const hacer = (texto: string, color: string, letra = NORMAL, tam = 0.3, grande = false): Tecla => ({ texto, color, letra, tam, grande, x: 0, z: 0, w: 1, d: 1 });
  const fuertes = datos.fuertes.map(([id, nombre]) => hacer(nombre, ...FUERTES[id], true));
  const grupos = datos.grupos.map((g, i) => g.map((n) => hacer(n, GRUPOS[i])));
  const teclas = [...fuertes, ...grupos.flat()];
  const N = teclas.length;
  const F = fuertes.length;
  const unidas = datos.fuertes.map(([id]) => CABLES[id].map((n) => teclas.findIndex((t) => t.texto === n)).filter((i) => i >= 0));
  const mecanismos = datos.fuertes.map(([id]) => MECANISMOS[id]());

  const grupo = new Group();
  const cuerpo = new Group();
  grupo.add(cuerpo);
  for (const m of mecanismos) cuerpo.add(m.grupo);
  const uniformes = {
    uH: { value: new Float32Array(TOPE) },
    uB: { value: new Float32Array(TOPE) },
    uOnda: { value: new Color(fuertes[0].color) },
  };
  /** Añade a un material la altura y el brillo de cada tecla. */
  const mover = <M extends Material>(m: M, brillo: string) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uniformes);
      s.vertexShader = `attribute float aT; uniform float uH[${TOPE}]; uniform float uB[${TOPE}]; varying float vB;\n${s.vertexShader}`.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n int tecla = int(aT + 0.5); transformed.y += uH[tecla]; vB = uB[tecla];",
      );
      s.fragmentShader = `uniform vec3 uOnda; varying float vB;\n${s.fragmentShader}`.replace("#include <color_fragment>", `#include <color_fragment>\n${brillo}`);
    };
    m.customProgramCacheKey = () => brillo;
    return m;
  };
  const plastico = mover(new MeshPhysicalMaterial({ vertexColors: true, metalness: 0, roughness: 0.5, specularIntensity: 0.07 }), "diffuseColor.rgb = mix(diffuseColor.rgb, uOnda, clamp(vB, 0.0, 1.0) * 0.8);");
  const tinta = mover(new MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false }), "diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.01, 0.03), smoothstep(0.35, 0.8, vB));");

  /** Cables de luz: cada uno crece desde su tecla grande y, al cambiar, se recoge hacia la punta. */
  const cable = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTramo: { value: fuertes.map(() => new Vector2(0, 0)) }, uColor: { value: fuertes.map((f) => new Color(f.color)) }, uT: { value: 0 } },
    vertexShader: `
      attribute float aF; varying float vS; varying vec2 vTramo; varying vec3 vColor;
      uniform vec2 uTramo[${F}]; uniform vec3 uColor[${F}];
      void main(){ int f = int(aF + 0.5); vS = uv.x; vTramo = uTramo[f]; vColor = uColor[f]; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      varying float vS; varying vec2 vTramo; varying vec3 vColor; uniform float uT;
      void main(){
        if (vS < vTramo.x || vS > vTramo.y) discard;
        float pulso = pow(0.5 + 0.5 * cos((vS * 1.6 - uT * 1.1) * 6.2832), 10.0);
        float punta = smoothstep(0.12, 0.0, vTramo.y - vS) * step(vTramo.y, 0.999);
        gl_FragColor = vec4(mix(vColor, vec3(1.0), max(pulso, punta) * 0.85), 0.72 + 0.28 * pulso);
        #include <colorspace_fragment>
      }`,
  });
  /** Luz bajo las teclas, del color de la última que se pulsó. */
  const fondoLuz = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uOnda: uniformes.uOnda, uT: { value: 0 } },
    vertexShader: "varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `
      varying vec2 vP; uniform vec3 uOnda; uniform float uT;
      void main(){
        float olas = 0.5 + 0.5 * sin(vP.x * 0.75 + vP.y * 0.9 - uT * 1.7);
        gl_FragColor = vec4(uOnda, 0.16 + 0.5 * olas * olas);
        #include <colorspace_fragment>
      }`,
  });

  let piezas: Mesh[] = [];
  let arriba = 0; // borde de atrás del teclado
  let brillo: ShaderMaterial | null = null;
  let columnas = 0;

  /** Las leyendas van en una sola imagen, del tamaño del teclado visto desde arriba. */
  async function rotular(fondo: number, mia: number) {
    const lienzo = document.createElement("canvas");
    lienzo.width = columnas * PUNTOS;
    lienzo.height = Math.round(fondo * PUNTOS);
    const c = lienzo.getContext("2d")!;
    await Promise.all([...new Set(teclas.map((t) => t.letra))].map((l) => document.fonts.load(l.replace("1px", "40px"), "Aa").catch(() => {})));
    if (mia !== columnas) return;
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    for (const t of teclas) {
      const poner = (tam: number) => (c.font = t.letra.replace("1px", `${(tam * PUNTOS).toFixed(1)}px`));
      poner(t.tam);
      const cabe = (t.w - (t.grande ? 0.5 : 0.36)) * PUNTOS;
      const mide = c.measureText(t.texto).width;
      if (mide > cabe) poner((t.tam * cabe) / mide);
      const m = c.measureText(t.texto);
      const cx = (t.x + columnas / 2) * PUNTOS;
      const cy = (t.z + fondo / 2) * PUNTOS;
      c.fillStyle = t.grande ? "#1B0D12" : `#${new Color(t.color).lerp(new Color("#ffffff"), 0.45).getHexString()}`;
      c.fillText(t.texto, cx, cy + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
    }
    const textura = new CanvasTexture(lienzo);
    textura.colorSpace = SRGBColorSpace;
    textura.anisotropy = 8;
    tinta.map?.dispose();
    tinta.map = textura;
    tinta.needsUpdate = true;
  }

  function construir(cols: number) {
    columnas = cols;
    for (const m of piezas) {
      m.removeFromParent();
      m.geometry.dispose();
    }
    const fondo = colocar(fuertes, grupos, cols);
    const W = cols + 0.5;
    const D = fondo + 0.5;
    const letras = teclas.map((t, i) => {
      const w = t.w - 0.3;
      const d = t.d - 0.3;
      const g = new PlaneGeometry(w, d);
      const uv = g.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, (t.x + (uv.getX(k) - 0.5) * w) / cols + 0.5, 1 - ((t.z - (uv.getY(k) - 0.5) * d) / fondo + 0.5));
      return numerar(g.rotateX(-Math.PI / 2).translate(t.x, (t.grande ? ALTO_GRANDE : ALTO) + 0.012, t.z), i);
    });
    const aro = redondeado(new Shape(), W + 0.08, D + 0.08, 0.34);
    aro.holes.push(redondeado(new Path(), W - 0.02, D - 0.02, 0.3));
    const resplandor = halo("#FF8A3C", W, D);
    brillo = resplandor.material;
    resplandor.malla.position.y = -0.42;
    const caja = unir([pintar(bloque(W, 0.34, D, 0, -0.4, 0, 0.32, 0.05), "#2A1C33")], new MeshStandardMaterial({ vertexColors: true, metalness: 0.7, roughness: 0.35 }));
    const canto = unir([pintar(extruir(aro, 0.05, 0, 8).translate(0, -0.1, 0), "#FFD9BC")], luz);
    const bajo = new Mesh(new PlaneGeometry(cols + 0.1, fondo + 0.1).rotateX(-Math.PI / 2).translate(0, -0.045, 0), fondoLuz);
    const hilos = unidas.flatMap((lista, f) =>
      lista.map((i) => {
        const a = new Vector3(fuertes[f].x, 0.12, fuertes[f].z + fuertes[f].d * 0.47);
        const b = new Vector3(teclas[i].x, ALTO + SUBE, teclas[i].z - teclas[i].d * 0.3);
        const alto = 0.7 + a.distanceTo(b) * 0.17;
        const g = new TubeGeometry(new QuadraticBezierCurve3(a, new Vector3((a.x + b.x) / 2, alto * 1.7, (a.z + b.z) / 2), b), 30, 0.045, 6);
        g.setAttribute("aF", new Float32BufferAttribute(new Float32Array(g.attributes.position.count).fill(f), 1));
        return g;
      }),
    );
    const cables = new Mesh(mergeGeometries(hilos), cable);
    cables.renderOrder = 2;
    const gorras = new Mesh(mergeGeometries(teclas.map(pieza)), plastico);
    const leyendas = new Mesh(mergeGeometries(letras), tinta);
    leyendas.renderOrder = 1;
    piezas = [resplandor.malla, caja, canto, bajo, gorras, leyendas, cables];
    piezas.forEach((m) => (m.frustumCulled = false));
    cuerpo.add(...piezas);
    arriba = -D / 2;
    const seno = Math.sin(objeto.inclina);
    cuerpo.position.z = AIRE / 2 / seno;
    objeto.limites = [W, D, ALTO];
    objeto.medio = [W * 0.545, (D * seno + 0.9) * 0.53 + AIRE / 2];
    objeto.preparado = rotular(fondo, cols);
  }

  const altura = new Float32Array(N);
  const vel = new Float32Array(N);
  const hundida = new Float32Array(N); // segundos que le quedan abajo
  const encendida = new Float32Array(N);
  const ondas: Onda[] = [];
  const meta = new Color(fuertes[0].color);
  const sale = new Float32Array(F); // cuánto ha salido cada mecanismo
  const tiron = new Float32Array(F);
  const conecta = new Float32Array(N);
  let activa = -1;
  let sobre = -1;
  let siguiente = 0;
  let espera = 1.6;
  let vida = 0;

  const buscar = (p: Punto) => teclas.findIndex((t) => Math.abs(p.x - t.x) < t.w / 2 && Math.abs(p.z - t.z) < t.d / 2);
  function pulsar(i: number) {
    const t = teclas[i];
    hundida[i] = 0.2;
    encendida[i] = 1;
    if (i < F) {
      siguiente = (i + 1) % F;
      if (activa !== i) cable.uniforms.uTramo.value[i].set(0, 0);
      activa = i;
    } else {
      // Una tecla pequeña enciende a las de su grupo.
      activa = -1;
      grupos.find((g) => g.includes(t))?.forEach((h) => (encendida[teclas.indexOf(h)] = 0.75));
      encendida[i] = 1.2;
    }
    meta.set(t.color);
    ondas.push({ x: t.x, z: t.z, t: 0 });
    if (ondas.length > 4) ondas.shift();
    dispatchEvent(new CustomEvent("tecla", { detail: i < F ? i : t.texto }));
  }

  const objeto: Objeto = {
    grupo,
    medio: [6.8, 3.4],
    inclina: 0.86,
    gira: 0.3,
    plano: cuerpo,
    limites: [12, 7, ALTO],
    ajustar(w, h) {
      const cols = w / h < 1.25 ? 6 : 12;
      if (cols !== columnas) construir(cols);
    },
    calentar(si) {
      for (const { grupo: g } of mecanismos) g.scale.setScalar((g.visible = si) ? 1 : 0);
      if (!si) vida = 0;
    },
    apuntar: (p) => (sobre = p ? buscar(p) : -1),
    tocar(p) {
      const i = p ? buscar(p) : siguiente;
      if (i < 0) return;
      pulsar(i);
      espera = 9;
    },
    animar(t, dt, foco) {
      vida += dt || 9; // en pausa no hay caída: se ve ya montado
      // Si nadie lo toca, pulsa él solo las cuatro teclas grandes, una detrás de otra.
      if ((espera -= dt) < 0) {
        espera = 5.6;
        pulsar(siguiente);
      }
      uniformes.uOnda.value.lerp(meta, 1 - Math.exp(-dt * 9));
      brillo?.uniforms.uColor.value.lerp(meta, 1 - Math.exp(-dt * 4));
      if (brillo) brillo.uniforms.uFuerza.value = 0.55 + foco * 0.35 + Math.sin(t * 1.4) * 0.08;
      cable.uniforms.uT.value = fondoLuz.uniforms.uT.value = t;
      for (let f = 0; f < F; f++) {
        const si = f === activa;
        const tramo = cable.uniforms.uTramo.value[f];
        if (si) tramo.y = Math.min(1, tramo.y + dt * 1.5);
        else tramo.x = Math.min(1, tramo.x + dt * 2.4);
        // Sale de su tecla con un muelle y vuelve a ella.
        tiron[f] += (((si ? 1 : 0) - sale[f]) * (si ? 62 : 90) - tiron[f] * (si ? 9 : 19)) * dt;
        sale[f] += tiron[f] * dt;
        const s = Math.max(0, sale[f]);
        const { grupo: g, animar } = mecanismos[f];
        if (!(g.visible = s > 0.015)) continue;
        const k = fuertes[f];
        const llega = Math.min(1.1, s);
        g.position.set(k.x, 0.3 + llega * 1.05 + Math.sin(t * 1.9) * 0.05, k.z + (arriba - 0.62 - k.z) * llega);
        g.scale.setScalar(s * 1.22);
        g.rotation.set(-0.72, (1 - s) * 3.4, 0);
        animar(t);
      }
      for (const o of ondas) o.t += dt;
      while (ondas.length && ondas[0].t > 2.6) ondas.shift();
      for (let i = 0; i < N; i++) {
        const k = teclas[i];
        hundida[i] -= dt;
        encendida[i] *= Math.exp(-dt * 1.3);
        // Muelle de la tecla.
        const enchufada = activa >= 0 && unidas[activa].includes(i) && cable.uniforms.uTramo.value[activa].y > 0.94;
        conecta[i] += ((enchufada ? 1 : 0) - conecta[i]) * (1 - Math.exp(-dt * 8));
        const fin = hundida[i] > 0 || i === activa ? -0.3 : enchufada ? SUBE : sobre === i ? 0.13 : 0;
        vel[i] += ((fin - altura[i]) * 420 - vel[i] * 20) * dt;
        altura[i] += vel[i] * dt;
        let y = altura[i];
        let b = i < F ? 0 : Math.max(encendida[i] * 0.9 + (sobre === i ? 0.3 : 0), conecta[i]);
        for (const o of ondas) {
          const lejos = Math.hypot(k.x - o.x, (k.z - o.z) * 1.1);
          const u = lejos - o.t * 7.5;
          const paso = Math.exp(-u * u * 0.55 - lejos * 0.09);
          y += Math.cos(u * 1.9) * paso * 0.17 * (lejos > 0.3 ? 1 : 0);
          if (i >= F) b += Math.exp(-u * u * 1.1 - lejos * 0.12) * 0.85;
        }
        // La primera vez, las teclas caen en su sitio de izquierda a derecha.
        const cae = 1 - suave((vida - (k.x / columnas + 0.5) * 0.7 - (i % 5) * 0.05) / 0.6);
        uniformes.uH.value[i] = y + cae * cae * 4;
        uniformes.uB.value[i] = b;
      }
    },
  };
  return objeto;
}
