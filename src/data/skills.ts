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
    items: ['React', 'Bootstrap', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind'],
    accent: 'primary',
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['Python', 'Flask', 'FastAPI', 'APIs REST', 'SQL', 'SQLAlchemy'],
    accent: 'primary',
  },
  {
    id: 'cloud',
    title: 'Cloud',
    items: ['AWS', 'OCI', 'Google Cloud', 'Firebase', 'Vercel'],
    accent: 'accent',
  },
  {
    id: 'ai',
    title: 'AI',
    items: [
      'LLMs',
      'RAG',
      'LangChain',
      'Embeddings',
      'Prompt Engineering',
      'OCI Generative AI',
    ],
    accent: 'accent',
  },
  {
    id: 'automation',
    title: 'Automation',
    items: ['n8n', 'APIs', 'Webhooks', 'AI Workflows'],
    accent: 'warning',
  },
  {
    id: 'devops',
    title: 'DevOps',
    items: ['Git', 'GitHub', 'Docker', 'CI/CD', 'Render'],
    accent: 'warning',
  },
];