export interface BuildArea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  accent: 'primary' | 'accent' | 'warning';
}

export const buildAreas: BuildArea[] = [
  {
    id: '01',
    title: 'Aplicaciones Web Full Stack',
    subtitle: 'Frontend · Backend · Bases de datos · E-commerce',
    description:
      'Aplicaciones web completas, paneles administrativos y tiendas en línea (incluyendo Webpay Plus de Transbank), desde la interfaz hasta la base de datos y el despliegue en la nube.',
    tech: ['React', 'Next.js', 'Python', 'Flask', 'SQL / MySQL', 'Firebase'],
    accent: 'primary',
  },
  {
    id: '02',
    title: 'IA Generativa y Asistentes RAG',
    subtitle: 'LLMs · RAG · Oracle 23ai · OCI',
    description:
      'Asistentes conversacionales y búsqueda semántica sobre bases de conocimiento propias para entregar respuestas trazables y basadas en datos reales.',
    tech: ['LLMs', 'RAG', 'Oracle 23ai', 'LangChain', 'OCI Gen AI'],
    accent: 'accent',
  },
  {
    id: '03',
    title: 'Automatización e Integración',
    subtitle: 'n8n · APIs REST · Flujos operativos',
    description:
      'Sistemas que conectan servicios y automatizan procesos repetitivos para reemplazar planillas manuales en Excel o PDF, reducir errores y mejorar la trazabilidad.',
    tech: ['n8n', 'APIs REST', 'Webhooks', 'AI Workflows', 'ERP'],
    accent: 'warning',
  },
];