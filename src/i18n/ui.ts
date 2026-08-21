import SpainIcon from "@/components/icons/colored/SpainIcon.astro";
import USIcon from "@/components/icons/colored/USIcon.astro";
import type { Language } from "@/types/Language";

export const defaultLang = "es";

export const defaultLanguage: Language = {
  code: defaultLang,
  Icon: SpainIcon,
  title: "Español",
};

export const languages: Language[] = [
  defaultLanguage,
  {
    code: "en",
    Icon: USIcon,
    title: "English",
  },
];

export const ui = {
  en: {
    "site.title": "My Portfolio",
    "meta.title": "Jeremy Sánchez - Software Developer",
    "meta.description":
      "Jeremy Sánchez | Software Developer exploring full-stack, mobile, data, and cloud. Discover my real-world projects and constantly evolving skills.",
    "meta.og.title": "Jeremy Sánchez - Software Developer",
    "meta.og.description":
      "Exploring software without limits: from mobile & full-stack development to data & cloud. See my projects and how I adapt to any tech challenge.",
    "meta.og.site_name": "Jeremy Sánchez Portfolio",
    "nav.home": "Home",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",
    "home.intro": "Hello, I'm Jeremy",
    "home.roles": [
      "Programmer Analyst",
      "Jr Full Stack Dev",
      "Jr Data Analyst",
    ],
    "home.description": `
      <span class="text-accent font-semibold">Programmer Analyst</span> focused on software development and solving real-world problems efficiently. <br />
      Proficient in technologies like <span class="text-accent">TypeScript, React, Node.js, and Python</span>, integrating databases like <span class="text-accent">PostgreSQL, Supabase, and MongoDB</span> alongside data analytics and visualization. <br />
      Passionate about <span class="text-accent">best practices, security, and performance</span>, with the versatility to adapt and deliver value in <span class="text-accent font-semibold">any technological challenge</span>.
    `,
    "home.contact-me": "Contact me:",
    "home.download-cv": "Download My CV",
    "home.link-cv": "cv.pdf",
    "skills.title": "Tech Stack",
    "skills.description": `
      A collection of <span class="text-accent">software technologies</span> I've mastered,
      explored, or integrated into real-world solutions.
    `,
    "skills.categories.server": "Server-side",
    "skills.categories.client": "Client-side",
    "skills.categories.languages": "Languages",
    "skills.categories.databases": "Databases",
    "skills.categories.cloud": "Cloud & DevOps",
    "skills.categories.tools": "Tools & IDEs",
    "experience.title": "My Experience",

    "experience.lexia.title": "Data Engineer Jr",
    "experience.lexia.description": `
      Prepared and organized data for an <span class="text-accent">AI-powered legal assistant</span>. 
      Designed <span class="text-accent">PostgreSQL schemas (PL/SQL)</span> (tables, relationships, keys) and implemented <span class="text-accent">ETL pipelines</span> to facilitate data ingestion, cleaning, and visualization. 
      Loaded initial datasets and optimized the database for queries and reporting. 
      Created <span class="text-accent">interactive dashboards</span> in <span class="text-accent">Power BI & Looker Studio</span> connected to PostgreSQL, communicating clear visual insights to support decision-making. 
      Implemented <span class="text-accent">web scraping</span> with Python and Node.js for automatic extraction of public data, collaborating in a team under Scrum methodology with daily Google Meet meetings.
    `,
    "experience.lexia.date": "December 2024 – April 2025",

    "experience.hult.title": "CTO – MyPersonnel Project (Hult Prize 2025)",
    "experience.hult.description": `
      Led the technical component as CTO in a team for the global social entrepreneurship competition <span class="text-accent">Hult Prize 2025</span> (MyPersonnel project). 
      Defined the <span class="text-accent">technological vision</span> of the product, planned ideas, and designed a complete landing page prototype in <span class="text-accent">Figma</span>. 
      Participated in weekly meetings for ideation, decision-making, and document management in Google Drive; researched basic legal aspects of the business model.
    `,
    "experience.hult.date": "Concurrent with Lexia experience – 2025",

    "experience.novasmart.title": "Jr Full Stack Developer — Nova Smart Corporate Portal",
    "experience.novasmart.description": `
      Led the full-stack design and development of an enterprise intranet and ERP using <span class="text-accent">React 19</span>, <span class="text-accent">TypeScript</span>, and <span class="text-accent">Tailwind CSS</span> on the frontend, alongside <span class="text-accent">Supabase (PostgreSQL / PL/SQL)</span> for backend services and data architecture, while coordinating in parallel the development of a <span class="text-accent">mobile app version</span> (sharing the same database and business rules) and a <span class="text-accent">static corporate website</span>. 
      Built a modular platform that centralizes staff management through attendance tracking, interactive organizational charts, and a user self-service portal. 
      Additionally, automated operations and logistics workflows by optimizing warehouse inventory control, vehicle fleet tracking, and field installation management, while integrating the commercial area to handle clients, sales pipelines, and goal tracking. 
      To ensure security and operational insights, implemented Role-Based Access Control (<span class="text-accent">RBAC</span>), end-to-end internal audit trails, <span class="text-accent">interactive analytical dashboards</span>, and automated corporate report generation in <span class="text-accent">Excel and PDF</span> formats.
    `,
    "experience.novasmart.date": "2026 – Present",

    "projects.title": "Projects",
    "projects.description": `
      A selection of <span class="text-accent">my public projects</span> built with modern 
      <span class="text-accent">technologies</span>, featuring open-source code and cloud integrations.
    `,
    "projects.nova_smart.title": "Nova Smart Intranet",
    "projects.nova_smart.description":
      "Enterprise ecosystem with an ERP/intranet, web and mobile app; featuring real-time KPIs, logistics, fleet tracking, and RLS security.",

    "projects.portfolio.title": "Portfolio Website",
    "projects.portfolio.description":
      "Personal portfolio built with Astro and React, featuring English/Spanish i18n, dark/light mode, responsive UI, and GitHub Actions CI/CD.",
    "projects.sentinel.title": "Sentinel Detector — Deep Auditor",
    "projects.sentinel.description":
      "Cybersecurity auditor and CLI scanner for Windows. Combines heuristic analysis with AI to detect and clean malware and threats.",

    "projects.placeholder.title": "More Projects Coming Soon",
    "projects.placeholder.description":
      "Stay tuned, we're still building amazing stuff!",
    "projects.button.demo": "Visit",
    "projects.button.code": "Code",
    "projects.button.npm": "NPM Package",
    "projects.button.visit": "Visit Site",
    "about.title": `
      I build <span class="text-accent">solutions</span> that
      <span class="text-accent">scale</span>,
      <span class="text-accent">connect</span>, and
      <span class="text-accent">make an impact</span>.
    `,
    "about.who.title-1": "Who I Am?",
    "about.who.description-1": `
      <span class="text-accent">Programmer Analyst</span> passionate about creating useful software that solves real problems and generates value, with the versatility to adapt and contribute across any branch of software development.
    `,
    "about.who.title-2": "My Approach",
    "about.who.description-2": `
      I combine strong analytical fundamentals with modern software practices: <span class="text-accent">clean code</span>, <span class="text-accent">solid architecture</span>, and <span class="text-accent">collaborative teamwork</span>. I adapt quickly to technical challenges ranging from database modeling and backend systems to interactive web applications.
    `,
    "about.personal.name": "Name",
    "about.personal.place": "Place of Birth",
    "about.personal.education": "Education",
    "about.timeline.foundation.title": "Foundation: Technical Training",
    "about.timeline.foundation.desc": `
      <span class="font-medium text-accent">Programmer Analyst Background</span>. Solid foundation in software engineering, algorithmic logic, relational databases, and analytical thinking to tackle any technological project.
    `,

    "about.timeline.transition.title": "First Practical Steps",
    "about.timeline.transition.desc": `
      Rapid transition to industry practice: building data pipelines (web scraping), data modeling, UI/UX prototyping, and agile team collaboration.
    `,

    "about.timeline.growth.title": "Growth: Simultaneous Experience and Leadership",
    "about.timeline.growth.desc": `
      Simultaneously worked as a <span class="text-accent">Data Engineer Jr</span> designing PostgreSQL schemas & analytics for a legal assistant, and as <span class="text-accent">CTO</span> at Hult Prize 2025 leading technical architecture and prototyping.
    `,

    "about.timeline.focus.title": "Current Focus: Enterprise Systems & Full Stack",
    "about.timeline.focus.desc": `
      Building modern enterprise platforms and intranets with <span class="text-accent">React 19, TypeScript, and Supabase</span>, integrating granular RBAC security, database performance tuning, and operational workflows.
    `,

    "about.closing": `
      Rather than limiting myself to a single role, I am motivated to <span class="font-semibold text-accent">learn continuously</span> and <span class="font-semibold text-accent">build practical, scalable solutions</span> that adapt to any need, technology, and context.
    `,

    "contact.title": "Contact Me!",
    "contact.subtitle": `<span class="text-accent">Open to Work</span> — Let's Build Together`,

    "contact.github.title": "GitHub",
    "contact.github.description": "Explore my code & projects",
    "contact.github.url": "https://github.com/JeremySanchezDev",

    "contact.linkedin.title": "LinkedIn",
    "contact.linkedin.description": "Connect with me professionally",
    "contact.linkedin.url": "https://www.linkedin.com/in/jeremydevsoft/",

    "contact.whatsapp.title": "WhatsApp",
    "contact.whatsapp.description": "Message me directly via WhatsApp",
    "contact.whatsapp.url":
      "https://wa.me/51995744659?text=Hi%20Jeremy%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20talk%20to%20you.",

    "contact.email.title": "Email",
    "contact.email.description": "Send me an email to start a conversation",
    "contact.email.url":
      "mailto:jeremy16312928@gmail.com?subject=Hi%20Jeremy%20-%20Portfolio&body=Hi%20Jeremy%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20talk%20to%20you.",

    "contact.form.title": "Send Me a Message",
    "contact.form.name.label": "Name",
    "contact.form.name.placeholder": "Your Name",
    "contact.form.email.label": "Email",
    "contact.form.email.placeholder": "Your Email",
    "contact.form.message.label": "Message",
    "contact.form.message.placeholder": "Your Message",
    "contact.form.submit": "Send Message",
    "contact.form.sending": "Sending...",
    "contact.form.success": "Message sent successfully!",
    "contact.form.error": "Something went wrong. Please try again.",

    "footer.description":
      "Programmer Analyst & Jr Full Stack Dev | Building scalable, high-impact software solutions",
    "footer.copyright": "Jeremy Sánchez. All rights reserved.",
  },
  es: {
    "meta.title": "Jeremy Sánchez - Desarrollador de Software",
    "meta.description":
      "Jeremy Sánchez | Desarrollador de Software explorando full-stack, móvil, data y cloud. Descubre mis proyectos reales y habilidades en constante evolución.",
    "meta.og.title": "Jeremy Sánchez - Desarrollador de Software",
    "meta.og.description":
      "Explorando el software sin límites: desde desarrollo móvil y full-stack hasta data y cloud. Mira mis proyectos y cómo me adapto a cualquier reto tecnológico.",
    "meta.og.site_name": "Portafolio de Jeremy Sánchez",
    "site.title": "Mi Portafolio",
    "nav.home": "Inicio",
    "nav.skills": "Habilidades",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.about": "Sobre mí",
    "nav.contact": "Contacto",
    "home.intro": "Hola, soy Jeremy",
    "home.roles": [
      "Analista Programador",
      "Dev Full Stack Jr",
      "Analista de Datos Jr",
    ],
    "home.description": `
      <span class="text-accent font-semibold">Analista Programador</span> enfocado en el desarrollo de software y la resolución eficiente de problemas reales. <br />
      Domino tecnologías como <span class="text-accent">TypeScript, React, Node.js y Python</span>, integrando bases de datos como <span class="text-accent">PostgreSQL, Supabase y MongoDB</span> junto a analítica y visualización de datos. <br />
      Apasionado por las <span class="text-accent">buenas prácticas, seguridad y rendimiento</span>, con la versatilidad para adaptarme y aportar valor en <span class="text-accent font-semibold">cualquier reto tecnológico</span>.
    `,
    "home.contact-me": "Contáctame:",
    "home.download-cv": "Descarga mi CV",
    "home.link-cv": "cv-spanish.pdf",
    "skills.title": "Stack Tecnológico",
    "skills.description": `
      Una colección de <span class="text-accent">tecnologías de software</span> que he
      dominado, explorado o integrado en soluciones del mundo real.
    `,
    "skills.categories.server": "Server-side",
    "skills.categories.client": "Client-side",
    "skills.categories.languages": "Lenguajes",
    "skills.categories.databases": "Bases de datos",
    "skills.categories.cloud": "Cloud & DevOps",
    "skills.categories.tools": "Herramientas e IDEs",
    "experience.title": "Mi Experiencia",

    "experience.lexia.title": "Data Engineer Jr",
    "experience.lexia.description": `
      Preparé y organicé datos para un <span class="text-accent">asistente legal potenciado con IA</span>. 
      Diseñé <span class="text-accent">schemas en PostgreSQL (PL/SQL)</span> (tablas, relaciones, claves) e implementé procesos de <span class="text-accent">ETL</span> para facilitar la ingesta, limpieza y visualización posterior. 
      Cargué datasets iniciales y optimicé la base de datos para consultas analíticas. 
      Creé <span class="text-accent">dashboards interactivos</span> en <span class="text-accent">Power BI y Looker Studio</span> conectados a PostgreSQL, comunicando métricas clave para apoyar la toma de decisiones. 
      Implementé <span class="text-accent">web scraping</span> con Python y Node.js para extracción automática de datos públicos, colaborando en equipo bajo metodología Scrum con reuniones diarias por Google Meet.
    `,
    "experience.lexia.date": "Diciembre 2024 – Abril 2025",

    "experience.hult.title": "CTO – Proyecto MyPersonnel (Hult Prize 2025)",
    "experience.hult.description": `
      Lideré el componente técnico como CTO en equipo para la competencia global de emprendimiento social <span class="text-accent">Hult Prize 2025</span> (proyecto MyPersonnel). 
      Definí la <span class="text-accent">visión tecnológica</span> del producto, planifiqué ideas y diseñé prototipo completo de landing page en <span class="text-accent">Figma</span>. 
      Participé en reuniones semanales para ideación, toma de decisiones y gestión de documentos en Google Drive; investigué aspectos legales básicos del modelo de negocio.
    `,
    "experience.hult.date": "Simultáneo a experiencia en Lexia – 2025",

    "experience.novasmart.title": "Programador Full Stack Jr — Portal Corporativo Nova Smart",
    "experience.novasmart.description": `
      Lideré el diseño y desarrollo full-stack de una intranet y ERP empresarial utilizando <span class="text-accent">React 19</span>, <span class="text-accent">TypeScript</span> y <span class="text-accent">Tailwind CSS</span> en el frontend, junto a <span class="text-accent">Supabase (PostgreSQL / PL/SQL)</span> para la arquitectura de datos y backend, coordinando en paralelo el desarrollo de una <span class="text-accent">versión móvil</span> (compartiendo la misma base de datos y reglas de negocio) y una <span class="text-accent">web estática institucional</span>. 
      Desarrollé una plataforma modular que unifica la gestión de colaboradores mediante el registro de asistencias, organigramas interactivos y un portal de autoservicio para el usuario. 
      Asimismo, automaticé los flujos de operaciones y logística optimizando el control de inventarios en almacén, el seguimiento de la flota vehicular y la coordinación de instalaciones técnicas en campo, integrando a su vez el área comercial para el seguimiento de clientes, ventas y cumplimiento de metas. 
      Para garantizar la seguridad y el análisis operativo, implementé control de accesos basado en roles (<span class="text-accent">RBAC</span>), trazabilidad completa por auditoría interna, <span class="text-accent">dashboards analíticos interactivos</span> y módulos de exportación automatizada de reportes corporativos en <span class="text-accent">Excel y PDF</span>.
    `,
    "experience.novasmart.date": "2026 – Presente",

    "projects.title": "Proyectos",
    "projects.description": `
      Una selección de <span class="text-accent">mis proyectos públicos</span> desarrollados con 
      <span class="text-accent">tecnologías modernas</span>, con código open-source e integraciones en la nube.
    `,
    "projects.nova_smart.title": "Nova Smart Intranet",
    "projects.nova_smart.description":
      "Ecosistema con portal ERP/Intranet, web y app móvil; dashboards de KPIs, control de almacén, flota vehicular y seguridad RLS.",

    "projects.portfolio.title": "Mi Portafolio",
    "projects.portfolio.description":
      "Portafolio personal con Astro y React, soporte i18n inglés/español, modo oscuro/claro, diseño responsive y CI/CD con GitHub Actions.",

    "projects.sentinel.title": "Sentinel Detector — Deep Auditor",
    "projects.sentinel.description":
      "Auditor y escáner de ciberseguridad CLI para Windows. Integra análisis heurístico con IA para detectar y limpiar malware y amenazas.",

    "projects.placeholder.title": "Más proyectos próximamente",
    "projects.placeholder.description":
      "Estate atento, seguimos construyendo cosas increíbles.",
    "projects.button.demo": "Visitar",
    "projects.button.code": "Código",
    "projects.button.npm": "Paquete NPM",
    "projects.button.visit": "Visitar Sitio",
    "about.title": `
      Construyo <span class="text-accent">soluciones</span> que
      <span class="text-accent">escalan</span>,
      <span class="text-accent">conectan</span> y
      <span class="text-accent">generan impacto</span>.
    `,
    "about.who.title-1": "¿Quién soy?",
    "about.who.description-1": `
      <span class="text-accent">Analista Programador</span> apasionado por crear soluciones tecnológicas útiles que resuelvan problemas reales y generen valor, con la versatilidad de adaptarme y construir en cualquier rama del desarrollo de software.
    `,

    "about.who.title-2": "Mi enfoque",
    "about.who.description-2": `
      Combino una sólida base analítica con ingeniería de software moderna: <span class="text-accent">código limpio</span>, <span class="text-accent">arquitectura escalable</span> y <span class="text-accent">trabajo colaborativo</span>. Me adapto rápidamente a desafíos técnicos diversos, desde el diseño y seguridad de bases de datos hasta sistemas web interactivos.
    `,

    "about.personal.name": "Nombre",
    "about.personal.place": "Lugar de nacimiento",
    "about.personal.education": "Educación",

    "about.timeline.foundation.title": "Base: Formación Técnica",
    "about.timeline.foundation.desc": `
      <span class="font-medium text-accent">Formación como Analista Programador</span>. Bases sólidas en ingeniería de software, lógica algorítmica, bases de datos relacionales y pensamiento estructurado para abordar cualquier proyecto tecnológico.
    `,

    "about.timeline.transition.title": "Primeros pasos prácticos",
    "about.timeline.transition.desc": `
      Transición ágil al entorno profesional: desarrollo de extracción de datos (web scraping), modelado de datos, prototipado UI/UX y creación de soluciones funcionales en equipo bajo metodologías ágiles.
    `,

    "about.timeline.growth.title": "Crecimiento: Experiencia simultánea y liderazgo",
    "about.timeline.growth.desc": `
      Trabajé simultáneamente como <span class="text-accent">Data Engineer Jr</span> diseñando esquemas y analítica en PostgreSQL para un asistente legal, y como <span class="text-accent">CTO</span> en Hult Prize 2025 liderando la arquitectura y prototipado técnico.
    `,

    "about.timeline.focus.title": "Enfoque actual: Sistemas Empresariales & Full Stack",
    "about.timeline.focus.desc": `
      Desarrollo activo de plataformas empresariales e intranets con <span class="text-accent">React 19, TypeScript y Supabase</span>, integrando seguridad granular (RBAC), optimización de rendimiento y módulos de gestión operativa integral.
    `,

    "about.closing": `
      Más que limitarme a una sola área, me motiva <span class="font-semibold text-accent">aprender continuamente</span> y <span class="font-semibold text-accent">construir soluciones prácticas y escalables</span> que se adapten a cada necesidad, tecnología y contexto.
    `,

    "contact.title": "¡Contáctame!",
    "contact.subtitle": `<span class="text-accent">Disponible para trabajar</span> — Construyamos juntos`,

    "contact.github.title": "GitHub",
    "contact.github.description": "Explora mi código y proyectos",
    "contact.github.url": "https://github.com/JeremySanchezDev",

    "contact.linkedin.title": "LinkedIn",
    "contact.linkedin.description": "Conéctate conmigo profesionalmente",
    "contact.linkedin.url": "https://www.linkedin.com/in/jeremydevsoft/",

    "contact.whatsapp.title": "WhatsApp",
    "contact.whatsapp.description": "Envíame un mensaje directo por WhatsApp",
    "contact.whatsapp.url":
      "https://wa.me/51995744659?text=Hola%20Jeremy%2C%20vi%20tu%20portafolio%20y%20me%20gustaría%20hablar%20contigo.",

    "contact.email.title": "Correo",
    "contact.email.description":
      "Envíame un correo para iniciar una conversación",
    "contact.email.url":
      "mailto:jeremy16312928@gmail.com?subject=Hola%20Jeremy%20-%20Portafolio&body=Hola%20Jeremy%2C%20vi%20tu%20portafolio%20y%20me%20gustaría%20hablar%20contigo.",

    "contact.form.title": "Envíame un mensaje",
    "contact.form.name.label": "Nombre",
    "contact.form.name.placeholder": "Tu nombre",
    "contact.form.email.label": "Correo",
    "contact.form.email.placeholder": "Tu correo electrónico",
    "contact.form.message.label": "Mensaje",
    "contact.form.message.placeholder": "Tu mensaje",
    "contact.form.submit": "Enviar mensaje",
    "contact.form.sending": "Enviando...",
    "contact.form.success": "¡Mensaje enviado con éxito!",
    "contact.form.error": "Algo salió mal. Por favor, inténtalo de nuevo.",

    "footer.description":
      "Analista Programador & Dev Full Stack Jr | Creando soluciones de software escalables y de alto impacto",
    "footer.copyright": "Jeremy Sánchez. Todos los derechos reservados.",
  },
} as const;
