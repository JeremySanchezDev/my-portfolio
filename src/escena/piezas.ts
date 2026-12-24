/* Las tres capas del 3D: una ventana web, un agente con sus herramientas y un motor en Rust. */
import {
  AdditiveBlending,
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  Path,
  PlaneGeometry,
  ShaderMaterial,
  Shape,
  SphereGeometry,
  Vector2,
  type Material,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export const ANCHO = 5.4;
export const FONDO = 4.6;
export const GROSOR = 0.2;

export const CIAN = "#35DDE6";
export const VIOLETA = "#8F63FF";
export const AMBAR = "#FFB547";

export interface Punto {
  x: number;
  z: number;
}

export interface Capa {
  grupo: Group;
  /** t y dt en segundos; foco: 0 lejos, 1 protagonista. */
  animar(t: number, dt: number, foco: number): void;
  /** El puntero está sobre la capa, en coordenadas de la capa (null si no). */
  apuntar(p: Punto | null): void;
  /** Clic o toque sobre la capa. */
  tocar(p: Punto): void;
}

const limitar = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const suave = (x: number) => {
  const t = limitar(x);
  return t * t * (3 - 2 * t);
};

/* ---------- Geometría ---------- */

function redondeado<T extends Path>(s: T, w: number, h: number, r: number): T {
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

function extruir(forma: Shape, alto: number, bisel: number, curvas = 5) {
  const g = new ExtrudeGeometry(forma, {
    depth: Math.max(0.001, alto - bisel * 2),
    bevelEnabled: bisel > 0,
    bevelThickness: bisel,
    bevelSize: bisel,
    bevelOffset: -bisel,
    bevelSegments: 2,
    curveSegments: curvas,
  });
  g.rotateX(-Math.PI / 2);
  g.translate(0, bisel, 0);
  return g;
}

/** Bloque con esquinas redondeadas; (x, z) es su centro y «y» su base. */
function bloque(w: number, alto: number, d: number, x = 0, y = 0, z = 0, r = 0.07, bisel = 0.018) {
  return extruir(redondeado(new Shape(), w, d, Math.min(r, w / 2 - 0.001, d / 2 - 0.001)), alto, Math.min(bisel, alto / 2.2)).translate(x, y, z);
}

/** Tiñe una geometría para poder unir muchas piezas en una sola malla. */
function pintar(g: BufferGeometry, color: string) {
  const base = g.index ? g.toNonIndexed() : g;
  const c = new Color(color);
  const n = base.attributes.position.count;
  const datos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(datos, i * 3);
  base.setAttribute("color", new Float32BufferAttribute(datos, 3));
  base.deleteAttribute("uv");
  return base;
}

const unir = (piezas: BufferGeometry[], material: Material) => {
  const m = new Mesh(mergeGeometries(piezas), material);
  piezas.forEach((p) => p.dispose());
  return m;
};

/* ---------- Materiales compartidos ---------- */

const materia = new MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.42 });
const luz = new MeshBasicMaterial({ vertexColors: true, toneMapped: false });
const metal = new MeshStandardMaterial({ color: "#D98A2B", metalness: 0.95, roughness: 0.3 });

/** Resplandor que rodea a cada losa: una caja difuminada, sin posprocesado. */
function halo(color: string) {
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uColor: { value: new Color(color) }, uFuerza: { value: 0.5 }, uCaja: { value: new Vector2(ANCHO / 2, FONDO / 2) } },
    vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `
      varying vec2 vP; uniform vec3 uColor; uniform float uFuerza; uniform vec2 uCaja;
      void main(){
        vec2 q = abs(vP) - uCaja + 0.35;
        float d = max(length(max(q, 0.0)) - 0.35, 0.0);
        float borde = 1.0 - smoothstep(1.5, 2.1, d);
        gl_FragColor = vec4(uColor, (exp(-d * 5.5) * 0.75 + exp(-d * 1.7) * 0.28) * uFuerza * borde);
        #include <colorspace_fragment>
      }`,
  });
  const m = new Mesh(new PlaneGeometry(ANCHO + 4.4, FONDO + 4.4), material);
  m.rotation.x = -Math.PI / 2;
  m.position.y = -0.03;
  m.renderOrder = -1;
  return { malla: m, material };
}

