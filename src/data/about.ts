export interface EducationItem {
  year: string;
  title: string;
  institution: string;
  description: string;
}

export const education: EducationItem[] = [
  {
    year: '2024 — 2026',
    title: 'Técnico Superior Analista Programador',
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