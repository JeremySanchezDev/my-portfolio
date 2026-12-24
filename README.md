# Portafolio de Jeremy Sánchez

Mi web personal, en español e inglés: https://jeremysanchezdev.github.io/my-portfolio/

![Portada del portafolio](public/vista-previa.jpg)

## Qué tiene

- Una escena 3D con las tres capas de mi trabajo: web, agentes de IA y escritorio en Rust. Se gira arrastrando y cada capa responde al ratón y al tacto.
- Un fondo de color animado que cambia de paleta en cada sección.
- El orbe real de [N.O.V.I.X](https://github.com/JeremySanchezDev/novix-web), en vivo.
- Un botón para pausar la animación.

## Cómo se adapta a cada equipo

Al cargar, elige entre cuatro niveles según la tarjeta gráfica, los núcleos y la memoria: alta, media, ligera y dibujo. Después mide los fotogramas reales y baja o sube la resolución para mantener la fluidez. Sin aceleración gráfica, muestra un dibujo SVG animado en lugar del 3D.

Para probar un nivel concreto, añade `?calidad=alta`, `media`, `ligera` o `dibujo` a la dirección.

## Tecnologías

Astro, TypeScript, three.js, WebGL (GLSL) y CSS.

## Estructura

```text
src/
  componentes/   Cada sección de la página
  escena/        3D, fondo animado y ajuste de calidad
  novix/         Orbe de N.O.V.I.X
  estilos/       Colores, letras y piezas comunes
  contenido.ts   Todos los textos, en español e inglés
```

## Desarrollo

```bash
npm install
npm run dev
npm run build
```

Cada cambio en `main` se publica solo en GitHub Pages.

## Licencia

MIT. Consulta [LICENSE](LICENSE).
