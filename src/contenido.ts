/* Todo el texto de la web, en español y en inglés. Las cifras salen del CV. */

export type Idioma = "es" | "en";

export const enlaces = {
  correo: "jeremy16312928@gmail.com",
  whatsapp: "51929081224",
  linkedin: "https://www.linkedin.com/in/jeremydevsoft/",
  github: "https://github.com/JeremySanchezDev",
  novix: "https://jeremysanchezdev.github.io/novix-web/",
  novixDescarga: "https://github.com/JeremySanchezDev/novix-web/releases/latest",
  jarvis: "https://github.com/JeremySanchezDev/JARVIS",
  xr: "https://github.com/JeremySanchezDev/Practica05_XR_Inmersion",
};

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;

/* El orden es el del CV: cada enlace abre su certificado. */
const certificados = [
  drive("1tcHOg2OLRC_VYKVFolcNG9qf-Kyi_tYi"),
  drive("1p1pTi9zo7HnNs-aG3GdM-btNiJho8fUC"),
  drive("1nLVCiIKMlyk7t2VBbcLyW5d6-uFTv6tF"),
  drive("1Zn_0a_-KkRofEAGuXCX4Qa7ZctwveMSf"),
  drive("1yySUH3_523I81SUpguptnuNl-5bMndbe"),
  drive("1d8XDEY0S3E-XZm61VUAwMhF-A5gLBpap"),
];

