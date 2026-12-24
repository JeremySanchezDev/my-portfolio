/* Todo el texto de la web, en español y en inglés. Las cifras salen del CV. */

export type Idioma = "es" | "en";

export const enlaces = {
  correo: "jeremy16312928@gmail.com",
  whatsapp: "51929081224",
  linkedin: "https://www.linkedin.com/in/jeremydevsoft/",
  linkedinCertificados: "https://www.linkedin.com/in/jeremydevsoft/details/certifications/",
  github: "https://github.com/JeremySanchezDev",
  novix: "https://jeremysanchezdev.github.io/novix-web/",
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
  nav: { novix: "N.O.V.I.X", experiencia: "Experiencia", certificados: "Certificados", stack: "Stack", contacto: "Contacto" },
  animacion: { pausar: "Pausar animación", seguir: "Reanudar animación" },
  portada: {
    rol: "Desarrollador Full Stack",
    frase: "Hago la interfaz, el servidor y la base de datos. También agentes de IA y software en Rust.",
    cv: "Descargar CV",
    contacto: "Contactar",
    uso: "Arrastra los objetos y suéltalos. Toca uno para ir a verlo.",
  },
  capas: [
    {
      id: "frontend",
      etiqueta: "Frontend",
      titulo: "Interfaces para trabajar todos los días",
      texto: "En Nova Smart construí una intranet de más de 25 módulos: ventas, almacén, flota y asistencia en un solo lugar.",
      tecnologias: "React, TypeScript, Next.js, Tailwind CSS",
      uso: "Pruébala: pulsa el botón o los interruptores.",
    },
    {
      id: "backend",
      etiqueta: "Backend y bases de datos",
      titulo: "Datos seguros y consultas rápidas",
      texto: "También hago el servidor: API, permisos por rol en cada módulo y PostgreSQL afinado. Una consulta crítica pasó de 16.7 segundos a 27 milisegundos.",
      tecnologias: "Node.js, PostgreSQL, Supabase, SQL Server, MongoDB",
      uso: "Toca la base de datos para lanzar una consulta.",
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
      { id: "proyectos", texto: "¿Qué viene después?", herramienta: "abrir_seccion()", respuesta: "Le enseño lo que está en desarrollo." },
      { id: "saludo", texto: "Hola", herramienta: "", respuesta: "Le escucho." },
    ],
    visibles: ["musica", "colores", "luces", "jeremy"],
    desconocida: "Esa no la sé hacer aquí. Pruebe con una de las de abajo.",
    campo: "Escribe una orden",
    ejemplo: "Enséñame sus certificados",
    enviar: "Enviar",
    callar: "Silenciar la voz",
    hablar: "Activar la voz",
    pasos: ["Escucha", "Transcribe", "Decide", "Responde"],
    motores: ["ONNX Runtime", "Whisper", "LLM y MCP", "Voz neuronal"],
    demo: "Es el orbe real de la app y controla esta página. Aquí entiende unas pocas órdenes; en Windows le hablas con normalidad.",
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
  /* Para añadir un proyecto: { nombre, estado, texto, enlace }. El enlace puede quedarse vacío. */
  proyectos: {
    titulo: "En desarrollo",
    texto: "Tengo proyectos pendientes en camino. Aparecerán aquí cuando se puedan probar.",
    objeto: "Romper el cubo para que se arme otra vez",
    ver: "Ver el proyecto",
    lista: [] as Proyecto[],
  },
  stack: {
    titulo: "Stack",
    destacados: [
      { id: "rust", nombre: "Rust", texto: "El motor de mi app de escritorio: 39 000 líneas y más de 400 pruebas.", con: "Tauri 2, Whisper, ONNX Runtime" },
      { id: "react", nombre: "React", texto: "La interfaz de una intranet de más de 25 módulos: ventas, almacén, flota y asistencia.", con: "TypeScript, Vite, Next.js" },
      { id: "supabase", nombre: "Supabase", texto: "Permisos por rol en cada módulo y consultas afinadas, de 16.7 segundos a 27 milisegundos.", con: "PostgreSQL, RLS, Node.js" },
      { id: "ia", nombre: "IA y LLM", texto: "Agentes que usan herramientas reales, con permisos según el riesgo de cada acción.", con: "OpenAI, Anthropic, Gemini, MCP" },
    ],
    grupos: [
      ["Lenguajes", ["TypeScript", "JavaScript", "Python", "SQL", "Java", "Kotlin", "C#"]],
      ["Frontend", ["Next.js", "Tailwind CSS", "Vite", "Zustand", "Zod", "D3.js", "Recharts"]],
      ["Backend", ["Node.js", "PostgreSQL", "SQL Server", "MongoDB", "REST APIs", "RBAC"]],
      ["IA y datos", ["MCP", "Whisper", "ONNX Runtime", "Power BI", "Looker Studio", "Web scraping"]],
      ["Escritorio y nube", ["Tauri", "AWS", "Vercel", "Git", "GitHub", "Postman", "Figma", "Scrum"]],
    ] as [string, string[]][],
  },
  sobre: {
    titulo: "Sobre mí",
    texto: "Soy desarrollador Full Stack y Analista Programador certificado, y estudio Ingeniería de Software en la Universidad Autónoma del Perú. Vivo en Lima, hablo español e inglés intermedio, y ahora mismo mi foco está en Rust y los agentes de IA.",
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
  nav: { novix: "N.O.V.I.X", experiencia: "Experience", certificados: "Certificates", stack: "Stack", contacto: "Contact" },
  animacion: { pausar: "Pause animation", seguir: "Resume animation" },
  portada: {
    rol: "Full Stack Developer",
    frase: "I build the interface, the server and the database. Also AI agents and software in Rust.",
    cv: "Download résumé",
    contacto: "Get in touch",
    uso: "Drag the objects and let go. Tap one to go to it.",
  },
  capas: [
    {
      id: "frontend",
      etiqueta: "Frontend",
      titulo: "Interfaces for everyday work",
      texto: "At Nova Smart I built an intranet with more than 25 modules: sales, warehouse, fleet and attendance in one place.",
      tecnologias: "React, TypeScript, Next.js, Tailwind CSS",
      uso: "Try it: press the button or the switches.",
    },
    {
      id: "backend",
      etiqueta: "Backend and databases",
      titulo: "Secure data and fast queries",
      texto: "I build the server too: APIs, role permissions in every module and tuned PostgreSQL. One critical query went from 16.7 seconds to 27 milliseconds.",
      tecnologias: "Node.js, PostgreSQL, Supabase, SQL Server, MongoDB",
      uso: "Tap the database to run a query.",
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
      { id: "proyectos", texto: "What comes next?", herramienta: "open_section()", respuesta: "Here is what's in development." },
      { id: "saludo", texto: "Hello", herramienta: "", respuesta: "I'm listening." },
    ],
    visibles: ["musica", "colores", "luces", "jeremy"],
    desconocida: "I can't do that one here. Try one of the options below.",
    campo: "Type a command",
    ejemplo: "Show me his certificates",
    enviar: "Send",
    callar: "Mute the voice",
    hablar: "Turn the voice on",
    pasos: ["Listens", "Transcribes", "Decides", "Responds"],
    motores: ["ONNX Runtime", "Whisper", "LLM and MCP", "Neural voice"],
    demo: "This is the app's real orb and it controls this page. Here it knows a few commands; on Windows you just talk to it. The app speaks Spanish.",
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
    titulo: "In development",
    texto: "I have more projects on the way. They will appear here once you can try them.",
    objeto: "Break the cube so it builds itself again",
    ver: "View the project",
    lista: [],
  },
  stack: {
    titulo: "Stack",
    destacados: [
      { id: "rust", nombre: "Rust", texto: "The engine of my desktop app: 39,000 lines and more than 400 tests.", con: "Tauri 2, Whisper, ONNX Runtime" },
      { id: "react", nombre: "React", texto: "The interface of an intranet with more than 25 modules: sales, warehouse, fleet and attendance.", con: "TypeScript, Vite, Next.js" },
      { id: "supabase", nombre: "Supabase", texto: "Role permissions in every module and tuned queries, from 16.7 seconds to 27 milliseconds.", con: "PostgreSQL, RLS, Node.js" },
      { id: "ia", nombre: "AI and LLMs", texto: "Agents that use real tools, with permissions based on the risk of each action.", con: "OpenAI, Anthropic, Gemini, MCP" },
    ],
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
    texto: "I'm a Full Stack developer and certified Programmer Analyst, studying Software Engineering at Universidad Autónoma del Perú. I live in Lima, speak Spanish and intermediate English, and right now I'm focused on Rust and AI agents.",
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
    mensaje: "Hi Jeremy, I saw your portfolio and I'd like to talk.",
  },
  pie: "Made by Jeremy Sánchez with Astro and three.js. The 3D adjusts its quality to your device.",
};

export const contenido = { es, en };
export const enlacesCertificados = certificados;