function losa(color: string, borde: string) {
  const aro = redondeado(new Shape(), ANCHO + 0.07, FONDO + 0.07, 0.36);
  aro.holes.push(redondeado(new Path(), ANCHO - 0.03, FONDO - 0.03, 0.32));
  const h = halo(borde);
  return {
    ...h,
    cuerpo: pintar(bloque(ANCHO, GROSOR, FONDO, 0, 0, 0, 0.34, 0.03), color),
    canto: pintar(extruir(aro, 0.045, 0, 8).translate(0, GROSOR - 0.035, 0), borde),
  };
}

const aux = new Object3D();
function poner(m: InstancedMesh, i: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) {
  aux.position.set(x, y, z);
  aux.scale.set(sx, sy, sz);
  aux.updateMatrix();
  m.setMatrixAt(i, aux.matrix);
}

/* ---------- Capa 1: ventana web ---------- */

export function capaWeb(): Capa {
  const grupo = new Group();
  const base = losa("#0A2A30", CIAN);
  const y = GROSOR;
  const filas = [-1.02, -0.6, -0.18, 0.24, 0.66];

  grupo.add(
    base.malla,
    unir(
      [
        base.cuerpo,
        pintar(bloque(1.05, 0.07, 3.55, -2.0, y, 0.28), "#0F4A52"),
        pintar(bloque(3.75, 0.1, 1.2, 0.58, y, -0.9), "#0B8C93"),
        pintar(bloque(2.35, 0.07, 2.08, -0.12, y, 1.02), "#0D3B42"),
        pintar(bloque(1.22, 0.07, 2.08, 1.84, y, 1.02), "#0F4A52"),
      ],
      materia,
    ),
    unir(
      [
        base.canto,
        pintar(bloque(5.05, 0.1, 0.42, 0, y, -1.93, 0.12), CIAN),
        ...[-2.32, -2.12, -1.92].map((x) => pintar(new CylinderGeometry(0.06, 0.06, 0.04, 16).translate(x, y + 0.11, -1.93), "#04262B")),
        pintar(bloque(2.4, 0.03, 0.2, 0.15, y + 0.1, -1.93, 0.1), "#0C6F78"),
        ...filas.map((z, i) => pintar(bloque(i === 1 ? 0.75 : 0.62, 0.03, 0.09, -2.06 + (i === 1 ? 0.065 : 0), y + 0.07, z, 0.04), i === 1 ? "#EAF6FF" : "#4FA7AE")),
        pintar(bloque(1.9, 0.03, 0.17, -0.2, y + 0.1, -1.17, 0.05), "#F2F9FF"),
        pintar(bloque(1.35, 0.03, 0.09, -0.475, y + 0.1, -0.9, 0.04), "#A6E7E3"),
      ],
      luz,
    ),
  );

  const boton = new Mesh(pintar(bloque(0.86, 0.12, 0.27, 0, 0, 0, 0.13), "#D9F96B"), luz);
  boton.position.set(-0.72, y + 0.1, -0.57);
  grupo.add(boton);

  // Barras de datos que crecen desde la pantalla.
  const barras = new InstancedMesh(bloque(0.2, 1, 0.2, 0, 0, 0, 0.05, 0.02), new MeshStandardMaterial({ metalness: 0.2, roughness: 0.35, emissive: "#0A6A6E", emissiveIntensity: 0.75 }), 7);
  for (let i = 0; i < 7; i++) barras.setColorAt(i, new Color(i === 4 ? "#D9F96B" : CIAN));
  grupo.add(barras);
  const series = [
    [0.35, 0.6, 0.45, 0.85, 1.15, 0.7, 0.95],
    [0.8, 0.45, 0.95, 0.55, 0.75, 1.2, 0.6],
    [0.5, 0.9, 0.7, 1.1, 0.95, 0.5, 1.25],
  ];

  // Filas con interruptores en la tarjeta de la derecha.
  const interruptores = new InstancedMesh(bloque(0.3, 0.05, 0.15, 0, 0, 0, 0.07), new MeshBasicMaterial({ toneMapped: false }), 4);
  const perillas = new InstancedMesh(new CylinderGeometry(0.055, 0.055, 0.06, 16), new MeshBasicMaterial({ color: "#FFFFFF", toneMapped: false }), 4);
  const textos = unir([0, 1, 2, 3].map((i) => pintar(bloque(0.44, 0.03, 0.08, 1.56, y + 0.07, 0.3 + i * 0.48, 0.035), "#7CCBCB")), luz);
  grupo.add(interruptores, perillas, textos);

  // Cursor.
  const f = new Shape();
  f.moveTo(0, 0);
  for (const [a, b] of [[0, -0.62], [0.14, -0.49], [0.24, -0.71], [0.34, -0.66], [0.24, -0.45], [0.44, -0.45]]) f.lineTo(a, b);
  const cursor = new Mesh(pintar(extruir(f, 0.06, 0.012, 1), "#FFFFFF"), luz);
  cursor.rotation.y = 0.35;
  grupo.add(cursor);

  const paradas: Punto[] = [
    { x: -0.65, z: -0.5 }, // el botón
    { x: 0.45, z: 0.95 }, // la gráfica
    { x: 2.12, z: 0.8 }, // un interruptor
  ];
  const encendido = [1, 0, 1, 0];
  const mando = [...encendido];
  const alturas = [...series[0]];
  let serie = 0;
  let puntero: Punto | null = null;
  let manual = 0; // segundos que quedan de control de la persona
  let parada = 0;
  let reloj = 0;
  let clic = 0;
  let hundido = 0;
  const lugar = { ...paradas[2] };
  const c1 = new Color("#1D5158");
  const c2 = new Color(CIAN);
  const mezcla = new Color();

  function pulsar(p: Punto) {
    clic = 1;
    const fila = Math.round((p.z - 0.3) / 0.48);
    if (p.x > 1.25 && fila >= 0 && fila < 4 && p.z > 0.02) {
      encendido[fila] = 1 - encendido[fila];
      return;
    }
    if (p.x > -1.3 && p.z > -1.5) {
      serie = (serie + 1) % series.length;
      if (p.z < -0.3) hundido = 1;
    }
  }

  return {
    grupo,
    apuntar(p) {
      puntero = p;
      if (p) manual = 1.6;
    },
    tocar(p) {
      manual = 1.6;
      lugar.x = p.x;
      lugar.z = p.z;
      pulsar(p);
    },
    animar(t, dt, foco) {
      base.material.uniforms.uFuerza.value = 0.3 + foco * 0.6;
      manual -= dt;
      let meta = puntero;
      if (!meta && manual <= 0) {
        // Nadie lo mueve: hace su propio recorrido.
        reloj += dt;
        meta = paradas[parada];
        if (reloj > 1.15 && reloj - dt <= 1.15) pulsar(meta);
        if (reloj > 2.3) {
          reloj = 0;
          parada = (parada + 1) % paradas.length;
        }
      }
      const k = 1 - Math.exp(-dt * (puntero ? 22 : 5));
      if (meta) {
        lugar.x += (meta.x - lugar.x) * k;
        lugar.z += (meta.z - lugar.z) * k;
      }
      clic *= Math.exp(-dt * 9);
      hundido *= Math.exp(-dt * 6);
      cursor.position.set(lugar.x, y + 0.5 + Math.sin(t * 2) * 0.03 - Math.min(1, clic * 1.4) * 0.26, lugar.z);
      boton.position.y = y + 0.1 - hundido * 0.08;

      for (let i = 0; i < 7; i++) {
        alturas[i] += (series[serie][i] - alturas[i]) * (1 - Math.exp(-dt * (9 - i * 0.7)));
        poner(barras, i, -1.02 + i * 0.3, y + 0.07, 1.62, 1, Math.max(0.05, alturas[i]), 1);
      }
      for (let i = 0; i < 4; i++) {
        mando[i] += (encendido[i] - mando[i]) * (1 - Math.exp(-dt * 14));
        const z = 0.3 + i * 0.48;
        poner(interruptores, i, 2.13, y + 0.07, z);
        interruptores.setColorAt(i, mezcla.copy(c1).lerp(c2, mando[i]));
        poner(perillas, i, 2.055 + mando[i] * 0.15, y + 0.14, z);
      }
      for (const m of [barras, interruptores, perillas]) m.instanceMatrix.needsUpdate = true;
      interruptores.instanceColor!.needsUpdate = true;
    },
  };
}