const es = {
  meta: {
    titulo: "Jeremy Sánchez, desarrollador Full Stack: Rust, React e IA",
    descripcion:
      "Portafolio de Jeremy Sánchez: aplicaciones web con React y TypeScript, agentes de IA y software de escritorio en Rust. Creador de N.O.V.I.X, un asistente de voz para Windows.",
  },
  saltar: "Saltar al contenido",
  menu: { abrir: "Menú", idioma: "English", idiomaCorto: "EN" },
  nav: { novix: "N.O.V.I.X", experiencia: "Experiencia", proyectos: "Proyectos", stack: "Stack", contacto: "Contacto" },
  animacion: { pausar: "Pausar animación", seguir: "Reanudar animación" },
  portada: {
    frase: "Creo aplicaciones web, agentes de IA y software de escritorio en Rust.",
    cv: "Descargar CV",
    contacto: "Contactar",
    uso: "Arrastra para girar. Toca una capa para entrar.",
    escena: "Tres capas en 3D: una interfaz web, un agente de IA y un motor en Rust",
  },
  capas: [
    {
      id: "web",
      etiqueta: "Web",
      titulo: "Interfaces para trabajar todos los días",
      texto: "En Nova Smart construí una intranet de más de 25 módulos: ventas, almacén, flota y asistencia en un solo lugar.",
      tecnologias: "React, TypeScript, Next.js, Supabase",
      uso: "Pruébala: pulsa el botón o los interruptores.",
    },
    {
      id: "agentes",
      etiqueta: "Agentes de IA",
      titulo: "Modelos que usan herramientas",
      texto: "Conecto LLM de OpenAI, Anthropic y Gemini con acciones reales, con permisos según el riesgo de cada una.",
      tecnologias: "Tool calling, MCP, Whisper, ONNX Runtime",
      uso: "Toca una herramienta, o el núcleo para usarlas todas.",
    },
    {
      id: "rust",
      etiqueta: "Escritorio en Rust",
      titulo: "Un motor rápido en tu propio equipo",
      texto: "Escribo aplicaciones nativas con voz local, sin conexión. La mía suma 39 000 líneas de Rust y más de 400 pruebas.",
      tecnologias: "Rust, Tauri 2, TypeScript",
      uso: "Toca los engranajes para acelerar el motor.",
    },
  ],
  novix: {
    titulo: "N.O.V.I.X",
    texto: "Mi asistente de voz con IA para Windows. Lo creé y lo desarrollo yo, con el motor en Rust.",
    invitacion: "Dale una orden",
    ordenes: [
      { id: "musica", texto: "Novix, pon música", respuesta: "Poniendo su música" },
      { id: "agenda", texto: "¿Qué tengo hoy?", respuesta: "A las 4 tiene dentista" },
      { id: "saludo", texto: "Hola, Novix", respuesta: "Le escucho" },
    ],
    pasos: ["Escucha", "Transcribe", "Decide", "Responde"],
    motores: ["ONNX Runtime", "Whisper", "LLM y MCP", "Voz neuronal"],
    demo: "Es el orbe real de la app. Las respuestas de aquí son de ejemplo.",
    datos: [
      ["Escritorio", "39 000 líneas de Rust y más de 400 pruebas, con Tauri 2 y TypeScript."],
      ["Voz sin conexión", "Whisper transcribe, ONNX Runtime detecta la voz y una voz neuronal responde."],
      ["Agente de IA", "Tool calling, MCP y permisos por riesgo, con modelos de OpenAI, Anthropic y Gemini."],
    ],
    descargar: "Descargar para Windows",
    web: "Ver la web de N.O.V.I.X",
    privado: "La app es gratis. Su código fuente es privado.",
    captura: "Pantalla de inicio de N.O.V.I.X en Windows",
  },
  experiencia: {
    titulo: "Experiencia",
    nova: {
      empresa: "Nova Smart (PC Telecom)",
      cargo: "Programador Full Stack Jr.",
      fecha: "Julio 2026 – Diciembre 2026",
      resumen: "Desarrollé y mantuve la intranet de la empresa: 138 000 líneas de código y más de 1 500 commits propios, el 95 % del repositorio.",
      logros: [
        ["Permisos por rol", "Cada módulo comprueba en el servidor quién puede ver y cambiar cada dato."],
        ["Asistencia facial", "Control de asistencia con prueba de vida (MediaPipe) y verificación en el servidor."],
        ["Almacén y liquidación", "Trazabilidad por serie e IMEI, escaneo de códigos, actas con firma digital y reportes en PDF y Excel."],
        ["Validación de clientes", "Consulta de DNI y RUC en una API externa durante el registro de ventas."],
        ["Entregas semanales", "Requerimientos nuevos cada semana y soporte a casi todas las áreas."],
        ["Área de sistemas", "Participé en la creación del área dentro de la empresa."],
      ],
    },
    carrera: {
      titulo: "De 16.7 segundos a 27 milisegundos",
      texto: "Era una consulta crítica del módulo de flota. Corregí las funciones que usaban sus permisos (RLS) y creé los índices que faltaban.",
      antes: "Antes",
      despues: "Después",
      boton: "Ejecutar la consulta",
      corriendo: "Ejecutando…",
      repetir: "Ejecutar otra vez",
      final: "623 veces más rápida",
      nota: "Las dos barras corren en tiempo real.",
    },
    otros: [
      {
        empresa: "Lexia, asistente legal con IA",
        cargo: "Data Engineer Jr.",
        fecha: "Diciembre 2024 – Abril 2025",
        texto: "Diseñé el esquema en PostgreSQL, los pipelines de web scraping con Python y Node.js, y los dashboards con D3.js y Looker Studio.",
      },
      {
        empresa: "MyPersonnel, Hult Prize 2025",
        cargo: "Chief Technology Officer",
        fecha: "Enero 2025 – Abril 2025",
        texto: "Lideré la visión tecnológica, el prototipo en Figma y la documentación del equipo en una competencia global.",
      },
    ],
  },
  proyectos: {
    titulo: "Otros proyectos",
    codigo: "Ver el código",
    lista: [
      {
        id: "jarvis",
        nombre: "J.A.R.V.I.S.",
        texto: "Asistente de voz para Windows con memoria local.",
        tecnologias: "Python, Groq, SQLite",
        imagen: "Panel de J.A.R.V.I.S. con el registro de comandos y el estado del sistema",
      },
      {
        id: "xr",
        nombre: "XR Inmersión",
        texto: "Habitación de realidad virtual con iluminación precalculada y sonido que llega desde su lugar exacto.",
        tecnologias: "Unity 6, C#, OpenXR",
        imagen: "Habitación en realidad virtual con cama, estante y luz cálida",
      },
    ],
  },
  stack: {
    titulo: "Stack",
    grupos: [
      ["Lenguajes", ["Rust", "TypeScript", "JavaScript", "Python", "SQL", "Java", "Kotlin", "C#"]],
      ["Frontend", ["React", "Next.js", "Tailwind CSS", "Vite", "Zustand", "Zod", "D3.js", "Recharts"]],
      ["Backend", ["Node.js", "PostgreSQL", "Supabase", "SQL Server", "MongoDB", "REST APIs", "RBAC"]],
      ["IA y datos", ["LLM", "MCP", "Whisper", "ONNX Runtime", "Power BI", "Looker Studio", "Web scraping"]],
      ["Escritorio y nube", ["Tauri", "AWS", "Vercel", "Git", "GitHub", "Postman", "Figma", "Scrum"]],
    ] as [string, string[]][],
  },
  sobre: {
    titulo: "Sobre mí",
    texto: "Soy Analista Programador certificado y estudio Ingeniería de Software en la Universidad Autónoma del Perú. Vivo en Lima, hablo español e inglés básico, y ahora mismo mi foco está en Rust y los agentes de IA.",
    retrato: "Retrato ilustrado de Jeremy Sánchez",
    certificaciones: "Certificaciones",
    ver: "Ver el certificado",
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
    mensaje: "Hola Jeremy, vi tu portafolio y me gustaría hablar contigo.",
  },
  pie: "Hecho por Jeremy Sánchez con Astro y three.js. El 3D ajusta su calidad a tu equipo.",
};

