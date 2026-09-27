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
    title: 'Web Applications',
    subtitle: 'Frontend · Backend · Databases',
    description:
      'Aplicaciones web completas, desde la interfaz hasta la base de datos. Arquitecturas limpias, escalables y centradas en la experiencia del usuario.',
    tech: ['React', 'TypeScript', 'Python', 'Flask', 'SQL', 'Firebase'],
    accent: 'primary',
  },
  {
    id: '02',
    title: 'AI Assistants',
    subtitle: 'LLMs · RAG · LangChain · OCI',
    description:
      'Asistentes conversacionales que entienden contexto, consultan bases de conocimiento y responden con precisión usando RAG y modelos de lenguaje.',
    tech: ['LLMs', 'RAG', 'LangChain', 'Embeddings', 'OCI Gen AI'],
    accent: 'accent',
  },
  {
    id: '03',
    title: 'Automation Systems',
    subtitle: 'n8n · APIs · AI Workflows',
    description:
      'Sistemas que conectan servicios, automatizan procesos repetitivos e integran IA en flujos operativos para reducir errores y ganar tiempo.',
    tech: ['n8n', 'APIs', 'AI Workflows', 'Webhooks', 'Integrations'],
    accent: 'warning',
  },
];