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

interface Empleo {
  corto: string;
  cuando: string;
  empresa: string;
  cargo: string;
  fecha: string;
  resumen: string[];
  cifras: [string, string][];
  grande: [titulo: string, texto: string, escena: string] | null;
  fotos: [corto: string, titulo: string, texto: string, escena: string][];
}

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
    sobre: "Hago la interfaz, el servidor y la base de datos, y ahora mi foco está en Rust y los agentes de IA. Soy Analista Programador certificado, estudio Ingeniería de Software en la Universidad Autónoma del Perú y vivo en Lima. Hablo español e inglés intermedio.",
    cv: "Descargar CV",
    contacto: "Contactar",
    uso: "Arrastra los objetos y suéltalos. Toca uno para ir a verlo.",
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
    pasar: "Pasar la página",
    tapa: "Mi álbum de trabajo",
    evento: "Evento",
    fotos: "Lo que hice en",
    empleos: [
      {
        corto: "Nova Smart",
        cuando: "Jul – Dic 2026",
        empresa: "Nova Smart (PC Telecom)",
        cargo: "Programador Full Stack Jr.",
        fecha: "Julio 2026 – Diciembre 2026",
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
        grande: null,
        fotos: [
          ["Flota", "De 16.7 segundos a 27 milisegundos", "La pantalla de gastos de los vehículos tardaba tanto que llegaba a fallar. Descubrí que los permisos se comprobaban fila por fila, lo corregí y añadí los índices que faltaban. El módulo también avisa cuando vence un documento o toca un mantenimiento.", "flota"],
          ["Almacén", "Saber dónde está cada equipo", "Cada router, decodificador o celular se sigue por su serie o IMEI desde que entra al almacén hasta que lo recibe un técnico. Los códigos se leen con la cámara, las entregas se firman en pantalla y cada movimiento queda guardado.", "almacen"],
          ["Auditorías", "Inventarios que cuadran", "El auditor revisa lo que cada persona tiene a su cargo y explica cada diferencia. Mientras la auditoría sigue abierta, esa persona no puede recibir más material. Al cerrar firman los dos y sale el acta en PDF.", "auditoria"],
          ["Asistencia", "Marcar con la cara, no con una foto", "El trabajador marca frente a la cámara y el sistema le pide gestos al azar, como parpadear o girar la cabeza, para confirmar que es una persona real. La hora la pone el servidor, así que nadie puede cambiarla.", "rostro"],
          ["Ventas", "Del cliente a la instalación", "El asesor escribe el DNI o el RUC y los datos del cliente se rellenan solos. Señala en el mapa dónde será la instalación y, en la misma intranet, se asigna el técnico que la hará.", "clientes"],
          ["Permisos", "Cada quien ve solo lo suyo", "Los permisos se ajustan persona por persona y los aplica la propia base de datos, con más de 320 reglas. Así, ocultar un botón en la pantalla nunca es la única protección.", "permisos"],
        ],
      },
      {
        corto: "Lexia",
        cuando: "Dic 2024 – Abr 2025",
        empresa: "Lexia, asistente legal con IA",
        cargo: "Data Engineer Jr.",
        fecha: "Diciembre 2024 – Abril 2025, remoto",
        resumen: [
          "Me encargué de los datos del producto: recogerlos, ordenarlos y convertirlos en gráficos para el equipo. Trabajábamos por sprints, con entregas en cada uno.",
        ],
        cifras: [],
        grande: ["Paneles del producto", "Conectados a la base de datos, mostraban de dónde llegaban los usuarios, el tráfico y las conversiones.", "graficas"],
        fotos: [
          ["Datos", "Una base de datos ordenada", "Diseñé las tablas y sus relaciones, y cargué los primeros datos. Con eso el equipo pudo preparar los gráficos sin esperar a los datos reales.", "esquema"],
          ["Captura", "Datos que llegan solos", "Programé procesos que recogían información pública de la web de forma automática, para no tener que copiarla a mano.", "scraping"],
          ["Gráficos", "Entender un cambio de un vistazo", "Hice gráficos interactivos, con barras animadas y líneas que se mueven con los datos, para que el equipo decidiera con información clara.", "lineas"],
        ],
      },
      {
        // No es un empleo: es una competencia, y en el álbum lleva su propia página de evento.
        corto: "Hult Prize",
        cuando: "Evento 2025",
        empresa: "Hult Prize 2025",
        cargo: "Chief Technology Officer",
        fecha: "Enero 2025 – Abril 2025",
        resumen: ["Competencia global de emprendimiento social. Fui el responsable técnico de MyPersonnel, el proyecto de mi equipo, mientras trabajaba en Lexia."],
        cifras: [],
        grande: null,
        fotos: [
          ["Rumbo", "Decidir qué construir", "Nos reuníamos entre semana para proponer ideas y compararlas. Yo definía la visión técnica: qué producto queríamos y cómo debía funcionar.", "rumbo"],
          ["Prototipo", "Una web que ya se podía recorrer", "Diseñé el prototipo completo de la página de presentación: los bocetos, la interfaz y el recorrido de cada usuario.", "prototipo"],
          ["Negocio", "Documentos y parte legal", "Llevé la documentación del equipo e investigué los aspectos legales básicos del modelo de negocio.", "documento"],
        ],
      },
    ] as Empleo[],
    carrera: { antes: "Antes", despues: "Después", repetir: "Repetir la carrera" },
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
    texto: "Pulsa las teclas. Las cuatro grandes son mi foco.",
    pulsar: "Pulsar la siguiente tecla del teclado",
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
    sobre: "I build the interface, the server and the database, and right now I'm focused on Rust and AI agents. I'm a certified Programmer Analyst, I study Software Engineering at Universidad Autónoma del Perú and I live in Lima. I speak Spanish and intermediate English.",
    cv: "Download résumé",
    contacto: "Get in touch",
    uso: "Drag the objects and let go. Tap one to go to it.",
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
    pasar: "Turn the page",
    tapa: "My work album",
    evento: "Event",
    fotos: "What I did at",
    empleos: [
      {
        corto: "Nova Smart",
        cuando: "Jul – Dec 2026",
        empresa: "Nova Smart (PC Telecom)",
        cargo: "Jr. Full Stack Developer",
        fecha: "July 2026 – December 2026",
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
        grande: null,
        fotos: [
          ["Fleet", "From 16.7 seconds to 27 milliseconds", "The vehicle expenses screen was so slow that it sometimes failed. I found that permissions were being checked row by row, fixed it and added the missing indexes. The module also warns when a document expires or a service is due.", "flota"],
          ["Warehouse", "Knowing where every device is", "Each router, set-top box or phone is tracked by serial number or IMEI from the moment it arrives until a technician receives it. Codes are read with the camera, handovers are signed on screen and every movement is saved.", "almacen"],
          ["Audits", "Stock counts that add up", "The auditor checks what each person is responsible for and explains every difference. While the audit is open, that person can't receive more material. At the end both sign and the report comes out as a PDF.", "auditoria"],
          ["Attendance", "Clock in with your face, not a photo", "Workers clock in on camera and the system asks for random gestures, such as blinking or turning the head, to confirm it is a real person. The server sets the time, so nobody can change it.", "rostro"],
          ["Sales", "From the customer to the installation", "The agent types an ID or tax number and the customer's details fill in by themselves. They mark the installation on the map and, in the same intranet, a technician is assigned to it.", "clientes"],
          ["Access", "Everyone sees only their part", "Permissions are set person by person and enforced by the database itself, with more than 320 rules. Hiding a button on screen is never the only protection.", "permisos"],
        ],
      },
      {
        corto: "Lexia",
        cuando: "Dec 2024 – Apr 2025",
        empresa: "Lexia, AI legal assistant",
        cargo: "Jr. Data Engineer",
        fecha: "December 2024 – April 2025, remote",
        resumen: ["I was in charge of the product's data: collecting it, organizing it and turning it into charts for the team. We worked in sprints, with deliveries in each one."],
        cifras: [],
        grande: ["Product dashboards", "Connected to the database, they showed where users came from, the traffic and the conversions.", "graficas"],
        fotos: [
          ["Data", "A well-organized database", "I designed the tables and their relationships, and loaded the first data. That let the team prepare the charts without waiting for the real data.", "esquema"],
          ["Collection", "Data that arrives by itself", "I wrote processes that collected public information from the web automatically, so nobody had to copy it by hand.", "scraping"],
          ["Charts", "Spot a change at a glance", "I made interactive charts, with animated bars and lines that move with the data, so the team could decide with clear information.", "lineas"],
        ],
      },
      {
        corto: "Hult Prize",
        cuando: "2025 event",
        empresa: "Hult Prize 2025",
        cargo: "Chief Technology Officer",
        fecha: "January 2025 – April 2025",
        resumen: ["A global social entrepreneurship competition. I was the technical lead of MyPersonnel, my team's project, while I was working at Lexia."],
        cifras: [],
        grande: null,
        fotos: [
          ["Direction", "Deciding what to build", "We met during the week to pitch ideas and compare them. I set the technical vision: which product we wanted and how it should work.", "rumbo"],
          ["Prototype", "A site you could already walk through", "I designed the full prototype of the landing page: the sketches, the interface and the path each user follows.", "prototipo"],
          ["Business", "Paperwork and legal basics", "I kept the team's documentation and researched the basic legal side of the business model.", "documento"],
        ],
      },
    ],
    carrera: { antes: "Before", despues: "After", repetir: "Run the race again" },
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
    texto: "Press the keys. The four big ones are my focus.",
    pulsar: "Press the next key on the keyboard",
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
    mensaje: "Hi Jeremy, I saw your portfolio and I'd like to talk.",
  },
  pie: "Made by Jeremy Sánchez with Astro and three.js. The 3D adjusts its quality to your device.",
};

export const contenido = { es, en };
export const enlacesCertificados = certificados;
