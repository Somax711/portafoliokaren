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
    subtitle: 'Retrieval Augmented Generation',
    description:
      'Asistente que consulta una base de conocimiento vectorial para responder con contexto real y trazable, evitando alucinaciones del modelo base.',
    stack: [
      'OCI Generative AI',
      'LangChain',
      'Embeddings',
      'Vector Database',
      'Semantic Search',
    ],
    status: 'development',
    accent: 'primary',
  },
  {
    id: 'ai-chatbot',
    number: '02',
    title: 'AI Chatbot',
    subtitle: 'Conversational AI',
    description:
      'Chatbot con memoria de conversación, manejo de contexto y conexión a APIs externas. Base arquitectónica del proyecto K\'IA.',
    stack: ['LLM', 'Memory', 'Context', 'API', 'Frontend'],
    status: 'active',
    accent: 'accent',
  },
  {
    id: 'ai-automation',
    number: '03',
    title: 'AI Automation',
    subtitle: 'Intelligent Workflows',
    description:
      'Flujos automatizados que integran modelos de lenguaje con n8n para clasificar, resumir y enrutar información sin intervención humana.',
    stack: ['LLM', 'n8n', 'APIs', 'Webhooks', 'Workflows'],
    status: 'development',
    accent: 'warning',
  },
  {
    id: 'document-intelligence',
    number: '04',
    title: 'Document Intelligence',
    subtitle: 'Semantic Document Search',
    description:
      'Extracción, embedding y búsqueda semántica sobre documentos. Consultas en lenguaje natural sobre corpus técnicos o legales.',
    stack: ['Documents', 'Embeddings', 'Semantic Search', 'RAG', 'LLM'],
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