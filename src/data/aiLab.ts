export interface AILabExperiment {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  status: 'active' | 'development' | 'planned';
  accent: 'primary' | 'accent' | 'warning';
}

export const aiLabExperiments: AILabExperiment[] = [
  {
    id: 'rag-assistant',
    number: '01',
    title: 'RAG Assistant',
    subtitle: 'Retrieval-Augmented Generation · Demo activa',
    description:
      'Asistente desplegado en Streamlit que consulta una base de conocimiento vectorial para responder con contexto documental y trazable.',
    stack: [
      'Python',
      'RAG',
      'Embeddings',
      'Vector Search',
      'OCI Generative AI',
      'Streamlit',
    ],
    status: 'active',
    accent: 'primary',
  },
  {
    id: 'ai-chatbot',
    number: '02',
    title: 'AI Chatbot (K\'IA)',
    subtitle: 'IA Conversacional',
    description:
      'Asistente interactivo integrado al portafolio con manejo de contexto y base evolutiva hacia conexión con APIs externas.',
    stack: ['LLM', 'Memory', 'Context', 'API', 'Frontend'],
    status: 'active',
    accent: 'accent',
  },
  {
    id: 'ai-automation',
    number: '03',
    title: 'Automatización con IA',
    subtitle: 'Flujos Inteligentes',
    description:
      'Flujos automatizados que integran modelos de lenguaje con n8n para clasificar, resumir y enrutar información operativa.',
    stack: ['LLM', 'n8n', 'APIs REST', 'Webhooks', 'Workflows'],
    status: 'development',
    accent: 'warning',
  },
  {
    id: 'document-intelligence',
    number: '04',
    title: 'Document Intelligence',
    subtitle: 'Búsqueda Semántica Documental',
    description:
      'Extracción, vectorización y consultas en lenguaje natural sobre corpus técnicos o administrativos con Oracle Database 23ai.',
    stack: ['Documents', 'Embeddings', 'Oracle 23ai', 'Semantic Search', 'RAG'],
    status: 'planned',
    accent: 'primary',
  },
];

export const ragFlow = [
  'USER',
  'FRONTEND',
  'API',
  'LANGCHAIN',
  'EMBEDDINGS',
  'VECTOR DB',
  'SEMANTIC SEARCH',
  'LLM',
  'RESPONSE',
];