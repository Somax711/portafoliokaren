export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
  accent: 'primary' | 'accent' | 'warning';
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Bootstrap',
      'HTML5',
      'CSS3',
    ],
    accent: 'primary',
  },
  {
    id: 'backend',
    title: 'Backend y Datos',
    items: [
      'Python',
      'Flask',
      'FastAPI',
      'APIs REST',
      'SQL',
      'MySQL',
      'SQLAlchemy',
      'Oracle Database',
      'Oracle 23ai Vector Search',
      'PHP / Laravel',
    ],
    accent: 'primary',
  },
  {
    id: 'cloud',
    title: 'Cloud',
    items: ['OCI', 'AWS', 'Google Cloud', 'Firebase', 'Vercel', 'Render'],
    accent: 'accent',
  },
  {
    id: 'ai',
    title: 'IA Generativa',
    items: [
      'LLMs',
      'RAG',
      'LangChain',
      'Embeddings',
      'Búsqueda semántica',
      'Prompt Engineering',
      'OCI Generative AI',
    ],
    accent: 'accent',
  },
  {
    id: 'automation',
    title: 'Automatización y E-commerce',
    items: [
      'n8n',
      'Webhooks',
      'AI Workflows',
      'WordPress',
      'WooCommerce',
      'Webpay Plus (Transbank)',
    ],
    accent: 'warning',
  },
  {
    id: 'devops',
    title: 'DevOps y Calidad',
    items: ['Git', 'GitHub', 'Docker', 'CI/CD', 'Cypress', 'Playwright'],
    accent: 'warning',
  },
];