/* ---------- Capa 2: agente de IA ---------- */

export function capaAgentes(): Capa {
  const grupo = new Group();
  const base = losa("#1B0F45", VIOLETA);
  const y = GROSOR;

  // Cada herramienta con su pista: recta, diagonal a 45° y recta.
  const rutas: Vector2[][] = [];
  for (const lado of [-1, 1]) {
    for (const z of [-1.5, 0, 1.5]) {
      const zp = z * 0.33;
      rutas.push([new Vector2(0.86 * lado, zp), new Vector2(1.0 * lado, zp), new Vector2((1.0 + Math.abs(z - zp)) * lado, z), new Vector2(2.2 * lado, z)]);
    }
    for (const x of [-0.95, 0.95]) {
      const xp = x * 0.4;
      rutas.push([new Vector2(xp, 0.86 * lado), new Vector2(xp, 0.98 * lado), new Vector2(x, (0.98 + Math.abs(x - xp)) * lado), new Vector2(x, 1.82 * lado)]);
    }
  }
  const pistas: BufferGeometry[] = [];
  const muestras = rutas.map((r) => {
    const largos = r.slice(1).map((p, i) => p.distanceTo(r[i]));
    const total = largos.reduce((a, b) => a + b, 0);
    r.slice(1).forEach((p, i) => {
      if (largos[i] < 0.001) return;
      const g = new BoxGeometry(largos[i] + 0.045, 0.02, 0.055);
      g.rotateY(-Math.atan2(p.y - r[i].y, p.x - r[i].x));
      pistas.push(pintar(g.translate((p.x + r[i].x) / 2, y + 0.012, (p.y + r[i].y) / 2), "#6A45D8"));
    });
    return (u: number, salida: Vector2) => {
      let d = limitar(u) * total;
      for (let i = 0; i < largos.length; i++) {
        if (d <= largos[i] || i === largos.length - 1) return salida.lerpVectors(r[i], r[i + 1], largos[i] ? d / largos[i] : 1);
        d -= largos[i];
      }
      return salida;
    };
  });

  grupo.add(
    base.malla,
    unir([base.cuerpo, pintar(bloque(1.76, 0.2, 1.76, 0, y, 0, 0.2, 0.03), "#3A1F96"), pintar(bloque(1.3, 0.14, 1.3, 0, y + 0.2, 0, 0.18, 0.03), "#26106B")], materia),
    unir(
      [
        base.canto,
        ...pistas,
        // Patas del chip.
        ...[-0.66, -0.4, 0.4, 0.66].flatMap((p) => [-0.92, 0.92].flatMap((q) => [pintar(bloque(0.09, 0.05, 0.14, p, y, q, 0.02), "#A98BFF"), pintar(bloque(0.14, 0.05, 0.09, q, y, p, 0.02), "#A98BFF")])),
      ],
      luz,
    ),
  );

  const nucleo = new Mesh(
    new IcosahedronGeometry(0.54, 14),
    new ShaderMaterial({
      uniforms: { uT: { value: 0 }, uFoco: { value: 0 } },
      vertexShader: `
        uniform float uT; varying vec3 vN; varying vec3 vV; varying float vO;
        void main(){
          float o = sin(position.x * 7.0 + uT * 1.7) * sin(position.y * 6.1 - uT * 1.3) + 0.6 * sin(position.z * 8.3 + uT * 2.1);
          vec4 mv = modelViewMatrix * vec4(position + normal * o * 0.035, 1.0);
          vN = normalMatrix * normal; vV = -mv.xyz; vO = o;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec3 vN; varying vec3 vV; varying float vO; uniform float uFoco;
        void main(){
          vec3 n = normalize(vN); vec3 v = normalize(vV);
          float f = pow(1.0 - max(dot(n, v), 0.0), 2.4);
          float brillo = pow(max(dot(n, normalize(vec3(-0.4, 0.8, 0.5))), 0.0), 14.0);
          vec3 c = mix(vec3(0.1, 0.0, 0.32), vec3(0.62, 0.05, 0.75), smoothstep(-1.2, 1.2, vO));
          c = mix(c, vec3(1.0, 0.78, 0.98), f) + brillo * 0.6;
          gl_FragColor = vec4(c * (0.8 + 0.2 * uFoco), 1.0);
          #include <colorspace_fragment>
        }`,
    }),
  );
  grupo.add(nucleo);

  const nodos = new InstancedMesh(new CylinderGeometry(0.23, 0.25, 0.16, 28), new MeshStandardMaterial({ metalness: 0.4, roughness: 0.35 }), rutas.length);
  const tapas = new InstancedMesh(new CylinderGeometry(0.13, 0.13, 0.03, 24), new MeshBasicMaterial({ toneMapped: false }), rutas.length);
  const COLA = 4;
  const pulsos = new InstancedMesh(new SphereGeometry(0.075, 12, 8), new MeshBasicMaterial({ color: "#F3E6FF", toneMapped: false }), rutas.length * COLA);
  grupo.add(nodos, tapas, pulsos);
  const reposo = new Color("#3A2290");
  const vivo = new Color("#A06BFF");
  const tapaR = new Color("#8A63F0");
  const tapaV = new Color("#FFF0FB");
  const mezcla = new Color();
  const p = new Vector2();
  const ciclo = rutas.map((_, i) => ((i * 7) % rutas.length) / rutas.length);
  const prisa = rutas.map(() => 1);
  const cerca = rutas.map(() => 0);
  let elegido = -1;
  let latido = 0;
  const buscar = (q: Punto) => rutas.findIndex((r) => Math.hypot(r[3].x - q.x, r[3].y - q.z) < 0.5);
  function llamar(i: number) {
    if (ciclo[i] > 0.02 && ciclo[i] < 0.66) return; // ya está trabajando
    ciclo[i] = 0;
    prisa[i] = 2.1;
  }

  return {
    grupo,
    apuntar(q) {
      elegido = q ? buscar(q) : -1;
    },
    tocar(q) {
      const i = buscar(q);
      if (i >= 0) llamar(i);
      else if (Math.hypot(q.x, q.z) < 1.2) {
        // Tocar el núcleo usa todas las herramientas a la vez.
        latido = 1;
        rutas.forEach((_, k) => llamar(k));
      }
    },
    animar(t, dt, foco) {
      base.material.uniforms.uFuerza.value = 0.3 + foco * 0.6;
      latido *= Math.exp(-dt * 3);
      nucleo.scale.setScalar(1 + latido * 0.28);
      const mat = nucleo.material as ShaderMaterial;
      mat.uniforms.uT.value = t;
      mat.uniforms.uFoco.value = foco;
      nucleo.position.y = y + 1.08 + Math.sin(t * 1.3) * 0.07;
      nucleo.rotation.y = t * 0.35;
      for (let i = 0; i < rutas.length; i++) {
        // Ida a la herramienta, espera y vuelta con la respuesta.
        ciclo[i] += dt * 0.27 * prisa[i];
        if (ciclo[i] >= 1) {
          ciclo[i] %= 1;
          prisa[i] = 1;
        }
        const u = ciclo[i];
        cerca[i] += ((elegido === i ? 1 : 0) - cerca[i]) * (1 - Math.exp(-dt * 12));
        const ida = suave(u / 0.26);
        const vuelta = suave((u - 0.38) / 0.26);
        const uso = Math.max(cerca[i] * 0.75, suave((u - 0.22) / 0.05) * (1 - suave((u - 0.4) / 0.16)));
        const fin = rutas[i][3];
        poner(nodos, i, fin.x, y + 0.08 + uso * 0.17, fin.y);
        nodos.setColorAt(i, mezcla.copy(reposo).lerp(vivo, uso));
        poner(tapas, i, fin.x, y + 0.17 + uso * 0.17, fin.y);
        tapas.setColorAt(i, mezcla.copy(tapaR).lerp(tapaV, uso));
        for (let k = 0; k < COLA; k++) {
          const vuelve = u > 0.36;
          const avance = vuelve ? 1 - suave((u - k * 0.014 - 0.38) / 0.26) : suave((u - k * 0.014) / 0.26);
          muestras[i](avance, p);
          const visible = (ida > 0.01 && ida < 0.99) || (vuelta > 0.01 && vuelta < 0.99) ? 1 - k * 0.22 : 0.001;
          poner(pulsos, i * COLA + k, p.x, y + 0.07, p.y, visible, visible, visible);
        }
      }
      for (const m of [nodos, tapas, pulsos]) m.instanceMatrix.needsUpdate = true;
      nodos.instanceColor!.needsUpdate = tapas.instanceColor!.needsUpdate = true;
    },
  };
}