type Contenido = typeof es;

const en: Contenido = {
  meta: {
    titulo: "Jeremy Sánchez, Full Stack developer: Rust, React and AI",
    descripcion:
      "Portfolio of Jeremy Sánchez: web apps with React and TypeScript, AI agents and desktop software in Rust. Creator of N.O.V.I.X, a voice assistant for Windows.",
  },
  saltar: "Skip to content",
  menu: { abrir: "Menu", idioma: "Español", idiomaCorto: "ES" },
  nav: { novix: "N.O.V.I.X", experiencia: "Experience", proyectos: "Projects", stack: "Stack", contacto: "Contact" },
  animacion: { pausar: "Pause animation", seguir: "Resume animation" },
  portada: {
    frase: "I build web apps, AI agents and desktop software in Rust.",
    cv: "Download résumé",
    contacto: "Get in touch",
    uso: "Drag to spin. Tap a layer to go in.",
    escena: "Three layers in 3D: a web interface, an AI agent and a Rust engine",
  },
  capas: [
    {
      id: "web",
      etiqueta: "Web",
      titulo: "Interfaces for everyday work",
      texto: "At Nova Smart I built an intranet with more than 25 modules: sales, warehouse, fleet and attendance in one place.",
      tecnologias: "React, TypeScript, Next.js, Supabase",
      uso: "Try it: press the button or the switches.",
    },
    {
      id: "agentes",
      etiqueta: "AI agents",
      titulo: "Models that use tools",
      texto: "I connect LLMs from OpenAI, Anthropic and Gemini to real actions, with permissions based on the risk of each one.",
      tecnologias: "Tool calling, MCP, Whisper, ONNX Runtime",
      uso: "Tap a tool, or the core to use them all.",
    },
    {
      id: "rust",
      etiqueta: "Rust desktop",
      titulo: "A fast engine on your own machine",
      texto: "I write native apps with local, offline voice. Mine has 39,000 lines of Rust and more than 400 tests.",
      tecnologias: "Rust, Tauri 2, TypeScript",
      uso: "Tap the gears to speed up the engine.",
    },
  ],
  novix: {
    titulo: "N.O.V.I.X",
    texto: "My AI voice assistant for Windows. I created it and I develop it myself, with an engine written in Rust.",
    invitacion: "Give it a command",
    ordenes: [
      { id: "musica", texto: "Novix, play some music", respuesta: "Playing your music" },
      { id: "agenda", texto: "What do I have today?", respuesta: "Dentist at 4" },
      { id: "saludo", texto: "Hi, Novix", respuesta: "I'm listening" },
    ],
    pasos: ["Listens", "Transcribes", "Decides", "Responds"],
    motores: ["ONNX Runtime", "Whisper", "LLM and MCP", "Neural voice"],
    demo: "This is the app's real orb. The answers here are examples. The app speaks Spanish.",
    datos: [
      ["Desktop", "39,000 lines of Rust and more than 400 tests, with Tauri 2 and TypeScript."],
      ["Offline voice", "Whisper transcribes, ONNX Runtime detects speech and a neural voice answers."],
      ["AI agent", "Tool calling, MCP and risk-based permissions, with models from OpenAI, Anthropic and Gemini."],
    ],
    descargar: "Download for Windows",
    web: "Visit the N.O.V.I.X site",
    privado: "The app is free. Its source code is private.",
    captura: "N.O.V.I.X home screen on Windows",
  },
  experiencia: {
    titulo: "Experience",
    nova: {
      empresa: "Nova Smart (PC Telecom)",
      cargo: "Jr. Full Stack Developer",
      fecha: "July 2026 – December 2026",
      resumen: "I built and maintained the company intranet: 138,000 lines of code and more than 1,500 commits of my own, 95% of the repository.",
      logros: [
        ["Role permissions", "Every module checks on the server who can see and change each piece of data."],
        ["Face attendance", "Attendance tracking with liveness detection (MediaPipe) and server-side verification."],
        ["Warehouse and settlement", "Tracking by serial number and IMEI, code scanning, digitally signed records and PDF and Excel reports."],
        ["Customer validation", "National ID and tax ID lookups through an external API while registering a sale."],
        ["Weekly releases", "New requirements every week and support for almost every department."],
        ["IT department", "I took part in creating the department inside the company."],
      ],
    },
    carrera: {
      titulo: "From 16.7 seconds to 27 milliseconds",
      texto: "It was a critical query in the fleet module. I fixed the functions behind its permissions (RLS) and added the missing indexes.",
      antes: "Before",
      despues: "After",
      boton: "Run the query",
      corriendo: "Running…",
      repetir: "Run it again",
      final: "623 times faster",
      nota: "Both bars run in real time.",
    },
    otros: [
      {
        empresa: "Lexia, AI legal assistant",
        cargo: "Jr. Data Engineer",
        fecha: "December 2024 – April 2025",
        texto: "I designed the PostgreSQL schema, the web scraping pipelines in Python and Node.js, and the dashboards in D3.js and Looker Studio.",
      },
      {
        empresa: "MyPersonnel, Hult Prize 2025",
        cargo: "Chief Technology Officer",
        fecha: "January 2025 – April 2025",
        texto: "I led the technical vision, the Figma prototype and the team's documentation in a global competition.",
      },
    ],
  },
  proyectos: {
    titulo: "Other projects",
    codigo: "View the code",
    lista: [
      {
        id: "jarvis",
        nombre: "J.A.R.V.I.S.",
        texto: "Voice assistant for Windows with local memory.",
        tecnologias: "Python, Groq, SQLite",
        imagen: "J.A.R.V.I.S. panel with the command log and system status",
      },
      {
        id: "xr",
        nombre: "XR Inmersión",
        texto: "Virtual reality room with precomputed lighting and sound that comes from its exact place.",
        tecnologias: "Unity 6, C#, OpenXR",
        imagen: "Virtual reality room with a bed, a shelf and warm light",
      },
    ],
  },
  stack: {
    titulo: "Stack",
    grupos: [
      ["Languages", es.stack.grupos[0][1]],
      ["Frontend", es.stack.grupos[1][1]],
      ["Backend", es.stack.grupos[2][1]],
      ["AI and data", es.stack.grupos[3][1]],
      ["Desktop and cloud", es.stack.grupos[4][1]],
    ],
  },
  sobre: {
    titulo: "About me",
    texto: "I'm a certified Programmer Analyst studying Software Engineering at Universidad Autónoma del Perú. I live in Lima, speak Spanish and basic English, and right now I'm focused on Rust and AI agents.",
    retrato: "Illustrated portrait of Jeremy Sánchez",
    certificaciones: "Certifications",
    ver: "View the certificate",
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
    mensaje: "Hi Jeremy, I saw your portfolio and I'd like to talk.",
  },
  pie: "Made by Jeremy Sánchez with Astro and three.js. The 3D adjusts its quality to your device.",
};

export const contenido = { es, en };
export const enlacesCertificados = certificados;
