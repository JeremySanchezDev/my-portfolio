/* Todo el texto de la web, en español y en inglés. Las cifras salen del CV. */

export type Idioma = "es" | "en";

export const enlaces = {
  correo: "jeremy16312928@gmail.com",
  whatsapp: "51929081224",
  linkedin: "https://www.linkedin.com/in/jeremydevsoft/",
  linkedinCertificados: "https://www.linkedin.com/in/jeremydevsoft/details/certifications/",
  github: "https://github.com/JeremySanchezDev",
  novix: "https://jeremysanchezdev.github.io/novix-web/",
  tiendas: "https://jeremysanchezdev.github.io/tiendas-3d/",
  tiendasCodigo: "https://github.com/JeremySanchezDev/tiendas-3d",
  novixDescarga: "https://github.com/JeremySanchezDev/novix-web/releases/latest",
};

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;

/* El orden es el del CV: cada enlace abre su certificado. Los que no empiezan por https están en public/. */
const certificados = [
  drive("1tcHOg2OLRC_VYKVFolcNG9qf-Kyi_tYi"),
  drive("1p1pTi9zo7HnNs-aG3GdM-btNiJho8fUC"),
  drive("1nLVCiIKMlyk7t2VBbcLyW5d6-uFTv6tF"),
  "certificados/unicoc.webp",
  drive("1yySUH3_523I81SUpguptnuNl-5bMndbe"),
  drive("1d8XDEY0S3E-XZm61VUAwMhF-A5gLBpap"),
];

/** Foto del álbum: nombre corto, título, historia, dibujo y, si tiene, un enlace. */
type FotoAlbum = [corto: string, titulo: string, texto: string, escena: string, enlace?: [texto: string, url: string]];

/** Doble página del álbum. Sin título es la primera del empleo y lleva su nombre, cargo y fecha. */
interface Pagina {
  titulo?: string;
  resumen: string[];
  cifras?: [string, string][];
  grande?: FotoAlbum;
  fotos: FotoAlbum[];
}

interface Empleo {
  corto: string;
  cuando: string;
  empresa: string;
  cargo: string;
  fecha: string;
  paginas: Pagina[];
}

const APP = "https://play.google.com/store/apps/details?id=com.novasmart.app";
const WEB_NOVA = "https://novasmartpe.com/";

interface Proyecto {
  nombre: string;
  estado: string;
  texto: string;
  enlace: string;
}