/* ---------- Capa 3: motor en Rust ---------- */

function engranaje(dientes: number, modulo: number, alto: number, huecos: number) {
  const r = (dientes * modulo) / 2;
  const paso = (Math.PI * 2) / dientes;
  const s = new Shape();
  const punto = (radio: number, a: number, i: number) => (i ? s.lineTo(Math.cos(a) * radio, Math.sin(a) * radio) : s.moveTo(Math.cos(a) * radio, Math.sin(a) * radio));
  for (let k = 0; k < dientes; k++) {
    const a = k * paso;
    punto(r - modulo * 1.15, a - paso * 0.32, k);
    punto(r + modulo * 0.9, a - paso * 0.13, 1);
    punto(r + modulo * 0.9, a + paso * 0.13, 1);
    punto(r - modulo * 1.15, a + paso * 0.32, 1);
  }
  s.closePath();
  const hueco = (x: number, y: number, radio: number) => s.holes.push(new Path().absarc(x, y, radio, 0, Math.PI * 2, true) as Path);
  hueco(0, 0, r * 0.16);
  for (let k = 0; k < huecos; k++) hueco(Math.cos((k / huecos) * Math.PI * 2) * r * 0.54, Math.sin((k / huecos) * Math.PI * 2) * r * 0.54, r * 0.19);
  return extruir(s, alto, 0.025, 10);
}

