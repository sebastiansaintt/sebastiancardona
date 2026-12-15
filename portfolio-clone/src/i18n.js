import { createI18n } from 'vue-i18n'
import previewCarInspection from './assets/preview.png'

const messages = {
  en: {
    name: 'Sebastián Cardona',
    fullName: 'SEBASTIAN JOSE CARDONA RAMIREZ',
    role: 'Full Stack Developer & AI Implementation',
    subtitle: 'Software Engineer | Full Stack Developer & AI Implementation',
    tagline: 'Software Engineer who builds full stack products and implements AI in them. I design and deploy complete systems: gathering requirements, modeling business rules and architecture, and building secure APIs, web/PWA interfaces, and deterministic AI agents ready for production with Docker.',
    bio: 'Full Stack Developer with hands-on AI implementation (LLMs, conversational agents, guardrails, and evaluations), Software Engineer. I design and deploy complete systems: secure APIs, offline-first web/PWA interfaces, real-time IoT pipelines, and deterministic AI agents ready for production with Docker.',
    statusBadge: 'Open to new opportunities',
    statusBadgeDetail: 'Available for Full Stack & AI roles',
    locationText: 'Santa Marta, Colombia · Remote & Relocation',
    email: 'scarrdona@gmail.com',
    copyEmail: 'Copy Email',
    emailCopied: 'Email copied to clipboard!',

    // Navigation & Command Palette keys
    navHome: 'Home',
    navAbout: 'About',
    navExperience: 'Experience & Education',
    navStack: 'Stack',
    navProjects: 'Projects',
    navActivity: 'Activity',
    navContact: 'Contact',
    techStackHeading: 'Tech Stack (By Layers)',
    layersCount: 'layers',
    openGithub: 'View Repository on GitHub',

    // Stack Layers
    layerLanguages: 'Languages',
    layerBackend: 'Backend & Data',
    layerFrontend: 'Frontend & Mobile',
    layerAI: 'AI & Automation',
    layerCloud: 'DevOps & Quality',
    layerData: 'Databases & Cache',
    layerQuality: 'Testing & Observability',

    catBackend: 'Backend & APIs',
    catData: 'Databases & Cache',
    catAuth: 'Security & Auth',
    catInfra: 'Cloud & DevOps',
    catAI: 'Frontend & Mobile',
    cmdTitle: 'Command Palette',
    cmdPlaceholder: 'Type a command or search...',
    cmdNoResults: 'No matching commands found.',
    cmdNavigation: 'Navigation',
    cmdActions: 'Quick Actions',
    cmdDownloadCV_EN: 'Download CV (English PDF)',
    cmdDownloadCV_ES: 'Download CV (Spanish PDF)',
    cmdCopyEmail: 'Copy Email (scarrdona@gmail.com)',
    cmdOpenGitHub: 'Open GitHub (@sebastiansaintt)',
    cmdOpenLinkedIn: 'Open LinkedIn',
    cmdSwitchLang: 'Switch Language (ES / EN)',
    cmdSelect: 'Select',
    cmdClose: 'Close',

    // About Section (Aligned directly with CV)
    aboutP1: 'Full Stack Developer & AI Implementation, Software Engineer. Beyond full stack development, I integrate AI into real products: LLMs (Gemini), conversational agents, deterministic guardrails, and automated evaluations. I design and deploy end-to-end systems: gathering requirements, modeling business rules and system architecture, and building secure APIs, web/PWA interfaces, and AI agents with deterministic control, ready for production with Docker.',
    aboutP2: 'Hands-on experience building multi-tenant conversational AI agents for WhatsApp with deterministic business gates and guardrails, offline-first PWAs with state machines and immutable audit logs, and real-time IoT telemetry pipelines over MQTT and WebSockets.',
    aboutP3: 'From August to November 2026 I worked as a Mobile Development Research Assistant at Universidad Antonio Nariño (UAN), teaching React Native and JavaScript in live coding sessions and reviewing interfaces using usability principles alongside clean, modular code.',

    // Technical Approach & Best Practices
    principlesTitle: 'Engineering & System Design',
    principlesP1: 'Requirements & architecture first: requirements elicitation, business-rule modeling, UML/architecture and security diagrams, and layered backends (domain, repositories, routers) backed by TDD with pytest.',
    principlesP2: 'Production-grade standards: deterministic AI guardrails and automated agent evaluations, JWT auth in httpOnly cookies with Argon2id, relational modeling with SQLAlchemy 2.0 & PostgreSQL, Redis, and reproducible Docker deployments.',

    // Experience Items (Direct from CV)
    experience: [
      {
        period: 'Aug 2026 — Nov 2026',
        title: 'Research Assistant, Mobile Development',
        company: 'Universidad Antonio Nariño (UAN)',
        companyUrl: 'https://www.uan.edu.co/',
        description: 'Taught React Native and JavaScript in live coding sessions to groups of 8 to 12 students. Reviewed user interfaces with usability principles (Apple HIG, Don Norman, Gestalt) and promoted clean, modular code.',
        technologies: ['React Native', 'JavaScript', 'Apple HIG', 'Don Norman', 'Gestalt', 'Clean Code']
      },
      {
        period: 'Feb 2022 — Jul 2026',
        title: 'B.S. in Software Engineering',
        company: 'Universidad Cooperativa de Colombia',
        companyUrl: 'https://www.ucc.edu.co/',
        description: 'Software Engineering degree in Santa Marta, Colombia. Focus on requirements engineering, business-rule modeling, system architecture, full-stack web/mobile development, IoT, and AI automation.',
        technologies: ['Software Engineering', 'System Design', 'UML', 'FastAPI', 'PostgreSQL', 'Docker']
      }
    ],

    viewResume: 'View Full Résumé',
    downloadCV: 'View CV',
    cvTitle: 'Résumé',

    // Projects (Direct from CV)
    projectsHeading: 'Featured Projects',
    viewGithub: 'GitHub',
    livePreview: 'Architecture & Details',
    watchDemo: 'Watch Demo',
    viewDemoVideo: 'Watch Video Demo',
    demoAvailable: 'Video Walkthrough Available',
    backToPortfolio: 'Back to Portfolio',
    projectOverview: 'Project Overview',
    systemCapabilities: 'System Architecture & Capabilities',
    interactiveChapters: 'Interactive Chapters & Highlights',
    jumpToChapter: 'Click to jump to this moment in video',
    demoComingSoonTitle: 'System Architecture & Repository Available',
    demoComingSoonDesc: 'Explore the project details below or inspect the source code and test suites on GitHub. You can also watch the interactive video walkthroughs of Maestro and VEYRA.',
    exploreOtherProjects: 'Other Projects',
    shareDemo: 'Share Project',
    demoLinkCopied: 'Project link copied to clipboard!',

    projects: [
      {
        id: 1,
        slug: 'maestro',
        hasDemo: true,
        demoBadge: 'WhatsApp AI Agent Demo',
        videoKey: 'maestro',
        videoOrientation: 'portrait',
        num: '01',
        badge: 'Multi-Tenant WhatsApp AI Sales Assistant',
        title: 'Maestro — Multi-Tenant AI Assistant for WhatsApp Sales',
        subtitle: 'Python · FastAPI · Gemini · Docker (2026)',
        description: 'Designed the architecture of a 24/7 bilingual (ES/EN) conversational agent for tourism agencies, featuring voice note transcription, human advisor handoff, and deterministic business gates & guardrails that anchor prices, policies, and payment details to the official catalog to prevent hallucinations and fraud.',
        bullet_points: [
          'Designed the architecture of a 24/7 (ES/EN) conversational agent for tourism agencies, with voice note transcription and seamless handoff to a human advisor.',
          'Implemented deterministic business gates and guardrails anchoring prices, policies, and payment details to the official catalog, preventing hallucinations and fraud.',
          'Multi-tenant isolation, message debouncer, metrics dashboard, and automated agent evaluations; built with TDD and use-case, architecture, and security diagrams.'
        ],
        github_link: 'https://github.com/sebastiansaintt/maestro',
        technologies: ['Python', 'FastAPI', 'Gemini', 'WhatsApp API', 'Guardrails', 'Docker', 'pytest'],
        preview: '/maestro.png',
        demoDescription: 'Product walkthrough of Maestro (Multi-Tenant WhatsApp AI Sales Assistant): 24/7 bilingual responses (ES/EN) with message debouncing and voice note transcription, deterministic pricing guardrails, payment receipt detection with automatic bot pause, metrics dashboard, and human handoff.',
        chapters: [
          { time: '00:00', seconds: 0, title: '24/7 Bilingual WhatsApp & Voice Notes', desc: 'Debounces consecutive messages in Spanish and transcribes English voice notes simultaneously.' },
          { time: '00:10', seconds: 10, title: 'Deterministic Guardrails & Auto-Pause', desc: 'Anchors official rates and payment details to the catalog, verifies receipts, and hands off to an advisor.' },
          { time: '00:21', seconds: 21, title: 'Multi-Tenant Metrics & Live Queue', desc: 'Tracks active conversations, qualified leads (5/5), and chats awaiting human handoff.' },
          { time: '00:29', seconds: 29, title: 'Auto-Filled Lead Sheet & 1-Click Close', desc: 'Advisor reviews the pre-filled reservation card and confirms directly on WhatsApp.' },
          { time: '00:38', seconds: 38, title: 'Key Impact & Summary', desc: '24/7 ES/EN coverage, deterministic catalog grounding, and reduced operational workload.' }
        ]
      },
      {
        id: 2,
        slug: 'car-inspection',
        hasDemo: true,
        demoBadge: 'Full PWA Walkthrough',
        videoKey: 'car-inspection',
        videoOrientation: 'landscape',
        num: '02',
        badge: 'Offline-First Vehicle Inspection PWA',
        title: 'VEYRA (car_checking) — Offline-First Vehicle Inspection PWA',
        subtitle: 'React · TypeScript · FastAPI · PostgreSQL · Redis · Docker (2026)',
        description: 'Digitalized a paper-based inspection form into a standardized workflow with a state machine, full traceability, and historical immutability via an audit log. Supports offline field operation (Service Worker, IndexedDB), automated Excel reports, and JWT auth in httpOnly cookies with Argon2id.',
        bullet_points: [
          'Digitalized a paper inspection format into a standardized workflow with a state machine, traceability, and historical immutability through an audit log.',
          'Offline operation (Service Worker, IndexedDB) for field technicians, with automated Excel report generation.',
          'Authentication with JWT in httpOnly cookies and Argon2id; layered backend (domain, repositories, routers) with SQLAlchemy 2.0, PostgreSQL 16, and Docker.'
        ],
        github_link: 'https://github.com/sebastiansaintt/car_checking',
        technologies: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy 2.0', 'PostgreSQL 16', 'Redis', 'PWA', 'Docker'],
        preview: previewCarInspection,
        demoDescription: 'In-depth walkthrough of VEYRA (car_checking): JWT authentication in httpOnly cookies with Argon2id, state-machine inspection workflow, offline-first PWA architecture, immutable audit log, and automated Excel reports.',
        chapters: [
          { time: '00:00', seconds: 0, title: 'JWT httpOnly Auth & Argon2id', desc: 'Secure login flow with JWT in httpOnly cookies, Argon2id hashing, and role permissions.' },
          { time: '00:45', seconds: 45, title: 'Fleet & Vehicle Record Lookup', desc: 'Real-time license plate lookup and record verification.' },
          { time: '01:30', seconds: 90, title: 'Standardized Workflow & State Machine', desc: 'Step-by-step inspection workflow with offline-first persistence.' },
          { time: '02:40', seconds: 160, title: 'Immutable Audit Log & Traceability', desc: 'Recording findings without overwriting prior historical inspection data.' },
          { time: '03:45', seconds: 225, title: 'Audit Trail & Excel Reports', desc: 'Reviewing audit history and automated Excel document generation.' }
        ]
      },
      {
        id: 3,
        slug: 'risk-follower',
        hasDemo: false,
        num: '03',
        badge: 'Real-Time IoT Monitoring',
        title: 'Risk Follower — Real-Time IoT Monitoring (CO₂, Temperature, Humidity)',
        subtitle: 'FastAPI · MQTT · PostgreSQL · WebSockets · Docker (2025)',
        description: 'Built a telemetry pipeline from ESP32 sensors via MQTT (HiveMQ) into PostgreSQL (Supabase), with a live WebSockets dashboard. Includes a REST API with JWT and roles (admin/operator/viewer), range validation, incident management, auditing, and health checks deployed with Docker on Render.',
        bullet_points: [
          'Built a telemetry pipeline from ESP32 sensors via MQTT (HiveMQ) to PostgreSQL (Supabase), with a live dashboard over WebSockets.',
          'REST API with JWT and role-based access (admin/operator/viewer), range validation, incident management, auditing, and health checks; deployed with Docker on Render.'
        ],
        github_link: 'https://github.com/realprodigium/risk_follower',
        technologies: ['FastAPI', 'MQTT', 'HiveMQ', 'PostgreSQL', 'Supabase', 'WebSockets', 'JWT', 'Docker', 'Render'],
        preview: '/co2bien.png'
      },
      {
        id: 4,
        slug: 'lawsim-pymes',
        hasDemo: false,
        num: '04',
        badge: 'Regulatory Simulation Platform',
        title: 'LawSim Pymes — Regulatory Simulation Platform',
        subtitle: 'FastAPI · Vue.js · OWL 2 / Protégé · SWRL · NLP · Redis (2025)',
        description: 'Preliminary legal compliance platform for Colombian SMEs, decoupling web business operations from legal reasoning and rules inference.',
        bullet_points: [
          'Structured modular services decoupling UI, query handling, and rule-based logic.',
          'Caching with Redis and secure JWT authentication for rapid query execution.'
        ],
        github_link: 'https://github.com/sebastiansaintt/WebDesign',
        technologies: ['FastAPI', 'Vue.js', 'Redis', 'JWT', 'REST APIs'],
        preview: '/lawsim.png'
      }
    ],

    // Activity
    githubActivityHeading: 'Activity',
    githubContributions: 'contributions in 2025–2026',
    githubLess: 'Less',
    githubMore: 'More',
    githubProfileLink: '@sebastiansaintt',

    // Footer
    footerColophon: 'Inspired by Brittany Chiang. Built with Vue 3, Vite, and Tailwind CSS.',
    copyright: '© 2026 Sebastián José Cardona Ramírez'
  },
  es: {
    name: 'Sebastián Cardona',
    fullName: 'SEBASTIAN JOSE CARDONA RAMIREZ',
    role: 'Full Stack Developer & Implementación de IA',
    subtitle: 'Ingeniero de Software | Full Stack Developer & Implementación de IA',
    tagline: 'Ingeniero de Software que construye productos full stack e implementa IA en ellos. Diseño y despliego sistemas completos: levanto requerimientos, modelo reglas de negocio y arquitectura, y construyo APIs seguras, interfaces web/PWA y agentes de IA con control determinista, listos para producción con Docker.',
    bio: 'Full Stack Developer con implementación de IA (LLMs, agentes conversacionales, guardrails y evaluaciones), Ingeniero de Software. Diseño y despliego sistemas completos: APIs seguras, interfaces web/PWA offline-first, pipelines IoT en tiempo real y agentes de IA con control determinista, listos para producción con Docker.',
    statusBadge: 'Disponible para nuevas oportunidades',
    statusBadgeDetail: 'Disponible para roles Full Stack e IA',
    locationText: 'Santa Marta, Colombia · Remoto y Relocalización',
    email: 'scarrdona@gmail.com',
    copyEmail: 'Copiar Correo',
    emailCopied: '¡Correo copiado al portapapeles!',

    // Navegación y Command Palette
    navHome: 'Inicio',
    navAbout: 'Perfil',
    navExperience: 'Experiencia y Formación',
    navStack: 'Stack',
    navProjects: 'Proyectos',
    navActivity: 'Actividad',
    navContact: 'Contacto',
    techStackHeading: 'Stack de Tecnologías (Por Capas)',
    layersCount: 'capas',
    openGithub: 'Ver Repositorio en GitHub',

    // Capas de Stack
    layerLanguages: 'Lenguajes',
    layerBackend: 'Backend y Datos',
    layerFrontend: 'Frontend y Móvil',
    layerAI: 'IA y Automatización',
    layerCloud: 'DevOps y Calidad',
    layerData: 'Bases de Datos & Caché',
    layerQuality: 'Testing & Observabilidad',

    catBackend: 'Backend & APIs',
    catData: 'Bases de Datos & Caché',
    catAuth: 'Seguridad y Autenticación',
    catInfra: 'Cloud & DevOps',
    catAI: 'Frontend & Móvil',
    cmdTitle: 'Paleta de Comandos',
    cmdPlaceholder: 'Escribe un comando o busca...',
    cmdNoResults: 'No se encontraron comandos.',
    cmdNavigation: 'Navegación',
    cmdActions: 'Acciones Rápidas',
    cmdDownloadCV_EN: 'Descargar CV (PDF Inglés)',
    cmdDownloadCV_ES: 'Descargar CV (PDF Español)',
    cmdCopyEmail: 'Copiar Correo (scarrdona@gmail.com)',
    cmdOpenGitHub: 'Abrir GitHub (@sebastiansaintt)',
    cmdOpenLinkedIn: 'Abrir LinkedIn',
    cmdSwitchLang: 'Cambiar Idioma (ES / EN)',
    cmdSelect: 'Seleccionar',
    cmdClose: 'Cerrar',

    // Sección Sobre Mí (Alineada exactamente con el CV)
    aboutP1: 'Full Stack Developer & Implementación de IA, Ingeniero de Software. Además del desarrollo full stack, integro IA en productos reales: LLMs (Gemini), agentes conversacionales, guardrails deterministas y evaluaciones automáticas. Diseño y despliego sistemas completos: levanto requerimientos, modelo reglas de negocio y arquitectura, y construyo APIs seguras, interfaces web/PWA y agentes de IA con control determinista, listos para producción con Docker.',
    aboutP2: 'Experiencia construyendo agentes conversacionales multi-tenant para WhatsApp con compuertas deterministas y guardrails, PWAs offline-first con máquina de estados y log de auditoría inmutable, y pipelines de telemetría IoT en tiempo real sobre MQTT y WebSockets.',
    aboutP3: 'De agosto a noviembre de 2026 me desempeñé como Auxiliar de Investigación en Desarrollo Móvil en la Universidad Antonio Nariño (UAN), enseñando React Native y JavaScript en sesiones de live coding y revisando interfaces con principios de usabilidad junto a código limpio y modular.',

    // Principios y Buenas Prácticas
    principlesTitle: 'Ingeniería y Diseño de Sistemas',
    principlesP1: 'Requerimientos y arquitectura primero: levantamiento de requerimientos, modelado de reglas de negocio, diagramas UML, de arquitectura y seguridad, y backends en capas (dominio, repositorios, routers) respaldados por TDD con pytest.',
    principlesP2: 'Estándares de producción: guardrails deterministas y evaluaciones automáticas de agentes, autenticación JWT en cookies httpOnly con Argon2id, modelado relacional con SQLAlchemy 2.0 y PostgreSQL, Redis y despliegues reproducibles con Docker.',

    // Experiencia y Formación (Alineadas textualmente con el CV)
    experience: [
      {
        period: 'Ago. 2026 — Nov. 2026',
        title: 'Auxiliar de Investigación, Desarrollo Móvil',
        company: 'Universidad Antonio Nariño (UAN)',
        companyUrl: 'https://www.uan.edu.co/',
        description: 'Enseñé React Native y JavaScript en sesiones de live coding a grupos de 8 a 12 estudiantes. Revisé interfaces con principios de usabilidad (Apple HIG, Don Norman, Gestalt) y promoví código limpio y modular.',
        technologies: ['React Native', 'JavaScript', 'Apple HIG', 'Don Norman', 'Gestalt', 'Código Limpio']
      },
      {
        period: 'Feb. 2022 — Jul. 2026',
        title: 'Ingeniería de Software',
        company: 'Universidad Cooperativa de Colombia',
        companyUrl: 'https://www.ucc.edu.co/',
        description: 'Formación profesional en Ingeniería de Software en Santa Marta, Colombia. Énfasis en levantamiento de requerimientos, reglas de negocio, diseño de sistemas, desarrollo full stack web/móvil, IoT y automatización con IA.',
        technologies: ['Ingeniería de Software', 'Diseño de Sistemas', 'UML', 'FastAPI', 'PostgreSQL', 'Docker']
      }
    ],

    viewResume: 'Ver CV Completo',
    downloadCV: 'Ver CV',
    cvTitle: 'Hoja de Vida',

    // Proyectos (Alineados textualmente con el CV)
    projectsHeading: 'Proyectos Destacados',
    viewGithub: 'GitHub',
    livePreview: 'Arquitectura y Detalles',
    watchDemo: 'Ver Demo',
    viewDemoVideo: 'Ver Video Demo',
    demoAvailable: 'Video Demo Disponible',
    backToPortfolio: 'Volver al Portafolio',
    projectOverview: 'Descripción General',
    systemCapabilities: 'Arquitectura y Capacidades',
    interactiveChapters: 'Capítulos Interactivos y Puntos Clave',
    jumpToChapter: 'Clic para saltar a este momento del video',
    demoComingSoonTitle: 'Arquitectura del Sistema y Repositorio Disponibles',
    demoComingSoonDesc: 'Explora abajo los detalles del proyecto o revisa el código fuente y las pruebas en GitHub. También puedes ver las demostraciones en video interactivas de Maestro y VEYRA.',
    exploreOtherProjects: 'Otros Proyectos',
    shareDemo: 'Compartir Proyecto',
    demoLinkCopied: '¡Enlace del proyecto copiado al portapapeles!',

    projects: [
      {
        id: 1,
        slug: 'maestro',
        hasDemo: true,
        demoBadge: 'Demo Agente IA WhatsApp',
        videoKey: 'maestro',
        videoOrientation: 'portrait',
        num: '01',
        badge: 'Asistente de IA Multi-Tenant para WhatsApp',
        title: 'Maestro — Asistente de IA multi-tenant para ventas por WhatsApp',
        subtitle: 'Python · FastAPI · Gemini · Docker (2026)',
        description: 'Diseñé la arquitectura de un agente conversacional 24/7 (ES/EN) para agencias de turismo, con transcripción de notas de voz, entrega a asesor humano y compuertas deterministas de negocio con guardrails que anclan precios, políticas y datos de pago al catálogo oficial, evitando alucinaciones y fraude.',
        bullet_points: [
          'Diseñé la arquitectura de un agente conversacional 24/7 (ES/EN) para agencias de turismo, con transcripción de notas de voz y entrega a asesor humano.',
          'Implementé compuertas deterministas de negocio y guardrails que anclan precios, políticas y datos de pago al catálogo oficial, evitando alucinaciones y fraude.',
          'Aislamiento multi-tenant, agrupador de mensajes (debouncer), panel de métricas y evaluaciones automáticas; desarrollo con TDD y diagramas de casos de uso, arquitectura y seguridad.'
        ],
        github_link: 'https://github.com/sebastiansaintt/maestro',
        technologies: ['Python', 'FastAPI', 'Gemini', 'WhatsApp API', 'Guardrails', 'Docker', 'pytest'],
        preview: '/maestro.png',
        demoDescription: 'Demostración de Maestro (Asistente de IA multi-tenant para ventas por WhatsApp): agente conversacional 24/7 bilingüe (ES/EN) con debouncer y transcripción de notas de voz, compuertas deterministas y guardrails de tarifas oficiales, detección de comprobantes, panel de métricas y entrega a asesor humano.',
        chapters: [
          { time: '00:00', seconds: 0, title: 'WhatsApp 24/7 Bilingüe y Notas de Voz', desc: 'Agrupa mensajes seguidos (debouncer) en español y transcribe notas de voz en inglés en simultáneo.' },
          { time: '00:10', seconds: 10, title: 'Guardrails Deterministas y Pausa Automática', desc: 'Ancla precios y datos de pago al catálogo oficial, verifica comprobantes y entrega a asesor humano.' },
          { time: '00:21', seconds: 21, title: 'Panel de Métricas y Cola Multi-Tenant', desc: 'Visualiza chats activos, clientes calificados (5/5) y conversaciones esperando asesor.' },
          { time: '00:29', seconds: 29, title: 'Ficha Lista y Cierre en un Clic', desc: 'El asesor abre la ficha completa y confirma la reserva directo al WhatsApp del cliente.' },
          { time: '00:38', seconds: 38, title: 'Resumen e Impacto Operativo', desc: 'Atención 24/7 ES/EN, control determinista sin alucinaciones y menor carga operativa.' }
        ]
      },
      {
        id: 2,
        slug: 'car-inspection',
        hasDemo: true,
        demoBadge: 'Recorrido Completo PWA',
        videoKey: 'car-inspection',
        videoOrientation: 'landscape',
        num: '02',
        badge: 'PWA de Inspección Vehicular Offline-First',
        title: 'VEYRA (car_checking) — PWA de inspección vehicular offline-first',
        subtitle: 'React · TypeScript · FastAPI · PostgreSQL · Redis · Docker (2026)',
        description: 'Digitalicé un formato de inspección en papel en un flujo estandarizado con máquina de estados, trazabilidad e inmutabilidad histórica mediante log de auditoría. Operación sin conexión (Service Worker, IndexedDB) para técnicos en campo, reportes automáticos en Excel y autenticación con JWT en cookies httpOnly y Argon2id.',
        bullet_points: [
          'Digitalicé un formato de inspección en papel en un flujo estandarizado con máquina de estados, trazabilidad e inmutabilidad histórica mediante log de auditoría.',
          'Operación sin conexión (Service Worker, IndexedDB) para técnicos en campo; reportes automáticos en Excel.',
          'Autenticación con JWT en cookies httpOnly y Argon2id; backend en capas (dominio, repositorios, routers) con SQLAlchemy 2.0, PostgreSQL 16 y Docker.'
        ],
        github_link: 'https://github.com/sebastiansaintt/car_checking',
        technologies: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy 2.0', 'PostgreSQL 16', 'Redis', 'PWA', 'Docker'],
        preview: previewCarInspection,
        demoDescription: 'Demostración de VEYRA (car_checking): autenticación con JWT en cookies httpOnly y Argon2id, flujo estandarizado con máquina de estados, arquitectura PWA offline-first, log de auditoría inmutable y reportes automáticos en Excel.',
        chapters: [
          { time: '00:00', seconds: 0, title: 'Autenticación JWT httpOnly y Argon2id', desc: 'Acceso seguro con cookies JWT httpOnly, Argon2id y permisos por rol.' },
          { time: '00:45', seconds: 45, title: 'Búsqueda de Placa y Vehículo', desc: 'Validación de placa colombiana y consulta de registro.' },
          { time: '01:30', seconds: 90, title: 'Flujo Estandarizado y Máquina de Estados', desc: 'Inspección técnica paso a paso con soporte offline-first.' },
          { time: '02:40', seconds: 160, title: 'Log de Auditoría Inmutable y Trazabilidad', desc: 'Registro de hallazgos sin sobrescribir inspecciones históricas.' },
          { time: '03:45', seconds: 225, title: 'Auditoría y Reportes Automáticos en Excel', desc: 'Revisión del log de auditoría y generación automática de reportes en Excel.' }
        ]
      },
      {
        id: 3,
        slug: 'risk-follower',
        hasDemo: false,
        num: '03',
        badge: 'Monitoreo IoT en Tiempo Real',
        title: 'Risk Follower — Monitoreo IoT en tiempo real (CO₂, temperatura, humedad)',
        subtitle: 'FastAPI · MQTT · PostgreSQL · WebSockets · Docker (2025)',
        description: 'Construí un pipeline de telemetría desde sensores ESP32 vía MQTT (HiveMQ) hacia PostgreSQL (Supabase), con dashboard en vivo por WebSockets. API REST con JWT y roles (admin/operador/visor), validación por rangos, gestión de incidentes, auditoría y health checks; desplegado con Docker en Render.',
        bullet_points: [
          'Construí un pipeline de telemetría desde sensores ESP32 vía MQTT (HiveMQ) hacia PostgreSQL (Supabase), con dashboard en vivo por WebSockets.',
          'API REST con JWT y roles (admin/operador/visor), validación por rangos, gestión de incidentes, auditoría y health checks; desplegado con Docker en Render.'
        ],
        github_link: 'https://github.com/realprodigium/risk_follower',
        technologies: ['FastAPI', 'MQTT', 'HiveMQ', 'PostgreSQL', 'Supabase', 'WebSockets', 'JWT', 'Docker', 'Render'],
        preview: '/co2bien.png'
      },
      {
        id: 4,
        slug: 'lawsim-pymes',
        hasDemo: false,
        num: '04',
        badge: 'Simulación Regulatoria',
        title: 'LawSim Pymes — Plataforma de Simulación Regulatoria',
        subtitle: 'FastAPI · Vue.js · OWL 2 / Protégé · SWRL · NLP · Redis (2025)',
        description: 'Plataforma de asesoría jurídica preliminar para PyMEs colombianas. Desacopla la lógica de negocio y las consultas web del motor de reglas e inferencia normativa.',
        bullet_points: [
          'Estructuración modular de servicios separando la interfaz de usuario, las consultas y el razonamiento lógico normativo.',
          'Caché con Redis y autenticación segura con JWT para consultas rápidas.'
        ],
        github_link: 'https://github.com/sebastiansaintt/WebDesign',
        technologies: ['FastAPI', 'Vue.js', 'Redis', 'JWT', 'APIs REST'],
        preview: '/lawsim.png'
      }
    ],

    // Actividad
    githubActivityHeading: 'Actividad',
    githubContributions: 'contribuciones en 2025–2026',
    githubLess: 'Menos',
    githubMore: 'Más',
    githubProfileLink: '@sebastiansaintt',

    // Pie
    footerColophon: 'Inspirado por Brittany Chiang. Construido con Vue 3, Vite y Tailwind CSS.',
    copyright: '© 2026 Sebastián José Cardona Ramírez'
  }
}

const userLang = typeof navigator !== 'undefined' ? (navigator.language || navigator.userLanguage) : 'es'
const defaultLocale = userLang && userLang.startsWith('es') ? 'es' : 'en'

const i18n = createI18n({
  legacy: false,
  locale: defaultLocale,
  fallbackLocale: 'en',
  messages,
})

export default i18n
