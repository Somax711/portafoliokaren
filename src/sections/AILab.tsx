'use client';

import { Reveal } from '@/components/motion/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionTitle } from '@/components/ui/SectionTitle';
import {
  aiLabExperiments,
  ragFlow,
  type AILabExperiment,
} from '@/data/aiLab';

const statusLabel: Record<AILabExperiment['status'], string> = {
  active: 'Active',
  development: 'In development',
  planned: 'Planned',
};

const statusColor: Record<AILabExperiment['status'], string> = {
  active: 'text-accent',
  development: 'text-warning',
  planned: 'text-muted',
};

const statusDot: Record<AILabExperiment['status'], string> = {
  active: 'bg-accent',
  development: 'bg-warning',
  planned: 'bg-muted',
};

const accentText: Record<AILabExperiment['accent'], string> = {
  primary: 'text-primary',
  accent: 'text-accent',
  warning: 'text-warning',
};

const accentBg: Record<AILabExperiment['accent'], string> = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  warning: 'bg-warning',
};

function ExperimentCard({ exp }: { exp: AILabExperiment }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_20px_60px_-15px_rgba(91,124,250,0.25)] md:p-10">
      {/* Header: número + estado */}
      <div className="mb-8 flex items-center justify-between">
        <span
          className={`font-display text-5xl font-bold leading-none md:text-6xl ${accentText[exp.accent]}`}
        >
          {exp.number}
        </span>
        <span
          className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] ${statusColor[exp.status]}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${statusDot[exp.status]}`} />
          {statusLabel[exp.status]}
        </span>
      </div>

      {/* Título */}
      <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-fg md:text-3xl">
        {exp.title}
      </h3>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        {exp.subtitle}
      </p>

      {/* Descripción */}
      <p className="mt-6 flex-1 font-body text-[15px] leading-relaxed text-muted">
        {exp.description}
      </p>

      {/* Stack */}
      <div className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6">
        {exp.stack.map((s) => (
          <span
            key={s}
            className="rounded-full bg-surface-2 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-muted"
          >
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}

export function AILab() {
  return (
    <Section id="ai-lab">
      <Reveal>
        <SectionTitle
          eyebrow="AI Lab"
          title="Experimentos en inteligencia artificial."
          subtitle="Un espacio donde exploro LLMs, RAG, embeddings y automatización. Algunos ya funcionan, otros están en construcción, y todos forman parte de mi evolución hacia sistemas inteligentes."
        />
      </Reveal>

      {/* Grid de experimentos */}
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {aiLabExperiments.map((exp, i) => (
          <Reveal key={exp.id} delay={(i % 2) * 100}>
            <ExperimentCard exp={exp} />
          </Reveal>
        ))}
      </div>

      {/* RAG Pipeline */}
      <Reveal delay={200}>
        <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-surface p-8 md:mt-16 md:p-12">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-8 bg-accent" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-accent">
                  Architecture
                </span>
              </div>
              <h3 className="font-display text-3xl font-bold leading-tight tracking-tight text-fg md:text-4xl">
                RAG Pipeline
              </h3>
            </div>
            <p className="max-w-md font-body text-[15px] leading-relaxed text-muted">
              Del input del usuario a la respuesta generada, cada etapa es
              trazable y controlada.
            </p>
          </div>

          {/* Flow */}
          <div className="flex flex-wrap items-center gap-3">
            {ragFlow.map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <span className="rounded-xl border border-line bg-surface-2 px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-fg">
                  {step}
                </span>
                {i < ragFlow.length - 1 && (
                  <svg
                    className="h-3.5 w-3.5 shrink-0 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}