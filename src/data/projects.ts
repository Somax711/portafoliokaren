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
}

export const projects: Project[] = [
  {
    id: 'editorial-punto-y-coma',
    number: '01',
    title: 'Editorial Punto y Coma',
    category: 'Plataforma Editorial',
    year: '2026',
    shortDescription:
      'Plataforma integral para la gestión editorial, conexión con autores y administración del ciclo de publicación.',
    problem:
      'La editorial necesitaba una plataforma para gestionar el creciente flujo de autores y proyectos editoriales, especialmente tras su transición a un modelo de publicación patrocinada.',
    solution:
      'Desarrollé una plataforma web completa con panel de administración para gestionar autores, proyectos y servicios editoriales; sistema de seguimiento del ciclo de publicación; directorio de autores y obras; y módulo de contacto para nuevos autores.',
    role: 'Diseño UX/UI + Desarrollo Full Stack',
    tech: ['HTML5', 'CSS3', 'Tailwind', 'JavaScript', 'PHP', 'MySQL', 'Laravel', 'Vercel'],
    result:
      'Gestión eficiente del flujo de autores y proyectos. Visibilidad para la comunidad de autores. Apoyo a la transición al nuevo modelo editorial.',
    demo: 'https://www.editorialpuntoycoma.com/',
    github: 'https://github.com/Somax711/editorialpuntoycoma',
    accent: 'primary',
  },
  {
    id: 'sistema-rendiciones',
    number: '02',
    title: 'Sistema de Rendiciones',
    category: 'Full Stack · Finanzas',
    year: '2024',
    shortDescription:
      'Plataforma centralizada para la gestión y validación de gastos corporativos.',
    problem:
      'Falta de control y lentitud en el procesamiento manual de rendiciones de gastos.',
    solution:
      'Desarrollo de una Web App robusta con Flask y SQLAlchemy para automatizar el flujo de aprobación de rendiciones.',
    role: 'Desarrollo Full Stack',
    tech: ['Python', 'Flask', 'SQLAlchemy', 'JavaScript', 'MySQL', 'Render'],
    result:
      'Control total de finanzas en tiempo real con despliegue escalable en Render.',
    demo: 'https://sistema-rendiciones-flask.onrender.com/auth/login',
    github: 'https://github.com/Somax711/sistema-rendiciones-flask',
    accent: 'accent',
  },
  {
    id: 'nuevo-amanecer',
    number: '03',
    title: 'Nuevo Amanecer',
    category: 'Web Institucional',
    year: '2024',
    shortDescription:
      'Sitio dinámico con galería interactiva y gestión de contenidos autoadministrable.',
    problem:
      'Necesidad de presencia digital actualizable sin programar.',
    solution:
      'Arquitectura con Firebase Firestore y animaciones con AOS, permitiendo editar contenido desde un panel propio.',
    role: 'Desarrollo Frontend + Gestión de contenidos',
    tech: ['HTML5', 'Bootstrap 5', 'Firebase', 'Firestore', 'AOS', 'Vercel'],
    result: 'Sitio con carga optimizada y panel de control propio.',
    demo: 'https://nuevo-amanecer.vercel.app/',
    github: 'https://github.com/Somax711/Nuevo_Amanecer',
    accent: 'warning',
  },
  {
    id: 'uv-asesorias',
    number: '04',
    title: 'UV Asesorías Inmobiliarias',
    category: 'Real Estate · Cloud',
    year: '2024',
    shortDescription:
      'Plataforma inmobiliaria premium con gestión de propiedades y archivos.',
    problem:
      'Dificultad para gestionar listados y documentos de clientes de forma segura.',
    solution:
      'Firebase Storage y Firestore para gestión documental eficiente, con autenticación y panel de control.',
    role: 'Desarrollo Full Stack',
    tech: ['TailwindCSS', 'Bootstrap 5', 'Firebase Auth', 'Firestore', 'Storage'],
    result:
      'Panel de control integral con autenticación y gestión de archivos en la nube.',
    demo: 'https://uvasesoriasinmobiliarias.com/',
    github: 'https://github.com/Somax711/AsesoriasinmobiliariasUV',
    accent: 'primary',
  },
  {
    id: 'qr-studio',
    number: '05',
    title: 'QR Studio',
    category: 'Web Utilities · UX/UI',
    year: '2023',
    shortDescription:
      'Generación y personalización avanzada de códigos QR en tiempo real.',
    problem:
      'Herramientas tradicionales con publicidad invasiva y opciones limitadas.',
    solution:
      'Utilidad web client-side con opciones estéticas personalizadas y descarga en alta resolución.',
    role: 'Diseño UX/UI + Desarrollo Frontend',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Tailwind', 'QRCode.js'],
    result: 'Herramienta fluida con descarga directa en alta resolución.',
    demo: 'https://generadorqrstudio.netlify.app/',
    accent: 'accent',
  },
  {
    id: 'lumina-design',
    number: '06',
    title: 'Lumina Design Creative',
    category: 'Design Agency',
    year: '2023',
    shortDescription:
      'Portafolio creativo de alta gama centrado en la experiencia visual.',
    problem:
      'Necesidad de mostrar trabajos de diseño con una interfaz minimalista.',
    solution:
      'Web de alto rendimiento con optimización de recursos visuales y navegación fluida.',
    role: 'Diseño UX/UI + Desarrollo Frontend',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    result:
      'Navegación fluida que resalta la identidad de marca de la agencia.',
    demo: 'https://luminadesingcreative.netlify.app/',
    accent: 'warning',
  },
];