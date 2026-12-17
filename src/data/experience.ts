export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  accent: 'primary' | 'accent' | 'warning';
}

export const experience: ExperienceItem[] = [
  {
    id: 'primar-operador',
    role: 'Operador de Sistemas Informáticos y Trazabilidad',
    company: 'Primar S.A. (Planta salmonera)',
    period: 'Julio 2026 (1 mes)',
    location: 'Puerto Montt, Chile',
    type: 'Presencial',
    highlights: [
      'Operación y monitoreo del sistema de producción y control de integridad de datos en el ERP.',
      'Ingreso y validación de órdenes de trabajo, lotes y documentación operacional.',
      'Seguimiento de trazabilidad operacional y soporte a Producción, Calidad y Logística.',
    ],
    accent: 'accent',
  },
  {
    id: 'primar-practica',
    role: 'Analista Programador · Desarrollo Full Stack (Práctica Profesional)',
    company: 'Primar S.A.',
    period: 'Dic 2025 — Abr 2026', 
    location: 'Puerto Montt, Chile',
    type: 'Práctica profesional',
    highlights: [
      'Desarrollo de sistema web centralizado para rendiciones, egresos y abonos, reemplazando procesos manuales en Excel y PDF.',
      'Diseño de base de datos relacional con SQL y SQLAlchemy.',
      'Implementación de autenticación, control de acceso por roles y flujos de aprobación y rechazo con Python y Flask.',
    ],
    accent: 'primary',
  },
  {
    id: 'independiente',
    role: 'Desarrolladora Full Stack Independiente',
    company: 'Proyectos para clientes',
    period: '2022 — Actualidad', 
    location: 'Puerto Montt, Chile · Remoto',
    type: 'Freelance',
    highlights: [
      'Diseño, desarrollo y despliegue de aplicaciones web Full Stack (Python, Flask, JavaScript, React, SQL y MySQL).',
      'Paneles administrativos, APIs REST, autenticación con Firebase y sitios optimizados para SEO.',
      'Integración de comercio electrónico con WordPress, WooCommerce y Webpay Plus (Transbank).',
    ],
    accent: 'warning',
  },
];