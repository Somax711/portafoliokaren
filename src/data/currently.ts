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
    label: 'Construyendo',
    title: 'Asistentes RAG y soluciones en OCI',
    description:
      'Evolución de mi asistente RAG desplegado y flujos con OCI Generative AI, embeddings y Oracle Database 23ai Vector Search para respuestas trazables.',
    accent: 'primary',
  },
  {
    id: 'learning',
    label: 'Formándome en',
    title: 'Ingeniería Civil Informática & LLMs',
    description:
      'Cursando Ingeniería Civil Informática (UGM) y profundizando en evaluación de sistemas RAG, agentes autónomos y despliegue productivo.',
    accent: 'accent',
  },
  {
    id: 'available',
    label: 'Disponible para',
    title: 'Empleo TI y proyectos Full Stack / IA',
    description:
      'Oportunidades en Puerto Montt (Región de Los Lagos) y remoto para Chile y LATAM: desarrollo web, integración de IA y automatización.',
    accent: 'warning',
  },
];