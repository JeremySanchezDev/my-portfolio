/* Un barrido de color descubre el párrafo línea a línea. Al terminar, el párrafo vuelve a ser texto normal. */
export function barrerLineas(parrafo: HTMLElement) {
  const raiz = document.documentElement;
  if (raiz.hasAttribute("data-pausa")) return;
  // Si ya está a la vista al cargar, no se esconde.
  if (parrafo.getBoundingClientRect().top < innerHeight) return;
  const texto = parrafo.textContent!.trim();
  parrafo.style.opacity = "0";

  new IntersectionObserver(
    ([e], io) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      parrafo.style.opacity = "";
      if (raiz.hasAttribute("data-pausa")) return;
      // Cada palabra en su etiqueta, para saber en qué línea ha caído.
      const palabras = texto.split(/\s+/).map((p) => Object.assign(document.createElement("span"), { textContent: p }));
      parrafo.replaceChildren(...palabras.flatMap((p) => [p, " "]));
      const lineas: string[][] = [];
      let alto = NaN;
      for (const p of palabras) {
        if (p.offsetTop !== alto) lineas.push([]);
        alto = p.offsetTop;
        lineas.at(-1)!.push(p.textContent!);
      }
      parrafo.replaceChildren(
        ...lineas.flatMap((l, i) => {
          const linea = document.createElement("span");
          linea.className = "linea";
          linea.style.setProperty("--n", String(i));
          linea.append(Object.assign(document.createElement("span"), { textContent: l.join(" ") }));
          return [linea, " "];
        }),
      );
      const acabar = () => (parrafo.textContent = texto);
      const reloj = setTimeout(acabar, 1100 + lineas.length * 120);
      addEventListener("resize", () => (clearTimeout(reloj), acabar()), { once: true });
    },
    { rootMargin: "0px 0px -22% 0px" },
  ).observe(parrafo);
}
