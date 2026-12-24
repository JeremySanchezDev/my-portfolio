/* Decide con qué calidad empieza el 3D y la corrige mientras corre, según lo que aguante el equipo. */

export type Nivel = "alta" | "media" | "ligera" | "dibujo";

export interface Ajustes {
  nivel: Nivel;
  densidad: number; // tope de píxeles por punto de pantalla
  suavizado: boolean;
  polvo: number;
}

const AJUSTES: Record<Nivel, Omit<Ajustes, "nivel">> = {
  alta: { densidad: 2, suavizado: true, polvo: 240 },
  media: { densidad: 1.5, suavizado: true, polvo: 130 },
  ligera: { densidad: 1, suavizado: false, polvo: 60 },
  dibujo: { densidad: 1, suavizado: false, polvo: 0 },
};

function nombreGrafica(): string | null {
  const gl = document.createElement("canvas").getContext("webgl2");
  if (!gl) return null;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const nombre = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return nombre;
}

export function elegirCalidad(): Ajustes {
  // ?calidad=ligera (o alta, media, dibujo) fuerza un nivel para probarlo.
  const forzada = new URLSearchParams(location.search).get("calidad") as Nivel | null;
  if (forzada && forzada in AJUSTES) return { nivel: forzada, ...AJUSTES[forzada] };

  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const grafica = nombreGrafica();
  let nivel: Nivel;
  if (!grafica || /swiftshader|llvmpipe|softpipe|basic render|software/i.test(grafica) || nav.connection?.saveData) {
    nivel = "dibujo";
  } else {
    const nucleos = nav.hardwareConcurrency || 4;
    const memoria = nav.deviceMemory ?? 8;
    const potente = /nvidia|geforce|rtx|radeon rx|radeon pro|apple m\d|intel.*arc/i.test(grafica);
    const modesta = /intel.*hd graphics|mali-[t4]|mali-g[35]|adreno.*\b[3-5]\d\d\b|powervr/i.test(grafica);
    if (modesta || nucleos <= 2 || memoria <= 2) nivel = "ligera";
    else if (potente && nucleos >= 6) nivel = "alta";
    else nivel = "media";
  }
  return { nivel, ...AJUSTES[nivel] };
}

/* Vigila los fotogramas. Si el equipo no llega a unos 52 por segundo, baja la resolución del 3D;
 * si va sobrado un buen rato, prueba a subirla y se queda donde se mantenga fluido.
 * Si bajarla no sirve de nada (por ejemplo, con el ahorro de batería, que limita a 30), la devuelve. */
export class Regulador {
  /** Mientras el orbe se prepara la GPU va cargada: ese rato no dice nada del equipo. */
  static ocupado = false;
  private static ESCALAS = [1, 0.85, 0.7, 0.55, 0.42];
  private paso = 0;
  private suma = 0;
  private cuenta = 0;
  private bien = 0;
  private intentos = 0;
  private menor = Infinity; // el fotograma más rápido de la tanda
  private limitado = false; // el freno no es la resolución

  constructor(private alCambiar: (escala: number) => void) {}

  get escala() {
    return Regulador.ESCALAS[this.paso];
  }

  medir(ms: number) {
    if (Regulador.ocupado || ms > 250) return; // pestaña oculta o ventana arrastrada: no cuenta
    this.suma += ms;
    this.menor = Math.min(this.menor, ms);
    if (++this.cuenta < 40) return;
    const media = this.suma / this.cuenta;
    // Un ritmo lento pero clavado (todos los fotogramas a 33 ms) es un tope del sistema, no falta de fuerza.
    const tope = media > 30 && this.menor > media * 0.85;
    this.suma = this.cuenta = 0;
    this.menor = Infinity;
    if (this.limitado) return;
    const ultima = Regulador.ESCALAS.length - 1;
    if (media > 19.2 && this.paso === ultima && tope) {
      this.limitado = true;
      this.paso = 0;
      this.alCambiar(this.escala);
    } else if (media > 19.2 && this.paso < ultima) {
      // Muy lento: baja dos escalones de una vez.
      this.paso = Math.min(ultima, this.paso + (media > 30 ? 2 : 1));
      this.bien = 0;
      this.alCambiar(this.escala);
    } else if (media < 17.5 && this.paso > 0 && this.intentos < 2 && ++this.bien > 14) {
      this.paso--;
      this.intentos++;
      this.bien = 0;
      this.alCambiar(this.escala);
    }
  }
}
