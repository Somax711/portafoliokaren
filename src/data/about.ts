export interface EducationItem {
  year: string;
  title: string;
  institution: string;
  description: string;
}

export const education: EducationItem[] = [
  {
    year: '2026 — 2028',
    title: 'Ingeniería Civil Informática',
    institution: 'Universidad Gabriela Mistral',
    description:
      'En curso (noviembre 2026 — noviembre 2028). Formación orientada a arquitectura de software, ingeniería de sistemas y gestión tecnológica.',
  },
  {
    year: '2024 — 2025 (Titulación: 2026)',
    title: 'Técnico de Nivel Superior en Analista Programador',
    institution: 'CFT Cenco',
    description:
      'Desarrollo de software, POO, Python, Flask y bases de datos relacionales.',
  },
  {
    year: '2022',
    title: 'Diplomado en Diseño y Programación Web',
    institution: 'Instituto Profesional AIEP · SENCE',
    description: 'HTML5, CSS3, Bootstrap y principios UX/UI.',
  },
];