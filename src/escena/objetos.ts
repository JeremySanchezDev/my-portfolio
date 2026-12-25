/* Los objetos 3D de la web. Cada uno representa un proyecto o una parte del trabajo de Jeremy. */
import {
  AdditiveBlending,
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  LatheGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  ShaderMaterial,
  TorusGeometry,
  Vector2,
} from "three";
import { AMBAR, CIAN, bloque, capaAgentes, capaWeb, engranaje, limitar, luz, materia, pintar, poner, suave, unir, type Punto } from "./piezas";
import { teclado } from "./teclado";

export interface Objeto {
  grupo: Group;
  /** Medio ancho y medio alto que deben caber en su hueco. */
  medio: [number, number];
  /** Inclinación de partida hacia quien mira. */
  inclina: number;
  /** Superficie con la que se interactúa, si la tiene. */
  plano?: Object3D;
  /** Ancho, fondo y altura de esa superficie, si no es una losa. */
  limites?: [number, number, number];
  /** Cuánto gira con el ratón y el desplazamiento (1 si no se dice). */
  gira?: number;
  /** Se adapta a la forma de su hueco, en píxeles. */
  ajustar?(w: number, h: number): void;
  /** Se cumple cuando ya tiene todo lo que carga aparte, como sus letras. */
  preparado?: Promise<void>;
  animar(t: number, dt: number, foco: number): void;
  /** Enseña también lo que suele estar escondido, para que la gráfica lo prepare. */
  calentar?(si: boolean): void;
  apuntar?(p: Punto | null): void;
  tocar(p: Punto | null): void;
}

