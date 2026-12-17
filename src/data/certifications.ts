export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  status: 'certified' | 'in-progress';
  topics: string[];
  credentialUrl?: string;
  accent: 'primary' | 'accent' | 'warning';
}

export const certifications: Certification[] = [
  {
    id: 'oci-gen-ai',
    title: 'OCI Generative AI Professional',
    issuer: 'Oracle University',
    year: '2026',
    status: 'certified',
    topics: [
      'Large Language Models',
      'Prompt Engineering',
      'Fine-tuning (T-Few)',
      'RAG',
      'Vector Databases',
      'Semantic Search',
      'LangChain',
      'Model Deployment on OCI',
    ],
    // credentialUrl: 'https://...', // TODO: pega tu URL de verificación Oracle
    accent: 'primary',
  },
  {
    id: 'oci-architect-associate',
    title: 'OCI Architect Associate',
    issuer: 'Oracle MyLearn',
    year: '2025', // TODO: confirma el año exacto de emisión
    status: 'certified',
    topics: ['OCI', 'Cloud Architecture', 'Networking', 'Compute & Storage'],
    // credentialUrl: 'https://...', // TODO: pega tu URL de verificación
    accent: 'accent',
  },
  {
    id: 'azure-ai-essentials',
    title: 'Microsoft Azure AI Essentials Professional Certificate',
    issuer: 'Microsoft / LinkedIn Learning',
    year: '2025', // TODO: confirma el año exacto de emisión
    status: 'certified',
    topics: ['Azure AI', 'Generative AI', 'LLMs', 'AI Workloads'],
    // credentialUrl: 'https://...', // TODO: pega tu URL de verificación
    accent: 'primary',
  },
  {
    id: 'ai-automation',
    title: 'Transformación Digital con IA y Automatización',
    issuer: 'Desafío Latam · 150h',
    year: '2025',
    status: 'certified',
    topics: [
      'AI Solutions',
      'Automation Workflows',
      'Digital Transformation',
      'n8n',
    ],
    accent: 'accent',
  },
  {
    id: 'test-automation',
    title: 'Test Automation Engineer',
    issuer: 'Desafío Latam · 58h',
    year: '2025',
    status: 'certified',
    topics: ['Cypress', 'Selenium', 'Playwright', 'CI/CD'],
    accent: 'warning',
  },
  {
    id: 'aws-architecture',
    title: 'Arquitectura Cloud con AWS',
    issuer: 'USACH',
    year: '2024',
    status: 'certified',
    topics: ['EC2', 'S3', 'CloudFront', 'Scalable Architecture'],
    accent: 'primary',
  },
];