export interface SystemNode {
  id: string;
  label: string;
}

export interface SystemFlow {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  nodes: SystemNode[];
  accent: 'primary' | 'accent';
}

export const systemFlows: SystemFlow[] = [
  {
    id: 'fullstack',
    title: 'Full Stack System',
    subtitle: 'Web application architecture',
    description:
      'Del usuario al almacenamiento. Cada capa desacoplada, testeable y escalable.',
    accent: 'primary',
    nodes: [
      { id: 'user', label: 'USER' },
      { id: 'frontend', label: 'FRONTEND' },
      { id: 'api', label: 'API' },
      { id: 'backend', label: 'BACKEND' },
      { id: 'database', label: 'DATABASE' },
      { id: 'ai', label: 'AI' },
      { id: 'automation', label: 'AUTOMATION' },
    ],
  },
  {
    id: 'rag',
    title: 'RAG System',
    subtitle: 'Retrieval Augmented Generation',
    description:
      'De la consulta a la respuesta. Búsqueda semántica, recuperación contextual y generación trazable.',
    accent: 'accent',
    nodes: [
      { id: 'user', label: 'USER' },
      { id: 'frontend', label: 'FRONTEND' },
      { id: 'api', label: 'API' },
      { id: 'langchain', label: 'LANGCHAIN' },
      { id: 'embeddings', label: 'EMBEDDINGS' },
      { id: 'vector', label: 'VECTOR DB' },
      { id: 'search', label: 'SEMANTIC SEARCH' },
      { id: 'llm', label: 'LLM' },
      { id: 'response', label: 'RESPONSE' },
    ],
  },
];