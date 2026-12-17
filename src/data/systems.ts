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
    title: 'Arquitectura Full Stack',
    subtitle: 'Sistemas web escalables',
    description:
      'Del usuario al almacenamiento: cada capa desacoplada, testeable y lista para producción.',
    accent: 'primary',
    nodes: [
      { id: 'user', label: 'USUARIO' },
      { id: 'frontend', label: 'FRONTEND' },
      { id: 'api', label: 'API REST' },
      { id: 'backend', label: 'BACKEND' },
      { id: 'database', label: 'SQL / VECTOR DB' },
      { id: 'ai', label: 'IA' },
      { id: 'automation', label: 'AUTOMATIZACIÓN' },
    ],
  },
  {
    id: 'rag',
    title: 'Pipeline RAG',
    subtitle: 'Retrieval-Augmented Generation',
    description:
      'De la consulta a la respuesta: búsqueda semántica, recuperación contextual y generación trazable.',
    accent: 'accent',
    nodes: [
      { id: 'user', label: 'USUARIO' },
      { id: 'frontend', label: 'FRONTEND' },
      { id: 'api', label: 'API' },
      { id: 'langchain', label: 'LANGCHAIN' },
      { id: 'embeddings', label: 'EMBEDDINGS' },
      { id: 'vector', label: 'VECTOR DB' },
      { id: 'search', label: 'BÚSQUEDA SEMÁNTICA' },
      { id: 'llm', label: 'LLM' },
      { id: 'response', label: 'RESPUESTA' },
    ],
  },
];