const es = {
  meta: {
    titulo: "Jeremy Sánchez, desarrollador Full Stack: Rust, React e IA",
    descripcion:
      "Portafolio de Jeremy Sánchez, desarrollador Full Stack: frontend con React, backend y bases de datos con Node.js y PostgreSQL, agentes de IA y software en Rust.",
  },
  saltar: "Saltar al contenido",
  menu: { abrir: "Menú", idioma: "English", idiomaCorto: "EN" },
  nav: { experiencia: "Experiencia", proyectos: "Proyectos", certificados: "Certificados", stack: "Stack", contacto: "Contacto" },
  animacion: { pausar: "Pausar animación", seguir: "Reanudar animación" },
  portada: {
    rol: "Desarrollador Full Stack",
    sobre: "Hago la interfaz, el servidor y la base de datos, y ahora mi foco está en Rust y los agentes de IA. Soy Analista Programador certificado, estudio Ingeniería de Software en la Universidad Autónoma del Perú y vivo en Lima. Hablo español e inglés intermedio.",
    cv: "Descargar CV",
    contacto: "Contactar",
  },
  capas: [
    {
      id: "frontend",
      etiqueta: "Frontend",
      titulo: "Interfaces para trabajar todos los días",
      texto: "Pantallas claras, que se entienden a la primera y se usan igual de bien en la computadora que en el celular.",
      uso: "Pruébala: pulsa el botón o los interruptores.",
    },
    {
      id: "backend",
      etiqueta: "Backend y bases de datos",
      titulo: "Datos seguros y consultas rápidas",
      texto: "También hago la parte que no se ve: cómo se guarda cada dato, quién puede tocarlo y que la respuesta llegue rápido.",
      uso: "Toca la base de datos para lanzar una consulta.",
    },
    {
      id: "agentes",
      etiqueta: "Agentes de IA",
      titulo: "Modelos que usan herramientas",
      texto: "Conecto modelos de lenguaje con acciones reales, para que resuelvan la tarea en lugar de solo explicarla.",
      uso: "Toca una herramienta, o el núcleo para usarlas todas.",
    },
    {
      id: "rust",
      etiqueta: "Escritorio en Rust",
      titulo: "Un motor rápido en tu propio equipo",
      texto: "Escribo aplicaciones nativas que hacen el trabajo en tu propia computadora, sin depender siempre de internet.",
      uso: "Toca el motor para abrirlo y ver sus piezas.",
    },
  ],
  novix: {
    titulo: "N.O.V.I.X",
    texto: "Mi asistente de voz con IA para Windows. Lo creé y lo desarrollo yo, con el motor en Rust.",
    invitacion: "¿Qué necesita?",
    ordenes: [
      { id: "musica", texto: "Pon música", herramienta: "reproducir_musica()", respuesta: "Una base tranquila. Dígame «para» cuando quiera." },
      { id: "parar", texto: "Para la música", herramienta: "parar_musica()", respuesta: "Música parada." },
      { id: "colores", texto: "Cambia los colores", herramienta: "cambiar_colores()", respuesta: "Colores nuevos en toda la página." },
      { id: "luces", texto: "Apaga las luces", herramienta: "apagar_luces()", respuesta: "Luces apagadas." },
      { id: "encender", texto: "Enciende las luces", herramienta: "encender_luces()", respuesta: "Luces encendidas." },
      { id: "saltar", texto: "Da un salto", herramienta: "mover_orbe()", respuesta: "Hecho." },
      { id: "hora", texto: "¿Qué hora es?", herramienta: "leer_reloj()", respuesta: "Son las {hora}." },
      { id: "jeremy", texto: "¿Quién es Jeremy?", herramienta: "buscar_en_memoria()", respuesta: "Es quien me creó: un desarrollador Full Stack de Lima. Hace la interfaz, el servidor y la base de datos, y ahora se centra en Rust y en agentes de IA." },
      { id: "certificados", texto: "Enséñame sus certificados", herramienta: "abrir_seccion()", respuesta: "Le llevo a verlos." },
      { id: "contacto", texto: "Quiero escribirle", herramienta: "abrir_seccion()", respuesta: "Le llevo a sus datos de contacto." },
      { id: "proyectos", texto: "Enséñame sus proyectos", herramienta: "abrir_seccion()", respuesta: "Le llevo a verlos." },
      { id: "saludo", texto: "Hola", herramienta: "", respuesta: "Le escucho." },
    ],
    visibles: ["musica", "colores", "luces", "jeremy"],
    desconocida: "Esa no la sé hacer aquí. Pruebe con una de las de abajo.",
    campo: "Escribe una orden",
    ejemplo: "Enséñame sus certificados",
    enviar: "Enviar",
    callar: "Silenciar la voz",
    hablar: "Activar la voz",
    pasos: ["Escucha", "Entiende", "Decide", "Responde"],
    motores: ["Espera tu voz", "La pasa a texto", "Elige la acción", "Habla y actúa"],
    demo: "Es el orbe real de la app y controla esta página. Aquí entiende unas pocas órdenes; en Windows le hablas con normalidad.",
    datos: [
      ["Escritorio", "39 000 líneas de Rust y más de 400 pruebas."],
      ["Voz sin conexión", "Reconoce tu voz y te habla desde tu propio equipo."],
      ["Agente de IA", "Funciona con modelos de OpenAI, Anthropic y Gemini, con permisos según el riesgo de cada acción."],
    ],
    descargar: "Descargar para Windows",
    web: "Ver la web de N.O.V.I.X",
    privado: "La app es gratis. Su código fuente es privado.",
    captura: "Pantalla de inicio de N.O.V.I.X en Windows",
  },
  /* Cada foto: nombre corto, título, qué hice y qué cambió, y su dibujo. Las tecnologías no van aquí: ya están en el Stack. */
  experiencia: {
    titulo: "Experiencia",
    elegir: "Páginas del álbum",
    anterior: "Anterior",
    siguiente: "Siguiente",
    pasar: "Pasar la página",
    volver: "Volver a la página anterior",
    de: "de",
    parte: "página",
    tapa: "Mi álbum de trabajo",
    evento: "Evento",
    fotos: "Lo que hice en",
    verHecho: "Ver lo que hice",
    menos: "Ver menos",
    empleos: [
      {
        corto: "Nova Smart",
        cuando: "Jul – Dic 2026",
        empresa: "Nova Smart (PC Telecom)",
        cargo: "Programador Full Stack Jr.",
        fecha: "Julio 2026 – Diciembre 2026",
        paginas: [
          {
            resumen: [
              "Empresa de telecomunicaciones que vende e instala internet y cable. Desarrollé y mantuve la intranet con la que trabajan sus áreas, desde la venta hasta el almacén.",
              "Cada semana recibía pedidos de las áreas, los convertía en módulos y los publicaba. También daba soporte y participé en la creación del área de sistemas.",
            ],
            cifras: [
              ["+25", "módulos"],
              ["138 000", "líneas de código"],
              ["95 %", "de los commits"],
              ["150", "tablas de datos"],
            ],
            fotos: [
              ["Flota", "De 16.7 segundos a 27 milisegundos", "La pantalla de gastos de los vehículos tardaba tanto que llegaba a fallar. Descubrí que los permisos se comprobaban fila por fila, lo corregí y añadí los índices que faltaban. El módulo también avisa cuando vence un documento o toca un mantenimiento.", "flota"],
              ["Almacén", "Saber dónde está cada equipo", "Cada router, decodificador o celular se sigue por su serie o IMEI hasta que lo recibe un técnico. Los códigos se leen con la cámara, la guía del proveedor se lee del PDF y se puede consultar qué tenía cada persona en una fecha pasada.", "almacen"],
              ["Auditorías", "Inventarios que cuadran", "El auditor revisa lo que cada persona tiene a su cargo y explica cada diferencia. Mientras la auditoría sigue abierta, esa persona no puede recibir más material. Al cerrar firman los dos y sale el acta en PDF.", "auditoria"],
              ["Servicios", "Cada instalación, de principio a fin", "Las cuadrillas del día se arman arrastrando a cada técnico a su puesto. Cada uno registra lo que instaló y lo que retiró, y el sistema avisa si el material pasa del límite. También trabajé en el cálculo de producción, bonos y descuentos.", "servicios"],
              ["Caja", "Caja chica sin papeles", "Cada envío de dinero lleva su motivo, la foto de la transferencia y la firma de quien lo manda. Quien lo recibe lo confirma o lo rechaza, y queda un comprobante con código. El saldo de cada persona siempre está al día.", "caja"],
              ["Ventas", "Del cliente a la instalación", "El asesor escribe el DNI o el RUC y los datos del cliente se rellenan solos. Señala en el mapa dónde será la instalación y se le asigna un técnico. Cada asesor ve cómo va frente a su meta del mes.", "clientes"],
            ],
          },
          {
            titulo: "Personas, tiendas y campo",
            resumen: ["La intranet también ordena el día de la gente: a qué hora entra, qué le toca aprender, qué ayuda necesita y cómo atiende al cliente."],
            grande: ["Organigrama", "Organigrama", "Las áreas, los jefes y sus equipos se dibujan como un árbol a partir de los datos del personal.", "organigrama"],
            fotos: [
              ["Asistencia", "Marcar con la cara, no con una foto", "El trabajador marca frente a la cámara y el sistema le pide gestos al azar, como parpadear o girar la cabeza, para confirmar que es una persona real. La hora la pone el servidor, y las faltas y tardanzas salen en un reporte.", "rostro"],
              ["Personal", "La ficha de cada trabajador", "Reúne su horario, su rol, sus documentos y su formación, y guarda quién cambió cada dato y cuándo. El primer día, la persona firma el acuerdo de confidencialidad en la misma pantalla.", "personal"],
              ["Exámenes", "Evaluaciones sin trampas", "Tienen preguntas y casos prácticos. Las respuestas correctas nunca llegan al navegador y, si la persona sale de la página, el intento termina. Las charlas también se convocan aquí, y la asistencia se confirma con una foto.", "evaluacion"],
              ["Tiendas", "Turnos y ventas en tienda", "El asesor llama al siguiente cliente y el turno aparece en la tele del local, junto con la publicidad. Cada venta se descuenta del stock de la tienda, y un reporte muestra cuánto se espera y a qué hora llega más gente.", "tiendas"],
              ["Campo", "Visitas a los puntos de venta", "Los agentes registran cada visita con foto y la ven en un mapa. El sistema avisa qué puntos llevan demasiado tiempo sin visitar, y el resumen se descarga en un Excel con filtros y gráficos que se recalculan solos.", "campo"],
              ["Tickets", "Pedidos que no se pierden", "Cada área pide ayuda con un ticket, adjunta fotos y conversa en vivo hasta que se resuelve. Se ve qué es más urgente y cuánto lleva esperando. Administración ordena sus pendientes en un tablero de tarjetas que se arrastran.", "tickets"],
            ],
          },
          {
            titulo: "Seguridad, avisos y app",
            resumen: ["Lo que sostiene todo lo demás: quién puede ver cada cosa, cómo se entera la gente y por dónde llega la empresa a sus clientes y a su personal."],
            grande: ["Web", "La web de la empresa", "Participé en la página pública, donde la gente ve planes, equipos, tiendas y vacantes.", "web", ["Visitar la web", WEB_NOVA]],
            fotos: [
              ["App", "La intranet, también en el celular", "El personal también usa una app para Android, recién publicada en Google Play. Colaboré en ella, sobre todo en las liquidaciones de los técnicos.", "movil", ["Ver en Google Play", APP]],
              ["Permisos", "Cada quien ve solo lo suyo", "Los permisos se ajustan persona por persona y los aplica la propia base de datos, con más de 320 reglas. Así, ocultar un botón en la pantalla nunca es la única protección.", "permisos"],
              ["Avisos", "Saber qué falta sin preguntar", "Al entrar, cada persona ve cuántos pendientes tiene en cada módulo. Una campana reúne sus notificaciones, y los papeles por vencer, los cumpleaños y las novedades se anuncian solos.", "avisos"],
              ["Reportes", "Listos para presentar", "Ventas, stock, asistencia y flota se descargan en Excel o en PDF. Los Excel salen con colores y gráficos, y las actas llevan las firmas incluidas.", "informes"],
              ["Ayuda", "Un asistente dentro de la intranet", "Una mascota animada resuelve las dudas más comunes con pasos ya preparados y videos cortos. A cada persona le muestra solo los temas de su trabajo.", "asistente"],
            ],
          },
        ],
      },
      {
        corto: "Lexia",
        cuando: "Dic 2024 – Abr 2025",
        empresa: "Lexia, asistente legal con IA",
        cargo: "Data Engineer Jr.",
        fecha: "Diciembre 2024 – Abril 2025, remoto",
        paginas: [
          {
            resumen: [
              "Me encargué de los datos del producto: recogerlos, ordenarlos y convertirlos en gráficos para el equipo. Trabajábamos por sprints, con entregas en cada uno.",
            ],
            grande: ["Paneles del producto", "Paneles del producto", "Conectados a la base de datos, mostraban de dónde llegaban los usuarios, el tráfico y las conversiones.", "graficas"],
            fotos: [
              ["Datos", "Una base de datos ordenada", "Diseñé las tablas y sus relaciones, y cargué los primeros datos. Con eso el equipo pudo preparar los gráficos sin esperar a los datos reales.", "esquema"],
              ["Captura", "Datos que llegan solos", "Programé procesos que recogían información pública de la web de forma automática, para no tener que copiarla a mano.", "scraping"],
              ["Gráficos", "Entender un cambio de un vistazo", "Hice gráficos interactivos, con barras animadas y líneas que se mueven con los datos, para que el equipo decidiera con información clara.", "lineas"],
            ],
          },
        ],
      },
      {
        // No es un empleo: es una competencia, y en el álbum lleva su propia página de evento.
        corto: "Hult Prize",
        cuando: "Evento 2025",
        empresa: "Hult Prize 2025",
        cargo: "Chief Technology Officer",
        fecha: "Enero 2025 – Abril 2025",
        paginas: [
          {
            resumen: ["Competencia global de emprendimiento social. Fui el responsable técnico de MyPersonnel, el proyecto de mi equipo, mientras trabajaba en Lexia."],
            fotos: [
              ["Rumbo", "Decidir qué construir", "Nos reuníamos entre semana para proponer ideas y compararlas. Yo definía la visión técnica: qué producto queríamos y cómo debía funcionar.", "rumbo"],
              ["Prototipo", "Una web que ya se podía recorrer", "Diseñé el prototipo completo de la página de presentación: los bocetos, la interfaz y el recorrido de cada usuario.", "prototipo"],
              ["Negocio", "Documentos y parte legal", "Llevé la documentación del equipo e investigué los aspectos legales básicos del modelo de negocio.", "documento"],
            ],
          },
        ],
      },
    ] as Empleo[],
    carrera: { antes: "Antes", despues: "Después", repetir: "Repetir la carrera" },
  },
  proyectos: {
    titulo: "Proyectos",
    texto: "Dos tiendas en 3D que se recorren caminando. Se abren en el navegador, sin instalar nada.",
    tiendas: [
      { id: "raiz-cuadrada", nombre: "Raíz Cuadrada", texto: "Un vivero para aprender a cuidar plantas: las miras de cerca, siembras en la chacra y pagas tu cosecha en la caja.", entrar: "Entrar al vivero", corto: "Vivero en 3D para aprender a cuidar plantas.", app: "App Raíz Cuadrada", appCorto: "Compra plantas o cobra en caja escaneando QR." },
      { id: "al-cubo", nombre: "Al Cubo", texto: "Una tienda de computadoras para aprender a armar la tuya: eliges las piezas, las montas y la enciendes.", entrar: "Entrar a la tienda", corto: "Tienda en 3D para aprender a armar una PC.", app: "App Al Cubo", appCorto: "Arma tu PC con piezas que encajan." },
    ],
    gente: "En las dos puedes comprar o atender la caja, con un sistema de ventas propio. Las personas responden con IA lo que les preguntes.",
    codigo: "Ver el código en GitHub",
    intranet: {
      nombre: "Intranet de Nova Smart",
      texto: "El sistema con el que una empresa de telecomunicaciones lleva sus ventas, su almacén y a su personal. Es privada, así que aquí la cuento con dibujos.",
      ver: "Ver qué hice en ella",
      corto: "Ventas, almacén y personal de una telecom.",
    },
    entrar: "Entrar", repo: "Repositorio", apk: "Descargar APK",
    novix: { nombre: "N.O.V.I.X", corto: "Asistente de voz con IA para Windows, en Rust.", probar: "Probar la demo", cerrar: "Cerrar" },
  },
  stack: {
    titulo: "Stack",
    texto: "Arrastra los orbes y toca uno. Los cuatro grandes son mi foco.",
    esfera: "Esfera de tecnologías", filtrar: "Filtrar por área", todas: "Todas",
    destacados: [
      { id: "rust", nombre: "Rust", texto: "Mi foco actual. Lo elijo cuando importan la velocidad y la fiabilidad." },
      { id: "react", nombre: "React", texto: "Lo que más he usado en el trabajo: es toda la interfaz de la intranet de Nova Smart." },
      { id: "supabase", nombre: "Supabase", texto: "El acceso, los datos en tiempo real y los permisos, sin montar un servidor aparte." },
      { id: "ia", nombre: "IA y LLM", texto: "Agentes que eligen la herramienta adecuada y la usan." },
    ],
    grupos: [
      ["Lenguajes", ["TypeScript", "JavaScript", "Python", "SQL", "Java", "Kotlin", "C#"]],
      ["Frontend", ["Next.js", "Tailwind CSS", "Vite", "Zustand", "Zod", "D3.js", "Recharts"]],
      ["Backend", ["Node.js", "PostgreSQL", "SQL Server", "MongoDB", "REST APIs", "RBAC"]],
      ["IA y datos", ["MCP", "Whisper", "ONNX Runtime", "Power BI", "Looker Studio", "Web scraping"]],
      ["Escritorio y nube", ["Tauri", "AWS", "Vercel", "Git", "GitHub", "Postman", "Figma", "Scrum"]],
    ] as [string, string[]][],
  },
  certificados: {
    titulo: "Certificados",
    texto: "Toca uno para abrir el documento original.",
    ver: "Ver el certificado",
    linkedin: "Verlos en LinkedIn",
    anterior: "Anterior",
    siguiente: "Siguiente",
    lista: [
      ["Analista Programador", "Universidad Autónoma del Perú", "Noviembre 2025"],
      ["Análisis de Datos con Power BI", "UPC / Becas Grupo Romero", "Enero 2025"],
      ["Power BI", "Skill Centro de Capacitación", "Noviembre 2024"],
      ["Transformative Data Analytics", "UNICOC", "Diciembre 2024"],
      ["Scrum Foundation (SFPC)", "CertiProf", "Octubre 2024"],
      ["Python Intermedio", "Universidad Nacional de Ingeniería", "Agosto 2024"],
    ],
  },
  contacto: {
    titulo: "Hablemos",
    texto: "Estoy disponible para trabajar. Escríbeme por donde prefieras.",
    correo: "Enviar correo",
    copiar: "Copiar correo",
    copiado: "Correo copiado",
    whatsapp: "WhatsApp",
    whatsappTexto: "Escríbeme un mensaje",
    mensaje: "Hola Jeremy, vi tu portafolio y me gustaría hablar contigo.",
  },
  pie: "Hecho por Jeremy Sánchez con Astro y three.js. El 3D ajusta su calidad a tu equipo.",
};

