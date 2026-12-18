export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  shortDescription: string;
  problem: string;
  solution: string;
  role: string;
  tech: string[];
  result: string;
  demo?: string;
  github?: string;
  accent: 'primary' | 'accent' | 'warning';
  featured?: boolean;
  badge?: string;
  demoLabel?: string;
}

export const projects: Project[] = [
  {
    id: 'rag-assistant',
    number: '01',
    title: 'RAG Assistant',
    category: 'IA Generativa · RAG',
    year: '2026',
    shortDescription:
      'Asistente inteligente con arquitectura RAG desplegado en producción para recuperar información contextual y responder en base a documentos propios.',
    problem:
      'Los modelos de lenguaje tradicionales pueden responder sin contexto documental verificable. Se necesitaba consultar información específica y fundamentar cada respuesta en una base de conocimiento.',
    solution:
      'Desarrollo y despliegue de un asistente con pipeline RAG que integra embeddings, búsqueda semántica vectorial y generación de respuestas contextualizadas mediante LLMs.',
    role: 'AI Engineering · Desarrollo Python',
    tech: ['Python', 'RAG', 'LLMs', 'Embeddings', 'Vector Search', 'Streamlit'],
    result:
      'Aplicación de IA desplegada y operativa que demuestra recuperación semántica y generación trazable en tiempo real.',
    demo: 'https://rag-assistant-portafolio-n3trk9qdbtlkcnlpr4xzqv.streamlit.app/',
    demoLabel: 'Probar demo',
    badge: 'Demo en vivo',
    accent: 'primary',
    featured: true,
  },
  {
    id: 'sistema-rendiciones-primar',
    number: '02',
    title: 'Sistema de Rendiciones — Primar S.A.',
    category: 'Full Stack · Caso Empresarial',
    year: '2025 — 2026', 
    shortDescription:
      'Plataforma web empresarial desarrollada para centralizar rendiciones, egresos y abonos, reemplazando procesos manuales en Excel y PDF.',
    problem:
      'La gestión de rendiciones, egresos y abonos dependía de planillas Excel y archivos PDF manuales, generando demoras y poca trazabilidad en la revisión.',
    solution:
      'Aplicación web con Python, Flask y SQLAlchemy: base de datos relacional, autenticación de usuarios, control de acceso por roles y flujos completos de revisión, aprobación y rechazo.',
    role: 'Analista Programador · Desarrollo Full Stack (Práctica profesional)',
    tech: ['Python', 'Flask', 'SQLAlchemy', 'SQL', 'MySQL', 'JavaScript', 'Render'],
    result:
      'Reemplazo del flujo manual en archivos dispersos por una plataforma centralizada, auditable y con roles diferenciados.',
    demo: 'https://sistema-rendiciones-flask.onrender.com/auth/login',
    github: 'https://github.com/Somax711/sistema-rendiciones-flask',
    badge: 'Caso empresarial',
    accent: 'accent',
    featured: true,
  },
  {
    id: 'editorial-punto-y-coma',
    number: '03',
    title: 'Editorial Punto y Coma',
    category: 'Plataforma Editorial · Full Stack',
    year: '2026',
    shortDescription:
      'Plataforma integral para la gestión editorial, directorio de autores y administración del ciclo de publicación.',
    problem:
      'La editorial necesitaba escalar la gestión de autores y proyectos editoriales tras su transición a un modelo de publicación patrocinada.',
    solution:
      'Plataforma web con panel administrativo para autores, proyectos y servicios editoriales; seguimiento del ciclo de publicación; directorio de obras; y contacto para nuevos autores.',
    role: 'Diseño UX/UI · Desarrollo Full Stack',
    tech: ['HTML5', 'CSS3', 'Tailwind', 'JavaScript', 'PHP', 'Laravel', 'MySQL', 'Vercel'],
    result:
      'Centralización del flujo editorial, mayor visibilidad para los autores y soporte digital al nuevo modelo de publicación.',
    demo: 'https://www.editorialpuntoycoma.com/',
    github: 'https://github.com/Somax711/editorialpuntoycoma',
    accent: 'primary',
  },
  {
    id: 'prana-para-vos',
    number: '04',
    title: 'Prana Para Vos',
    category: 'Plataforma Web · SEO',
    year: '2026',
    shortDescription:
      'Plataforma web moderna y autogestionable construida desde cero con foco en rendimiento, velocidad de carga y SEO técnico.',
    problem:
      'El sitio original operaba sobre una plataforma cerrada que limitaba el posicionamiento SEO, presentaba tiempos de carga lentos e impedía gestionar contenido dinámico y embudos.',
    solution:
      'Rediseño y desarrollo desde cero con HTML5, CSS3, JavaScript y Firebase: arquitectura liviana, diseño responsivo a medida y panel autoadministrable.',
    role: 'Diseño UX/UI · Desarrollo Frontend',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Firebase', 'Vercel'],
    result:
      'Mejora sustancial en velocidad de carga, URLs limpias, SEO técnico optimizado y autonomía total para actualizar contenidos.',
    demo: 'https://www.pranaparavos.online/',
    accent: 'warning',
  },
  {
    id: 'nativo-y-magia-webpay',
    number: '05',
    title: 'Nativo y Magia — E-commerce Webpay Plus',
    category: 'E-commerce · Pagos Chile',
    year: '2026', 
    shortDescription:
      'Tienda en línea implementada con WooCommerce e integración operativa de Webpay Plus de Transbank para ventas en Chile.',
    problem:
      'El negocio necesitaba habilitar un canal digital de venta confiable con medios de pago locales integrados.',
    solution:
      'Implementación y configuración de WooCommerce, integración de Webpay Plus de Transbank y puesta en marcha de los flujos de pago.',
    role: 'Implementación E-commerce · Integración de pagos',
    tech: ['WordPress', 'WooCommerce', 'Webpay Plus', 'Transbank'],
    result:
      'Canal de comercio electrónico operativo con pagos locales habilitados en Chile.',
    demo: 'https://nativoymagia.cl/',
    badge: 'E-commerce Chile',
    accent: 'accent',
  },


  {
    id: 'maestros-de-chile',
    number: '06',
    title: 'Maestro de Chile', // Cambia a "Maestros de Chile" si ese es el nombre oficial
    category: 'PWA · Marketplace de Servicios',
    year: '2026',
    badge: 'MVP · Arquitectura',
    shortDescription:
      'Plataforma web progresiva (PWA) para solicitar y gestionar servicios exprés en Puerto Montt y Los Lagos, con perfiles diferenciados, validación documental, geolocalización y flujo transaccional.',
    problem:
      'Se necesitaba una plataforma digital centralizada para conectar a clientes con maestros de servicios exprés en Puerto Montt y la Región de Los Lagos, resolviendo validación de antecedentes, búsqueda por zona, seguimiento de solicitudes y pagos en un solo flujo.',
    solution:
      'Arquitectura y desarrollo inicial de un MVP transaccional en formato PWA (sin requerir apps nativas inicialmente): registro con perfiles diferenciados para clientes y maestros, carga controlada de antecedentes, catálogo de servicios, geolocalización con ordenamiento por distancia, seguimiento por estados, integración de pagos con validación backend y panel administrativo para operaciones y reclamos.',
    role: 'Diseño de Arquitectura MVP · Desarrollo Full Stack',
    tech: [
      'PWA',
      'Next.js',
      'Tailwind CSS',
      'Firebase Auth',
      'Firestore',
      'Cloud Storage',
      'Cloud Functions',
      'Google Maps',
      'Flow / Webpay Plus',
      'Vercel',
    ],
    result:
      'Plan técnico modular y base de desarrollo orientada a validar el modelo en Los Lagos antes de escalar a nuevas regiones, con hoja de ruta de Fase 2 (analítica, reportes y automatización por WhatsApp).',
    demo: 'https://maestros-de-chile-v3o3-one.vercel.app/',
    accent: 'primary',
  },
  {
    id: 'barber-shop',
    number: '07',
    title: 'Barber Shop',
    category: 'Web Institucional',
    year: '2025',
    shortDescription:
      'Sitio web responsivo para barbería con presentación de servicios y gestión de contenido.', 
    problem:
      'TODO: describe el problema específico de este cliente (estaba duplicado el texto de Nuevo Amanecer).',
    solution:
      'Desarrollo web responsivo con HTML5, Bootstrap 5, Firebase Firestore y animaciones AOS desplegado en Vercel.',
    role: 'Desarrollo Frontend',
    tech: ['HTML5', 'Bootstrap 5', 'Firebase', 'Firestore', 'AOS', 'Vercel'],
    result:
      'TODO: indica qué logra el sitio (ej. reservas, catálogo de servicios o actualización autónoma).',
    demo: 'https://webbarberia.vercel.app/',
    github: 'https://github.com/Somax711/webbarberia',
    accent: 'warning',
  },
  {
    id: 'uv-asesorias',
    number: '08',
    title: 'UV Asesorías Inmobiliarias',
    category: 'Real Estate · Cloud',
    year: '2024',
    shortDescription:
      'Plataforma inmobiliaria con catálogo de propiedades, autenticación y gestión documental en la nube.',
    problem:
      'Dificultad para organizar listados de propiedades y documentos de clientes de forma segura y centralizada.',
    solution:
      'Integración de Firebase Auth, Firestore y Storage con panel de control para gestionar propiedades y archivos en la nube.',
    role: 'Desarrollo Full Stack',
    tech: ['TailwindCSS', 'Bootstrap 5', 'Firebase Auth', 'Firestore', 'Storage'],
    result:
      'Panel de control integral con autenticación y gestión documental segura en la nube.',
    demo: 'https://uvasesoriasinmobiliarias.com/',
    github: 'https://github.com/Somax711/AsesoriasinmobiliariasUV',
    accent: 'primary',
  },
  {
    id: 'nuevo-amanecer',
    number: '09',
    title: 'Nuevo Amanecer',
    category: 'Web Institucional',
    year: '2024',
    shortDescription:
      'Sitio institucional dinámico con galería interactiva y panel de contenidos autoadministrable.',
    problem:
      'Necesidad de contar con presencia digital actualizable sin depender de código.',
    solution:
      'Arquitectura con Firebase Firestore y animaciones AOS junto a un panel propio para editar contenidos.',
    role: 'Desarrollo Frontend · Gestión de contenidos',
    tech: ['HTML5', 'Bootstrap 5', 'Firebase', 'Firestore', 'AOS', 'Vercel'],
    result:
      'Sitio con carga optimizada y gestión autónoma desde panel propio.',
    demo: 'https://nuevo-amanecer.vercel.app/',
    github: 'https://github.com/Somax711/Nuevo_Amanecer',
    accent: 'warning',
  },

];