/** Resplandor redondo detrás de un objeto. */
function aura(color: string, tam: number, z = -1.4) {
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uColor: { value: new Color(color) }, uFuerza: { value: 0.5 } },
    vertexShader: "varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `
      varying vec2 vP; uniform vec3 uColor; uniform float uFuerza;
      void main(){
        float d = length(vP);
        gl_FragColor = vec4(uColor, pow(max(1.0 - d, 0.0), 2.2) * uFuerza);
        #include <colorspace_fragment>
      }`,
  });
  const malla = new Mesh(new PlaneGeometry(tam * 2, tam * 2), material);
  malla.position.z = z;
  malla.renderOrder = -1;
  return { malla, fuerza: material.uniforms.uFuerza };
}

/* ---------- Portátil con la intranet ---------- */

export function portatil(): Objeto {
  const grupo = new Group();
  const cuerpo = new Group();
  cuerpo.position.y = -1.55;
  grupo.add(cuerpo);

  const pantalla = capaWeb();
  const abre = 1.3;
  pantalla.grupo.scale.z = 0.74;
  pantalla.grupo.rotation.x = abre;
  pantalla.grupo.position.set(0, 0.16 + 1.7 * Math.sin(abre), -1.55 - 1.7 * Math.cos(abre));

  const teclas = [];
  for (let f = 0; f < 4; f++) for (let c = 0; c < 12; c++) teclas.push(pintar(new BoxGeometry(0.31, 0.07, 0.29).translate(-2.09 + c * 0.38, 0.15, -1.02 + f * 0.37), (f * 5 + c * 3) % 17 === 0 ? CIAN : "#2C7F88"));
  cuerpo.add(
    pantalla.grupo,
    unir([pintar(bloque(5.4, 0.26, 3.5, 0, -0.13, 0.22, 0.3, 0.05), "#0E3A42"), pintar(bloque(4.85, 0.02, 1.62, 0, 0.12, -0.46, 0.08, 0.004), "#072A30"), pintar(bloque(1.7, 0.03, 0.9, 0, 0.12, 1.15, 0.1, 0.008), "#17565F")], materia),
    unir([...teclas, pintar(new CylinderGeometry(0.09, 0.09, 4.6, 14).rotateZ(Math.PI / 2).translate(0, 0.12, -1.55), "#1B6F78")], materia),
    unir([pintar(bloque(5.1, 0.03, 0.05, 0, -0.02, 1.965, 0.02, 0.005), CIAN)], luz),
  );

  return {
    grupo,
    medio: [3.2, 2.45],
    inclina: 0.2,
    plano: pantalla.grupo,
    animar: pantalla.animar,
    apuntar: pantalla.apuntar,
    tocar: (p) => pantalla.tocar(p ?? { x: -0.65, z: -0.5 }),
  };
}

/* ---------- Chip de los agentes de IA ---------- */

export function chip(): Objeto {
  const c = capaAgentes();
  const grupo = new Group();
  grupo.add(c.grupo);
  c.grupo.position.y = -0.35;
  return { grupo, medio: [3.35, 2.6], inclina: 0.92, plano: c.grupo, animar: c.animar, apuntar: c.apuntar, tocar: (p) => c.tocar(p ?? { x: 0, z: 0 }) };
}

/* ---------- Backend: un servidor que consulta la base de datos ---------- */

export function datos(): Objeto {
  const VERDE = "#6DF29A";
  const grupo = new Group();
  const brillo = aura("#1FA866", 4.3, -1.8);
  grupo.add(brillo.malla);

  // Servidor, detrás a la izquierda.
  const torre = new Group();
  torre.position.set(-1.35, 0, -0.35);
  torre.rotation.y = 0.3;
  const bandejas = [];
  const pilotos = new InstancedMesh(new BoxGeometry(0.11, 0.11, 0.05), new MeshBasicMaterial({ toneMapped: false }), 24);
  const guia = new Object3D();
  for (let i = 0; i < 6; i++) {
    const y = -1.75 + i * 0.7;
    bandejas.push(pintar(bloque(1.9, 0.54, 1.5, 0, y - 0.27, 0, 0.09, 0.04), "#1C4A3C"));
    bandejas.push(pintar(new BoxGeometry(0.8, 0.07, 0.04).translate(-0.4, y + 0.08, 0.76), "#0A211A"), pintar(new BoxGeometry(0.8, 0.07, 0.04).translate(-0.4, y - 0.08, 0.76), "#0A211A"));
    for (let c = 0; c < 4; c++) {
      guia.position.set(0.2 + c * 0.19, y, 0.77);
      guia.updateMatrix();
      pilotos.setMatrixAt(i * 4 + c, guia.matrix);
      pilotos.setColorAt(i * 4 + c, new Color(VERDE));
    }
  }
  torre.add(unir([pintar(bloque(2.15, 4.35, 1.3, 0, -2.17, -0.1, 0.14, 0.05), "#0B2A21"), ...bandejas], materia), pilotos);
  grupo.add(torre);

  // Base de datos, delante a la derecha: tres discos.
  const base = new Group();
  base.position.set(1.15, -0.45, 0.55);
  const metal = new MeshStandardMaterial({ color: "#58D68A", metalness: 0.75, roughness: 0.26 });
  const discos = [0, 1, 2].map((i) => {
    const d = new Group();
    const perfil = [
      [0, -0.4],
      [1.2, -0.4],
      [1.3, -0.33],
      [1.3, 0.33],
      [1.2, 0.4],
      [0, 0.4],
    ].map(([x, y]) => new Vector2(x, y));
    d.add(new Mesh(new LatheGeometry(perfil, 64), metal), unir([pintar(new TorusGeometry(1.305, 0.035, 8, 80).rotateX(Math.PI / 2), "#D8FFE6"), pintar(new TorusGeometry(0.92, 0.025, 8, 64).rotateX(Math.PI / 2).translate(0, 0.41, 0), VERDE)], luz));
    d.position.y = (i - 1) * 1.0;
    base.add(d);
    return d;
  });
  grupo.add(base);

  // Peticiones que van del servidor a la base de datos y vuelven.
  const N = 14;
  const viajes = new InstancedMesh(bloque(0.17, 0.17, 0.17, 0, -0.085, 0, 0.04, 0.02), new MeshBasicMaterial({ toneMapped: false }), N);
  viajes.frustumCulled = false;
  for (let i = 0; i < N; i++) viajes.setColorAt(i, new Color(i % 2 ? "#FFD66B" : VERDE));
  grupo.add(viajes);

  const tono = new Color();
  let consulta = 0;
  let recorrido = 0;
  let sobre = 0;
  return {
    grupo,
    medio: [2.75, 2.65],
    inclina: 0.24,
    apuntar: (p) => (sobre = p ? 1 : 0),
    tocar: () => (consulta = 1),
    animar(t, dt, foco) {
      consulta = Math.max(0, consulta - dt * 0.6);
      recorrido += dt * (0.22 + sobre * 0.2 + suave(consulta) * 1.1);
      discos.forEach((d, i) => {
        // Al consultar, los discos se separan uno detrás de otro.
        const abre = Math.sin(limitar((1 - consulta) * 2.2 - i * 0.3) * Math.PI) * (consulta > 0 ? 1 : 0);
        d.position.y = (i - 1) * 1.0 + (i - 0.6) * abre * 0.34 + Math.sin(t * 1.3 + i) * 0.025;
        d.rotation.y = t * 0.3 * (i % 2 ? -1 : 1) + abre * 1.6;
      });
      for (let i = 0; i < 24; i++) {
        const v = Math.sin(t * (2 + ((i * 7) % 5)) + i * 2.3) > (consulta > 0 ? -0.4 : 0.35);
        pilotos.setColorAt(i, tono.set(v ? (i % 4 === 3 ? "#FFD66B" : VERDE) : "#1B5B40"));
      }
      pilotos.instanceColor!.needsUpdate = true;
      for (let i = 0; i < N; i++) {
        const ida = i % 2 === 0;
        const u = (recorrido + i / N) % 1;
        const k = ida ? u : 1 - u;
        guia.position.set(-1.0 + k * 2.15, (ida ? 1.55 : 1.15) + Math.sin(u * Math.PI) * (ida ? 0.75 : 0.4), 0.45 + Math.sin(u * Math.PI) * 0.5);
        guia.rotation.set(t + i, t * 1.3, 0);
        guia.scale.setScalar(Math.max(0.001, Math.min(1, Math.sin(u * Math.PI) * 3)));
        guia.updateMatrix();
        viajes.setMatrixAt(i, guia.matrix);
      }
      viajes.instanceMatrix.needsUpdate = true;
      brillo.fuerza.value = 0.34 + foco * 0.15 + consulta * 0.4;
    },
  };
}

/* ---------- Motor en Rust: tres engranajes que encajan ---------- */

export function motor(): Objeto {
  const grupo = new Group();
  const cara = new Group();
  cara.rotation.x = Math.PI / 2;
  cara.position.set(-0.65, 0.19, 0);
  grupo.add(cara);
  const brillo = aura("#FF8A1F", 4.2, -1);
  grupo.add(brillo.malla);

  const MOD = 0.17;
  const N = [18, 10, 12];
  const hierro = new MeshStandardMaterial({ color: "#D98A2B", metalness: 0.95, roughness: 0.28 });
  const cobre = new MeshStandardMaterial({ color: "#B4501C", metalness: 0.95, roughness: 0.34 });
  const angulos = [0, 0.72, -0.78];
  const ruedas = N.map((n, i) => {
    const m = new Mesh(engranaje(n, MOD, i ? 0.46 : 0.56, i === 1 ? 0 : 6), i === 1 ? cobre : hierro);
    const d = i ? (MOD * (N[0] + n)) / 2 : 0;
    m.position.set(Math.cos(angulos[i]) * d, i ? 0.05 : 0, -Math.sin(angulos[i]) * d);
    cara.add(m);
    return m;
  });
  // Ejes, y aros de luz que hacen de tapa.
  const ejes = unir(
    ruedas.map((r, i) => pintar(new CylinderGeometry(i ? 0.15 : 0.25, i ? 0.15 : 0.25, 0.95, 28).translate(r.position.x, 0.28, r.position.z), "#FFE2B0")),
    materia,
  );
  const tapa = unir(
    [
      pintar(new TorusGeometry(0.44, 0.045, 10, 48).rotateX(Math.PI / 2).translate(0, 0.57, 0), AMBAR),
      pintar(new TorusGeometry(1.17, 0.03, 8, 72).rotateX(Math.PI / 2).translate(0, 0.565, 0), AMBAR),
      ...[1, 2].map((i) => pintar(new TorusGeometry(0.28, 0.035, 10, 40).rotateX(Math.PI / 2).translate(ruedas[i].position.x, 0.52, ruedas[i].position.z), "#FFD08A")),
    ],
    luz,
  );
  cara.add(ejes, tapa);
  // Cuánto se separa cada pieza a lo largo de su eje al abrir el motor.
  const piezas = [
    { malla: tapa, z: 0, abre: 2.3 },
    { malla: ruedas[1], z: ruedas[1].position.y, abre: 1.25 },
    { malla: ruedas[0], z: 0, abre: 0.1 },
    { malla: ruedas[2], z: ruedas[2].position.y, abre: -1.1 },
    { malla: ejes, z: 0, abre: -2.2 },
  ];

  // Chispas que saltan al acelerar.
  const CHISPAS = 26;
  const chispas = new InstancedMesh(new BoxGeometry(0.06, 0.06, 0.2), new MeshBasicMaterial({ color: "#FFD79A", toneMapped: false }), CHISPAS);
  chispas.frustumCulled = false;
  const vuelo = Array.from({ length: CHISPAS }, () => ({ vida: 0, x: 0, y: 0, vx: 0, vy: 0 }));
  grupo.add(chispas);

  function chispear() {
    vuelo.forEach((c) => {
      const a = Math.random() * Math.PI * 2;
      const v = 2 + Math.random() * 4;
      Object.assign(c, { vida: 0.5 + Math.random() * 0.6, x: 0.75 + Math.random() * 0.2, y: (Math.random() - 0.5) * 1.6, vx: Math.cos(a) * v, vy: Math.sin(a) * v + 1.5 });
    });
  }

  let giro = 0;
  let impulso = 0;
  let sobre = 0;
  // Despiece: 0 a 0,9 s se abre, espera, y de 2,3 a 3 s se cierra de golpe.
  const CIERRE = 3;
  let despiece = CIERRE;
  return {
    grupo,
    medio: [2.55, 3],
    inclina: 0.16,
    apuntar: (p) => (sobre = p ? 1 : 0),
    tocar() {
      if (despiece >= CIERRE) despiece = 0;
      else impulso = Math.min(16, impulso + 5);
    },
    animar(_t, dt, foco) {
      if (despiece < CIERRE) {
        despiece += dt;
        if (despiece >= CIERRE) {
          impulso = Math.min(16, impulso + 8);
          chispear();
        }
      }
      const abierto = despiece >= CIERRE ? 0 : suave(despiece / 0.9) * (1 - limitar((despiece - 2.3) / 0.7) ** 3);
      for (const p of piezas) p.malla.position.y = p.z + p.abre * abierto;
      // De lado se ven bien las piezas separadas.
      cara.rotation.z = -abierto * 0.85;
      cara.scale.setScalar(1 - abierto * 0.16);
      impulso *= Math.exp(-dt * 0.9);
      giro += dt * (0.5 + sobre * 0.6 + impulso) * (1 - abierto * 0.75);
      ruedas[0].rotation.y = giro;
      for (const i of [1, 2]) ruedas[i].rotation.y = angulos[i] + Math.PI + ((angulos[i] - giro) * N[0]) / N[i] - Math.PI / N[i];
      brillo.fuerza.value = 0.35 + foco * 0.2 + Math.min(0.5, impulso * 0.05);
      vuelo.forEach((c, i) => {
        c.vida -= dt;
        c.vy -= dt * 7;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        const k = Math.max(0.001, limitar(c.vida * 2));
        poner(chispas, i, c.x, c.y, 0.7, k, k, k);
      });
      chispas.instanceMatrix.needsUpdate = true;
    },
  };
}

/* ---------- Lo próximo: un cubo que se arma pieza a pieza sobre su plano ---------- */

export function obra(): Objeto {
  const grupo = new Group();
  const brillo = aura("#C22F86", 4);
  const cubo = new Group();
  cubo.rotation.set(0.42, 0.7, 0);
  grupo.add(brillo.malla, cubo);

  // El plano: las aristas de la cuadrícula de 3 × 3 × 3.
  const LADO = 0.98;
  const lineas: number[] = [];
  for (let a = 0; a < 4; a++)
    for (let b = 0; b < 4; b++) {
      const u = (a - 1.5) * LADO;
      const v = (b - 1.5) * LADO;
      const m = 1.5 * LADO;
      if (a % 3 && b % 3) continue; // solo las líneas de fuera
      lineas.push(-m, u, v, m, u, v, u, -m, v, u, m, v, u, v, -m, u, v, m);
    }
  const plano = new LineSegments(new BufferGeometry(), new LineBasicMaterial({ color: "#FFC3A0", transparent: true, opacity: 0.42, depthWrite: false }));
  plano.geometry.setAttribute("position", new Float32BufferAttribute(lineas, 3));
  cubo.add(plano);

  const N = 27;
  const piezas = new InstancedMesh(bloque(0.88, 0.88, 0.88, 0, -0.44, 0, 0.1, 0.05), new MeshStandardMaterial({ metalness: 0.35, roughness: 0.32 }), N);
  piezas.frustumCulled = false;
  const tonos = ["#FF7A3C", "#D42C8F", "#8F3FD6", "#FFB547", "#FF4F7A"];
  // Se coloca de abajo arriba; el orden dentro de cada piso está mezclado.
  const orden = Array.from({ length: N }, (_, i) => i).sort((a, b) => Math.floor(a / 9) - Math.floor(b / 9) || ((a * 7) % 9) - ((b * 7) % 9));
  const sitios = orden.map((n, i) => {
    piezas.setColorAt(i, new Color(tonos[(n * 7 + Math.floor(n / 9)) % tonos.length]));
    const x = (n % 3) - 1;
    const z = (Math.floor(n / 3) % 3) - 1;
    return { x: x * LADO, y: (Math.floor(n / 9) - 1) * LADO, z: z * LADO, a: i * 2.4 };
  });
  cubo.add(piezas);

  const guia = new Object3D();
  const PASO = 0.34;
  const FIN = N * PASO + 1.1;
  let reloj = FIN * 0.62;
  let espera = 0;
  let rompe = 0;
  let sobre = 0;
  return {
    grupo,
    medio: [2.75, 2.65],
    inclina: 0,
    apuntar: (p) => (sobre = p ? 1 : 0),
    tocar: () => (rompe = 1),
    animar(t, dt, foco) {
      if (rompe > 0) {
        // Salta en piezas y vuelve a empezar.
        rompe -= dt * 0.9;
        if (rompe <= 0) reloj = 0;
      } else if (reloj < FIN) reloj += dt * (1 + sobre * 1.5);
      else if ((espera += dt) > 3.5) {
        espera = 0;
        rompe = 1;
      }
      const e = rompe > 0 ? suave(1 - rompe) : 0;
      sitios.forEach((s, i) => {
        const u = suave((reloj - i * PASO) / 1.1);
        const lejos = 1 - u;
        const abre = 1 + e * 1.3 + lejos * 1.1;
        guia.position.set(s.x * abre + Math.cos(s.a) * lejos * 1.4, s.y * abre + lejos * 1.6 - e * e * 0.6, s.z * abre + Math.sin(s.a) * lejos * 1.4);
        guia.rotation.set(lejos * 3 + e * s.a * 0.2, lejos * 4 + e * s.a * 0.15, 0);
        guia.scale.setScalar(Math.max(0.001, Math.min(1, u * 1.6) * (1 - e)));
        guia.updateMatrix();
        piezas.setMatrixAt(i, guia.matrix);
      });
      piezas.instanceMatrix.needsUpdate = true;
      (plano.material as LineBasicMaterial).opacity = 0.32 + 0.14 * Math.sin(t * 2);
      brillo.fuerza.value = 0.36 + foco * 0.15 + (rompe > 0 ? rompe * 0.35 : 0);
    },
  };
}

export const FABRICA = { portatil, datos, chip, motor, obra, teclado } as const;
export type NombreObjeto = keyof typeof FABRICA;