type Contenido = typeof es;

const en: Contenido = {
  meta: {
    titulo: "Jeremy Sánchez, Full Stack developer: Rust, React and AI",
    descripcion:
      "Portfolio of Jeremy Sánchez, Full Stack developer: frontend with React, backend and databases with Node.js and PostgreSQL, AI agents and software in Rust.",
  },
  saltar: "Skip to content",
  menu: { abrir: "Menu", idioma: "Español", idiomaCorto: "ES" },
  nav: { experiencia: "Experience", proyectos: "Projects", certificados: "Certificates", stack: "Stack", contacto: "Contact" },
  animacion: { pausar: "Pause animation", seguir: "Resume animation" },
  portada: {
    rol: "Full Stack Developer",
    sobre: "I build the interface, the server and the database, and right now I'm focused on Rust and AI agents. I'm a certified Programmer Analyst, I study Software Engineering at Universidad Autónoma del Perú and I live in Lima. I speak Spanish and intermediate English.",
    cv: "Download résumé",
    contacto: "Get in touch",
  },
  capas: [
    {
      id: "frontend",
      etiqueta: "Frontend",
      titulo: "Interfaces for everyday work",
      texto: "Clear screens that make sense at first sight and work just as well on a computer as on a phone.",
      uso: "Try it: press the button or the switches.",
    },
    {
      id: "backend",
      etiqueta: "Backend and databases",
      titulo: "Secure data and fast queries",
      texto: "I also build the part nobody sees: how each piece of data is stored, who can touch it, and a fast answer every time.",
      uso: "Tap the database to run a query.",
    },
    {
      id: "agentes",
      etiqueta: "AI agents",
      titulo: "Models that use tools",
      texto: "I connect language models to real actions, so they get the task done instead of just explaining it.",
      uso: "Tap a tool, or the core to use them all.",
    },
    {
      id: "rust",
      etiqueta: "Rust desktop",
      titulo: "A fast engine on your own machine",
      texto: "I write native apps that do the work on your own computer, without always depending on the internet.",
      uso: "Tap the engine to open it and see its parts.",
    },
  ],
  novix: {
    titulo: "N.O.V.I.X",
    texto: "My AI voice assistant for Windows. I created it and I develop it myself, with an engine written in Rust.",
    invitacion: "What do you need?",
    ordenes: [
      { id: "musica", texto: "Play some music", herramienta: "play_music()", respuesta: "Something calm. Say “stop” whenever you like." },
      { id: "parar", texto: "Stop the music", herramienta: "stop_music()", respuesta: "Music stopped." },
      { id: "colores", texto: "Change the colors", herramienta: "change_colors()", respuesta: "New colors across the page." },
      { id: "luces", texto: "Turn off the lights", herramienta: "lights_off()", respuesta: "Lights off." },
      { id: "encender", texto: "Turn on the lights", herramienta: "lights_on()", respuesta: "Lights on." },
      { id: "saltar", texto: "Jump", herramienta: "move_orb()", respuesta: "Done." },
      { id: "hora", texto: "What time is it?", herramienta: "read_clock()", respuesta: "It's {hora}." },
      { id: "jeremy", texto: "Who is Jeremy?", herramienta: "search_memory()", respuesta: "He made me: a Full Stack developer from Lima. He builds the interface, the server and the database, and now focuses on Rust and AI agents." },
      { id: "certificados", texto: "Show me his certificates", herramienta: "open_section()", respuesta: "Taking you there." },
      { id: "contacto", texto: "I want to contact him", herramienta: "open_section()", respuesta: "Here is how to reach him." },
      { id: "proyectos", texto: "Show me his projects", herramienta: "open_section()", respuesta: "Taking you there." },
      { id: "saludo", texto: "Hello", herramienta: "", respuesta: "I'm listening." },
    ],
    visibles: ["musica", "colores", "luces", "jeremy"],
    desconocida: "I can't do that one here. Try one of the options below.",
    campo: "Type a command",
    ejemplo: "Show me his certificates",
    enviar: "Send",
    callar: "Mute the voice",
    hablar: "Turn the voice on",
    pasos: ["Listens", "Understands", "Decides", "Responds"],
    motores: ["Waits for your voice", "Turns it into text", "Picks the action", "Speaks and acts"],
    demo: "This is the app's real orb and it controls this page. Here it knows a few commands; on Windows you just talk to it. The app speaks Spanish.",
    datos: [
      ["Desktop", "39,000 lines of Rust and more than 400 tests."],
      ["Offline voice", "It recognizes your voice and speaks to you from your own machine."],
      ["AI agent", "It works with models from OpenAI, Anthropic and Gemini, with permissions based on the risk of each action."],
    ],
    descargar: "Download for Windows",
    web: "Visit the N.O.V.I.X site",
    privado: "The app is free. Its source code is private.",
    captura: "N.O.V.I.X home screen on Windows",
  },
  experiencia: {
    titulo: "Experience",
    elegir: "Album pages",
    anterior: "Previous",
    siguiente: "Next",
    pasar: "Turn the page",
    volver: "Back to the previous page",
    de: "of",
    parte: "page",
    tapa: "My work album",
    evento: "Event",
    fotos: "What I did at",
    verHecho: "See what I did",
    menos: "See less",
    empleos: [
      {
        corto: "Nova Smart",
        cuando: "Jul – Dec 2026",
        empresa: "Nova Smart (PC Telecom)",
        cargo: "Jr. Full Stack Developer",
        fecha: "July 2026 – December 2026",
        paginas: [
          {
            resumen: [
              "A telecom company that sells and installs internet and cable. I built and maintained the intranet its departments work with, from the sale to the warehouse.",
              "Every week I took requests from the departments, turned them into modules and released them. I also gave support and helped create the IT department.",
            ],
            cifras: [
              ["25+", "modules"],
              ["138,000", "lines of code"],
              ["95%", "of the commits"],
              ["150", "data tables"],
            ],
            fotos: [
              ["Fleet", "From 16.7 seconds to 27 milliseconds", "The vehicle expenses screen was so slow that it sometimes failed. I found that permissions were being checked row by row, fixed it and added the missing indexes. It also warns about expiring documents and upcoming services.", "flota"],
              ["Warehouse", "Knowing where every device is", "Each router, set-top box or phone is tracked by serial number or IMEI until a technician receives it. Codes are read with the camera, the supplier's delivery note is read from the PDF, and you can check what each person held on a past date.", "almacen"],
              ["Audits", "Stock counts that add up", "The auditor checks what each person is responsible for and explains every difference. While the audit is open, that person can't receive more material. At the end both sign and the report comes out as a PDF.", "auditoria"],
              ["Services", "Each installation, start to finish", "The day's crews are built by dragging each technician into place. Each one records what they installed and removed, and the system warns if the material goes over the limit. I also worked on the output, bonus and deduction calculations.", "servicios"],
              ["Cash", "Petty cash without paper", "Every transfer carries its reason, a photo of the payment and the sender's signature. The receiver confirms or rejects it, and a receipt with a code is kept. Each person's balance is always up to date.", "caja"],
              ["Sales", "From the customer to the installation", "The agent types an ID or tax number and the customer's details fill in by themselves. They mark the installation on the map and a technician is assigned. Each agent sees how they are doing against the month's target.", "clientes"],
            ],
          },
          {
            titulo: "People, stores and field work",
            resumen: ["The intranet also organizes people's day: when they start, what they need to learn, what help they need and how they serve customers."],
            grande: ["Org chart", "Org chart", "Departments, managers and their teams are drawn as a tree from the staff data.", "organigrama"],
            fotos: [
              ["Attendance", "Clock in with your face, not a photo", "Workers clock in on camera and the system asks for random gestures, such as blinking or turning the head, to confirm it is a real person. The server sets the time, and absences and late arrivals come out in a report.", "rostro"],
              ["Staff", "Each worker's file", "It holds their schedule, role, documents and training, and records who changed each detail and when. On the first day, the person signs the confidentiality agreement on the same screen.", "personal"],
              ["Exams", "Tests without cheating", "They have questions and practical cases. The right answers never reach the browser and, if the person leaves the page, the attempt ends. Training talks are also called here, and attendance is confirmed with a photo.", "evaluacion"],
              ["Stores", "Queues and sales in store", "The agent calls the next customer and the turn appears on the store's TV, next to the ads. Each sale is taken off the store's stock, and a report shows how long people wait and when it gets busiest.", "tiendas"],
              ["Field", "Visits to points of sale", "Agents record each visit with a photo and see it on a map. The system warns which places have gone too long without a visit, and the summary downloads as an Excel file with filters and charts that recalculate by themselves.", "campo"],
              ["Tickets", "Requests that don't get lost", "Each department asks for help with a ticket, attaches photos and chats live until it is solved. It shows what is most urgent and how long it has waited. Management sorts its to-dos on a board of cards you can drag.", "tickets"],
            ],
          },
          {
            titulo: "Security, alerts and app",
            resumen: ["What holds everything else up: who can see each thing, how people find out, and how the company reaches its customers and staff."],
            grande: ["Website", "The company website", "I worked on the public site, where people see plans, devices, stores and job openings.", "web", ["Visit the website", WEB_NOVA]],
            fotos: [
              ["App", "The intranet, on your phone too", "Staff also use an Android app, just released on Google Play. I contributed to it, mostly on the technicians' job settlements.", "movil", ["See it on Google Play", APP]],
              ["Access", "Everyone sees only their part", "Permissions are set person by person and enforced by the database itself, with more than 320 rules. Hiding a button on screen is never the only protection.", "permisos"],
              ["Alerts", "Knowing what's pending", "On arrival, each person sees how many tasks they have in each module. A bell gathers their notifications, and expiring papers, birthdays and news are announced by themselves.", "avisos"],
              ["Reports", "Ready to present", "Sales, stock, attendance and fleet download as Excel or PDF. The Excel files come with colors and charts, and the official records include the signatures.", "informes"],
              ["Help", "An assistant inside the intranet", "An animated mascot answers the most common questions with ready-made steps and short videos. Each person sees only the topics for their job.", "asistente"],
            ],
          },
        ],
      },
      {
        corto: "Lexia",
        cuando: "Dec 2024 – Apr 2025",
        empresa: "Lexia, AI legal assistant",
        cargo: "Jr. Data Engineer",
        fecha: "December 2024 – April 2025, remote",
        paginas: [
          {
            resumen: ["I was in charge of the product's data: collecting it, organizing it and turning it into charts for the team. We worked in sprints, with deliveries in each one."],
            grande: ["Product dashboards", "Product dashboards", "Connected to the database, they showed where users came from, the traffic and the conversions.", "graficas"],
            fotos: [
              ["Data", "A well-organized database", "I designed the tables and their relationships, and loaded the first data. That let the team prepare the charts without waiting for the real data.", "esquema"],
              ["Collection", "Data that arrives by itself", "I wrote processes that collected public information from the web automatically, so nobody had to copy it by hand.", "scraping"],
              ["Charts", "Spot a change at a glance", "I made interactive charts, with animated bars and lines that move with the data, so the team could decide with clear information.", "lineas"],
            ],
          },
        ],
      },
      {
        corto: "Hult Prize",
        cuando: "2025 event",
        empresa: "Hult Prize 2025",
        cargo: "Chief Technology Officer",
        fecha: "January 2025 – April 2025",
        paginas: [
          {
            resumen: ["A global social entrepreneurship competition. I was the technical lead of MyPersonnel, my team's project, while I was working at Lexia."],
            fotos: [
              ["Direction", "Deciding what to build", "We met during the week to pitch ideas and compare them. I set the technical vision: which product we wanted and how it should work.", "rumbo"],
              ["Prototype", "A site you could already walk through", "I designed the full prototype of the landing page: the sketches, the interface and the path each user follows.", "prototipo"],
              ["Business", "Paperwork and legal basics", "I kept the team's documentation and researched the basic legal side of the business model.", "documento"],
            ],
          },
        ],
      },
    ],
    carrera: { antes: "Before", despues: "After", repetir: "Run the race again" },
  },
  proyectos: {
    titulo: "Projects",
    texto: "Two 3D stores you can walk around. They open in your browser, with nothing to install.",
    tiendas: [
      { id: "raiz-cuadrada", nombre: "Raíz Cuadrada", texto: "A plant nursery that teaches you to care for plants: look at them closely, sow in the field and pay for your harvest at the till. In Spanish.", entrar: "Enter the nursery", corto: "A 3D nursery to learn how to care for plants.", app: "Raíz Cuadrada app", appCorto: "Buy plants or run the till by scanning QR codes." },
      { id: "al-cubo", nombre: "Al Cubo", texto: "A computer store that teaches you to build your own: choose the parts, fit them and switch it on. In Spanish.", entrar: "Enter the store", corto: "A 3D shop to learn how to build a PC.", app: "Al Cubo app", appCorto: "Build a PC with parts that fit." },
    ],
    gente: "In both you can shop or run the till, on a sales system I built. The people use AI to answer what you ask them.",
    codigo: "See the code on GitHub",
    intranet: {
      nombre: "Nova Smart intranet",
      texto: "The system a telecom company uses to run its sales, its warehouse and its staff. It is private, so here I show it with drawings.",
      ver: "See what I did on it",
      corto: "Sales, warehouse and staff for a telecom company.",
    },
    entrar: "Enter", repo: "Repository", apk: "Download APK",
    novix: { nombre: "N.O.V.I.X", corto: "AI voice assistant for Windows, built in Rust.", probar: "Try the demo", cerrar: "Close" },
  },
  stack: {
    titulo: "Stack",
    texto: "Drag the orbs and tap one. The four big ones are my focus.",
    esfera: "Technology sphere", filtrar: "Filter by area", todas: "All",
    destacados: [
      { id: "rust", nombre: "Rust", texto: "My current focus. I choose it when speed and reliability matter." },
      { id: "react", nombre: "React", texto: "What I have used most at work: it is the whole interface of the Nova Smart intranet." },
      { id: "supabase", nombre: "Supabase", texto: "Sign-in, real-time data and permissions, without running a separate server." },
      { id: "ia", nombre: "AI and LLMs", texto: "Agents that pick the right tool and use it." },
    ],
    grupos: [
      ["Languages", es.stack.grupos[0][1]],
      ["Frontend", es.stack.grupos[1][1]],
      ["Backend", es.stack.grupos[2][1]],
      ["AI and data", es.stack.grupos[3][1]],
      ["Desktop and cloud", es.stack.grupos[4][1]],
    ],
  },
  certificados: {
    titulo: "Certificates",
    texto: "Tap one to open the original document.",
    ver: "View the certificate",
    linkedin: "See them on LinkedIn",
    anterior: "Previous",
    siguiente: "Next",
    lista: [
      ["Programmer Analyst", "Universidad Autónoma del Perú", "November 2025"],
      ["Data Analysis with Power BI", "UPC / Becas Grupo Romero", "January 2025"],
      ["Power BI", "Skill Centro de Capacitación", "November 2024"],
      ["Transformative Data Analytics", "UNICOC", "December 2024"],
      ["Scrum Foundation (SFPC)", "CertiProf", "October 2024"],
      ["Intermediate Python", "Universidad Nacional de Ingeniería", "August 2024"],
    ],
  },
  contacto: {
    titulo: "Let's talk",
    texto: "I'm available for work. Write to me wherever you prefer.",
    correo: "Send email",
    copiar: "Copy email",
    copiado: "Email copied",
    whatsapp: "WhatsApp",
    whatsappTexto: "Send me a message",
    mensaje: "Hi Jeremy, I saw your portfolio and I'd like to talk.",
  },
  pie: "Made by Jeremy Sánchez with Astro and three.js. The 3D adjusts its quality to your device.",
};

export const contenido = { es, en };
export const enlacesCertificados = certificados;
