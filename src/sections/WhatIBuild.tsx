'use client';

import { Reveal } from '@/components/motion/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { buildAreas, type BuildArea } from '@/data/buildAreas';

const accentBg: Record<BuildArea['accent'], string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/10 text-accent',
  warning: 'bg-warning/10 text-warning',
};

const accentDot: Record<BuildArea['accent'], string> = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  warning: 'bg-warning',
};

function BuildCard({ area }: { area: BuildArea }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_20px_60px_-15px_rgba(91,124,250,0.25)] md:p-10">
      {/* Glow superior */}
      <div
        className={`absolute -top-20 -right-20 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${accentDot[area.accent]}`}
      />

      {/* Header: número + icono */}
      <div className="relative mb-8 flex items-start justify-between">
        <span className="font-display text-5xl font-bold leading-none text-line md:text-6xl">
          {area.id}
        </span>
        <span
          className={`flex h-2 w-2 items-center justify-center rounded-full ${accentDot[area.accent]}`}
        />
      </div>

      {/* Body */}
      <div className="relative flex-1">
        <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-fg">
          {area.title}
        </h3>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {area.subtitle}
        </p>
        <p className="mt-6 font-body text-[15px] leading-relaxed text-muted">
          {area.description}
        </p>
      </div>

      {/* Tech tags */}
      <div className="relative mt-10 flex flex-wrap gap-2 border-t border-line pt-6">
        {area.tech.map((t) => (
          <span
            key={t}
            className={`rounded-full px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider ${accentBg[area.accent]}`}
          >
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}

export function WhatIBuild() {
  return (
    <Section id="what-i-build">
      <Reveal>
        <SectionTitle
          eyebrow="What I Build"
          title="Sistemas digitales completos."
          subtitle="Combino desarrollo full stack, inteligencia artificial generativa y automatización para construir productos que piensan, responden y ejecutan."
        />
      </Reveal>

     <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        {buildAreas.map((area, i) => (
          <Reveal key={area.id} delay={i * 120}>
            <BuildCard area={area} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}