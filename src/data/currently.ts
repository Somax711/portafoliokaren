export interface CurrentlyItem {
  id: string;
  label: string;
  title: string;
  description: string;
  accent: 'primary' | 'accent' | 'warning';
}

export const currentlyItems: CurrentlyItem[] = [
  {
    id: 'building',
    label: 'Building',
    title: 'RAG-based assistant',
    description:
      'Asistente conversacional con arquitectura RAG sobre OCI Generative AI. Pipeline con LangChain, embeddings y vector DB para respuestas trazables.',
    accent: 'primary',
  },
  {
    id: 'learning',
    label: 'Learning',
    title: 'Advanced LLM systems',
    description:
      'Profundizando en fine-tuning, agentes autónomos y evaluación de sistemas RAG en producción. Experimentación continua con OCI Gen AI.',
    accent: 'accent',
  },
  {
    id: 'available',
    label: 'Available for',
    title: 'Full Stack & AI projects',
    description:
      'Colaboraciones freelance, integración de IA en productos existentes, y proyectos que combinen software, datos y automatización.',
    accent: 'warning',
  },
];