/* Lo que sale de cada tecla grande del teclado: engranajes (Rust), un átomo (React), una base de datos (Supabase) y una red (IA). */
import { CylinderGeometry, Group, Mesh, Quaternion, SphereGeometry, TorusGeometry, Vector3 } from "three";
import { engranaje, luz, materia, pintar, unir } from "./piezas";

export interface Mecanismo {
  grupo: Group;
  animar(t: number): void;
}
const VUELTA = Math.PI * 2;

function engranajes(): Mecanismo {
  const grupo = new Group();
  const MOD = 0.115;
  const N = [12, 7];
  const lado = 0.62; // dirección de la rueda pequeña
  const lejos = ((N[0] + N[1]) * MOD) / 2;
  const [grande, chica] = N.map((n, i) => {
    const g = pintar(engranaje(n, MOD, i ? 0.3 : 0.24, i ? 0 : 5).rotateX(Math.PI / 2), i ? "#C4572A" : "#F09A35");
    const m = new Mesh(g, materia);
    m.position.set(i ? Math.cos(lado) * lejos : 0, i ? Math.sin(lado) * lejos : 0, i ? -0.03 : 0);
    grupo.add(m);
    return m;
  });
  const aros = [pintar(new TorusGeometry(0.2, 0.035, 8, 32).translate(0, 0, 0.24), "#FFD9A0"), pintar(new TorusGeometry(0.13, 0.03, 8, 28).translate(chica.position.x, chica.position.y, 0.28), "#FFD9A0")];
  grupo.add(unir(aros, luz));
  return {
    grupo,
    animar(t) {
      const a = t * 0.9;
      grande.rotation.z = a;
      // Los dientes de una rueda caen siempre en los huecos de la otra.
      chica.rotation.z = lado + Math.PI - (VUELTA / N[1]) * (0.5 - ((lado - a) * N[0]) / VUELTA);
    },
  };
}

function atomo(): Mecanismo {
  const grupo = new Group();
  const R = 0.88;
  const TUMBA = 1.08;
  const aros = [0, 1, 2].map((k) => pintar(new TorusGeometry(R, 0.05, 10, 72).rotateX(TUMBA).rotateZ((k * Math.PI) / 3), "#4FE0E6"));
  grupo.add(new Mesh(pintar(new SphereGeometry(0.2, 24, 16), "#C9FBFD"), luz));
  const bola = pintar(new SphereGeometry(0.1, 14, 10), "#FFFFFF");
  const electrones = aros.map(() => new Mesh(bola, luz));
  grupo.add(unir(aros, materia), ...electrones);
  const eje = new Vector3(0, 0, 1);
  return {
    grupo,
    animar(t) {
      electrones.forEach((e, k) => {
        const a = t * (2.1 + k * 0.35) + k * 2.1;
        e.position.set(Math.cos(a) * R, Math.sin(a) * R * Math.cos(TUMBA), Math.sin(a) * R * Math.sin(TUMBA)).applyAxisAngle(eje, (k * Math.PI) / 3);
      });
      grupo.rotation.y += Math.sin(t * 0.8) * 0.16;
    },
  };
}

function base(): Mecanismo {
  const grupo = new Group();
  const cuerpo = new Group();
  cuerpo.rotation.x = 0.42;
  grupo.add(cuerpo);
  const disco = pintar(new CylinderGeometry(0.66, 0.66, 0.34, 48), "#2FA866");
  const borde = pintar(new TorusGeometry(0.665, 0.026, 8, 64).rotateX(Math.PI / 2).translate(0, 0.17, 0), "#A6FFC6");
  const pisos = [0, 1, 2].map((i) => {
    const p = new Group();
    const led = pintar(new SphereGeometry(0.05, 12, 8).translate(-0.3, 0, 0.6), i === 1 ? "#FFE08A" : "#E9FFF1");
    p.add(new Mesh(disco, materia), unir([borde.clone(), led], luz));
    cuerpo.add(p);
    return p;
  });
  return {
    grupo,
    animar(t) {
      pisos.forEach((p, i) => {
        p.position.y = (i - 1) * (0.46 + 0.09 * Math.sin(t * 1.7));
        p.rotation.y = Math.sin(t * 1.1 + i * 0.9) * 0.5;
      });
    },
  };
}

function red(): Mecanismo {
  const grupo = new Group();
  const capas = [3, 4, 2].map((n, x) => Array.from({ length: n }, (_, i) => new Vector3((x - 1) * 0.78, (i - (n - 1) / 2) * 0.5, x === 1 ? 0.16 * (i % 2 ? 1 : -1) : 0)));
  const arriba = new Vector3(0, 1, 0);
  const hilos = capas.slice(0, -1).flatMap((c, x) =>
    c.flatMap((a) =>
      capas[x + 1].map((b) => {
        const d = b.clone().sub(a);
        const g = new CylinderGeometry(0.02, 0.02, d.length(), 5, 1, true).applyQuaternion(new Quaternion().setFromUnitVectors(arriba, d.clone().normalize()));
        return pintar(g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), "#8468D8");
      }),
    ),
  );
  grupo.add(unir(hilos, luz));
  const bola = pintar(new SphereGeometry(0.14, 18, 12), "#DCCBFF");
  const nodos = capas.flatMap((c, x) =>
    c.map((p, i) => {
      const m = new Mesh(bola, luz);
      m.position.copy(p);
      grupo.add(m);
      return { m, x, i };
    }),
  );
  return {
    grupo,
    animar(t) {
      // La señal entra por la izquierda y sale por la derecha.
      for (const { m, x, i } of nodos) m.scale.setScalar(0.8 + 0.65 * Math.max(0, Math.sin(t * 3.2 - x * 1.5 - i * 0.55)) ** 4);
      grupo.rotation.y += Math.sin(t * 0.9) * 0.4;
    },
  };
}

export const MECANISMOS: Record<string, () => Mecanismo> = { rust: engranajes, react: atomo, supabase: base, ia: red };