export function capaRust(): Capa {
  const grupo = new Group();
  const base = losa("#2A1C0B", AMBAR);
  const y = GROSOR;
  grupo.add(base.malla, unir([base.cuerpo, pintar(bloque(2.75, 0.06, 4.1, -1.12, y, 0, 0.16), "#1A1107")], materia), unir([base.canto], luz));

  // Dos engranajes que encajan de verdad: 18 y 10 dientes del mismo módulo.
  const N1 = 18;
  const N2 = 10;
  const MOD = 0.118;
  const cx = 1.42;
  const cz = -0.72;
  const separacion = (MOD * (N1 + N2)) / 2;
  const angulo = -1.32; // hacia el segundo eje, en el plano (x, -z)
  const g1 = new Mesh(engranaje(N1, MOD, 0.26, 6), metal);
  const g2 = new Mesh(engranaje(N2, MOD, 0.26, 0), metal);
  g1.position.set(cx, y + 0.1, cz);
  g2.position.set(cx + Math.cos(angulo) * separacion, y + 0.1, cz - Math.sin(angulo) * separacion);
  const ejes = unir(
    [g1, g2].flatMap((g) => [pintar(new CylinderGeometry(0.1, 0.1, 0.5, 20).translate(g.position.x, y + 0.22, g.position.z), "#FFE2B0")]),
    materia,
  );
  grupo.add(g1, g2, ejes);

  // Código que se escribe solo: sangría y largo de cada palabra.
  const lineas: [number, number[]][] = [
    [0, [0.34, 0.72, 0.5]],
    [0.26, [0.3, 0.52, 0.86]],
    [0.26, [0.62, 0.4]],
    [0.52, [0.8, 0.56]],
    [0.52, [0.42, 0.3, 0.62]],
    [0.26, [0.18]],
    [0.26, [0.5, 0.94]],
    [0.26, [0.36, 0.44, 0.4]],
    [0, [0.18]],
  ];
  const tonos = ["#FFB547", "#FFDFA8", "#C98430", "#FFC979"].map((c) => new Color(c));
  const palabras: { x: number; z: number; largo: number; inicio: number }[] = [];
  let escrito = 0;
  lineas.forEach(([sangria, largos], fila) => {
    let x = -2.32 + sangria;
    for (const largo of largos) {
      palabras.push({ x, z: -1.74 + fila * 0.435, largo, inicio: escrito });
      x += largo + 0.1;
      escrito += largo + 0.08;
    }
    escrito += 0.25;
  });
  const codigo = new InstancedMesh(bloque(1, 0.1, 0.17, 0.5, 0, 0, 0.04, 0.012), new MeshBasicMaterial({ toneMapped: false }), palabras.length);
  palabras.forEach((_, i) => codigo.setColorAt(i, tonos[(i * 5 + (i >> 1)) % 4]));
  const cursor = new Mesh(pintar(bloque(0.07, 0.2, 0.24, 0, 0, 0, 0.02), "#FFF3DC"), luz);
  grupo.add(codigo, cursor);
  const CICLO = 9;
  let giro = 0;
  let impulso = 0;
  let hora = 2.4;
  let sobre = 0;

  return {
    grupo,
    apuntar(p) {
      sobre = p && p.x > 0.25 ? 1 : 0;
    },
    tocar() {
      impulso = Math.min(14, impulso + 6);
    },
    animar(t, dt, foco) {
      base.material.uniforms.uFuerza.value = 0.3 + foco * 0.6 + Math.min(0.5, impulso * 0.05);
      // Un toque acelera el motor, y el código se escribe más rápido.
      impulso *= Math.exp(-dt * 0.9);
      giro += dt * (0.55 + sobre * 0.8 + impulso);
      hora += dt * (1 + impulso * 0.45);
      const a = giro;
      g1.rotation.y = a;
      g2.rotation.y = angulo + Math.PI + ((angulo - a) * N1) / N2 - Math.PI / N2;

      const u = (hora % CICLO) / CICLO;
      const avance = limitar(u / 0.72) * escrito;
      const salida = 1 - suave((u - 0.93) / 0.06);
      let actual = palabras[0];
      palabras.forEach((p, i) => {
        const v = limitar((avance - p.inicio) / p.largo);
        if (v > 0) actual = p;
        poner(codigo, i, p.x, y + 0.06, p.z, Math.max(0.001, p.largo * v), Math.max(0.001, v ? salida : 0), 1);
      });
      codigo.instanceMatrix.needsUpdate = true;
      const v = limitar((avance - actual.inicio) / actual.largo);
      cursor.position.set(actual.x + actual.largo * v + 0.08, y + 0.06, actual.z);
      cursor.visible = u < 0.72 || Math.floor(t * 2.2) % 2 === 0;
    },
  };
}
