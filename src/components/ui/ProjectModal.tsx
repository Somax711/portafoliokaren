'use client';

import { useEffect } from 'react';
import { Project } from '@/data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Caso de estudio: ${project.title}`}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />

      {/* Card */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10">
        {/* Botón cerrar */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-8 pr-10">
          <div className="mb-3 flex items-center gap-4">
            <span className="font-mono text-xs tracking-[0.25em] text-[var(--primary)]">
              {project.number}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase">
              {project.category} · {project.year}
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[var(--text)] md:text-4xl">
            {project.title}
          </h2>
        </div>

        {/* Bloques del caso */}
        <div className="space-y-7">
          <CaseBlock label="Problema" content={project.problem} />
          <CaseBlock label="Solución" content={project.solution} />
          <CaseBlock label="Rol" content={project.role} />
          <CaseBlock label="Resultado" content={project.result} />

          {/* Stack */}
          <div>
            <h4 className="mb-3 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)] uppercase">
              Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-1 font-mono text-[11px] tracking-wider text-[var(--muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {(project.demo || project.github) && (
            <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-6">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 font-body text-sm font-medium text-white transition-all hover:shadow-[0_0_24px_rgba(91,124,250,0.4)]"
                >
                  Ver proyecto
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 font-body text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  Código
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CaseBlock({ label, content }: { label: string; content: string }) {
  return (
    <div>
      <h4 className="mb-2 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)] uppercase">
        {label}
      </h4>
      <p className="font-body text-sm leading-relaxed text-[var(--text)]/85">
        {content}
      </p>
    </div>
  );
}