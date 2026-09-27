'use client';

import { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const accentText = {
  primary: 'text-primary',
  accent: 'text-accent',
  warning: 'text-warning',
};

const accentBg = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  warning: 'bg-warning',
};

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_20px_60px_-15px_rgba(91,124,250,0.25)] md:p-10"
    >
      {/* Header: número + año */}
      <div className="mb-8 flex items-center justify-between">
        <span
          className={`font-display text-5xl font-bold leading-none md:text-6xl ${accentText[project.accent]}`}
        >
          {project.number}
        </span>
        <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted">
          {project.year}
        </span>
      </div>



      {project.featured && (
  <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
    <span className="h-1 w-1 rounded-full bg-primary" />
    Featured
  </span>
)}

      {/* Título + categoría */}
      <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-fg transition-colors group-hover:text-primary md:text-3xl">
        {project.title}
      </h3>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        {project.category}
      </p>

      {/* Descripción */}
      <p className="mt-6 flex-1 font-body text-[15px] leading-relaxed text-muted">
        {project.shortDescription}
      </p>

      {/* Stack */}
      <div className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6">
        {project.tech.slice(0, 3).map((t) => (
          <span
            key={t}
            className="rounded-full bg-surface-2 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-muted"
          >
            {t}
          </span>
        ))}
        {project.tech.length > 3 && (
          <span className="rounded-full bg-surface-2 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
            +{project.tech.length - 3}
          </span>
        )}
      </div>

      {/* CTA */}
      <div className="mt-8 flex items-center gap-3">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-full ${accentBg[project.accent]} text-bg transition-transform duration-300 group-hover:scale-110`}
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors group-hover:text-fg">
          Ver caso
        </span>
      </div>
    </button>
  );
}