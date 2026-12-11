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
    category: 'AI Engineering · Generative AI',
    year: '2026',
    shortDescription:
    'Asistente inteligente basado en Retrieval-Augmented Generation (RAG), diseñado para recuperar información contextual y generar respuestas mediante modelos de lenguaje.',
    problem:
    'Los modelos de lenguaje tradicionales pueden generar respuestas sin suficiente contexto documental. Se necesita una solución que permita consultar información específica y obtener respuestas fundamentadas en una base de conocimiento.',
    solution:
    'Desarrollo de un asistente inteligente con arquitectura RAG que integra procesamiento de información, recuperación semántica y generación de respuestas contextualizadas mediante modelos de lenguaje.',
    role: 'AI Engineering + Desarrollo Python',
    tech: [
    'Python',
    'RAG',
    'LLMs',
    'Embeddings',
    'Vector Search',
    'Streamlit'
  ],
  result:
    'Aplicación de inteligencia artificial desplegada y funcional, que demuestra la integración de recuperación de conocimiento y generación de respuestas contextualizadas.',
  demo: 'https://rag-assistant-portafolio-n3trk9qdbtlkcnlpr4xzqv.streamlit.app/',
  accent: 'primary',
  featured: true,
  },
  {
    id: 'editorial-punto-y-coma',
    number: '02',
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
    number: '03',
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
   id: 'Prana Para Vos',
  number: '04',
  title: 'Prana Para Vos',
  category: 'Plataforma Web',
  year: '2026',
  shortDescription: 'Plataforma web moderna y autogestionable desarrollada con código limpio, optimizada para SEO y alto rendimiento.',
  problem: 'El sitio original utilizaba una plataforma cerrada y rígida que limitaba el SEO, presentaba tiempos de carga lentos y carecía de flexibilidad para integrar un blog dinámico y embudos de conversión.',
  solution: 'Rediseño y desarrollo completo desde cero con HTML5, CSS3, JavaScript y Firebase. Se implementó una arquitectura ultrarrápida, diseño responsivo a medida y un panel de contenido intuitivo.',
  role: 'Diseño UX/UI + Desarrollo Frontend',
  tech: ['HTML5', 'CSS3', 'JavaScript', 'Firebase', 'Vercel'],
  result: 'Mejora radical en la velocidad de carga, posicionamiento SEO técnico exitoso, URL limpias y total autonomía para la gestión de contenidos de la marca.',
  demo: 'https://www.pranaparavos.online/',
  accent: 'warning'
  },
  {
    id: 'uv-asesorias',
    number: '05',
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
    id: 'nuevo-amanecer',
    number: '06',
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
    id: 'Barber Shop',
    number: '07',
    title: 'Barber Shop',
    category: 'Web Institucional',
    year: '2025',
    shortDescription:
      'Sitio dinámico con galería interactiva y gestión de contenidos autoadministrable.',
    problem:
      'Necesidad de presencia digital actualizable sin programar.',
    solution:
      'Arquitectura con Firebase Firestore y animaciones con AOS, permitiendo editar contenido desde un panel propio.',
    role: 'Desarrollo Frontend + Gestión de contenidos',
    tech: ['HTML5', 'Bootstrap 5', 'Firebase', 'Firestore', 'AOS', 'Vercel'],
    result: 'Sitio con carga optimizada y panel de control propio.',
    demo: 'https://webbarberia.vercel.app/',
    github: 'https://github.com/Somax711/webbarberia',
    accent: 'warning',
  },

];