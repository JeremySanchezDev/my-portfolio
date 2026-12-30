# Portafolio de Jeremy Sánchez

Mi web personal, en español e inglés: https://jeremysanchezdev.github.io/my-portfolio/

![Portada del portafolio](public/vista-previa.jpg)

## Qué tiene

- Un escenario 3D con mis cuatro áreas: un portátil (frontend), un servidor con su base de datos (backend), un chip (agentes de IA) y un motor (Rust). Se eligen con un botón, y cada objeto se arrastra, se lanza y hace algo al tocarlo.
- Mi stack en una esfera de orbes que se gira con el dedo o el ratón y se filtra por área.
- Mi experiencia en una línea de tiempo, con lo que hice en cada empleo.
- Mis proyectos juntos: las [tiendas en 3D](https://github.com/JeremySanchezDev/tiendas-3d) y sus apps móviles, la intranet de Nova Smart y N.O.V.I.X.
- El orbe real de [N.O.V.I.X](https://github.com/JeremySanchezDev/novix-web), en vivo. Entiende órdenes escritas y controla la página: pone música, cambia los colores o apaga las luces.
- Mis certificados, con enlace a cada documento, y todas las formas de escribirme.
- Un fondo de color animado que cambia de paleta en cada sección.
- Un botón para pausar la animación.

## Cómo se adapta a cada equipo

Al cargar, elige entre cuatro niveles según la tarjeta gráfica, los núcleos y la memoria: alta, media, ligera y dibujo. Después mide los fotogramas reales y baja o sube la resolución para mantener la fluidez. Sin aceleración gráfica, muestra una imagen de cada objeto en lugar del 3D.

Para probar un nivel concreto, añade `?calidad=alta`, `media`, `ligera` o `dibujo` a la dirección.

## Tecnologías

Astro, TypeScript, three.js, WebGL (GLSL) y CSS.

## Estructura

```text
src/
  componentes/   Cada sección de la página
  escena/        Objetos 3D, fondo animado y ajuste de calidad
  efectos/       Letras elásticas y barrido de texto
  novix/         Orbe de N.O.V.I.X, órdenes y música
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
