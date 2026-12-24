/* Letras elásticas: se estiran hacia el puntero y vuelven a su sitio con un muelle. */
interface Letra {
  el: HTMLElement;
  x: number; // centro, en coordenadas de la página
  y: number;
  alto: number; // lo que se estira, y su velocidad
  va: number;
  giro: number;
  vg: number;
  meta: number;
  metaGiro: number;
}

export function letrasElasticas(titulo: HTMLElement) {
  const letras: Letra[] = [...titulo.querySelectorAll<HTMLElement>("i")].map((el) => ({ el, x: 0, y: 0, alto: 0, va: 0, giro: 0, vg: 0, meta: 0, metaGiro: 0 }));
  let cuerpo = 1; // tamaño de la letra en píxeles
  let id = 0;
  let ultimo = 0;
  let px = 0;

  function medir() {
    cuerpo = parseFloat(getComputedStyle(titulo).fontSize);
    for (const l of letras) {
      // offsetLeft no cambia aunque la letra esté a medio estirar.
      const r = titulo.getBoundingClientRect();
      l.x = r.left + l.el.offsetLeft + l.el.offsetWidth / 2;
      l.y = r.top + scrollY + l.el.offsetTop + l.el.offsetHeight / 2;
    }
  }
  function mover(x: number, y: number, vx: number) {
    for (const l of letras) {
      const f = Math.max(0, 1 - Math.hypot(x - l.x, (y + scrollY - l.y) * 0.8) / (cuerpo * 1.25)) ** 2;
      l.meta = f * 0.26;
      l.metaGiro = f * Math.max(-7, Math.min(7, vx * 0.35));
    }
    if (!id) {
      ultimo = 0;
      id = requestAnimationFrame(cuadro);
    }
  }
  function cuadro(ahora: number) {
    const dt = Math.min(0.033, ultimo ? (ahora - ultimo) / 1000 : 0.016);
    ultimo = ahora;
    let vivo = false;
    for (const l of letras) {
      l.va += ((l.meta - l.alto) * 260 - l.va * 13) * dt;
      l.vg += ((l.metaGiro - l.giro) * 220 - l.vg * 12) * dt;
      l.alto += l.va * dt;
      l.giro += l.vg * dt;
      l.metaGiro *= 0.9;
      if (Math.abs(l.meta - l.alto) + Math.abs(l.va) * 0.05 + Math.abs(l.giro) * 0.05 + Math.abs(l.vg) * 0.005 > 0.002) vivo = true;
      l.el.style.scale = `1 ${(1 + l.alto).toFixed(3)}`;
      l.el.style.rotate = `${l.giro.toFixed(2)}deg`;
    }
    id = vivo ? requestAnimationFrame(cuadro) : 0;
    if (id) return;
    for (const l of letras) if (l.meta === 0) l.el.style.scale = l.el.style.rotate = "";
  }

  medir();
  new ResizeObserver(medir).observe(titulo);
  document.fonts.ready.then(medir);
  const quieto = () => document.documentElement.hasAttribute("data-pausa") || scrollY > innerHeight;
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch" || quieto()) return;
      mover(e.clientX, e.clientY, e.clientX - px);
      px = e.clientX;
    },
    { passive: true },
  );
  document.addEventListener("pointerleave", () => mover(-9999, -9999, 0));
  // Con el dedo: un toque sobre el nombre manda una onda.
  addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType !== "touch" || quieto()) return;
      const r = titulo.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      for (const l of letras) {
        const d = Math.hypot(e.clientX - l.x, e.clientY + scrollY - l.y);
        setTimeout(() => (l.va += 5 * Math.exp(-d / (cuerpo * 3))), d * 0.7);
      }
      mover(-9999, -9999, 0);
      setTimeout(() => mover(-9999, -9999, 0), 400);
    },
    { passive: true },
  );
}
