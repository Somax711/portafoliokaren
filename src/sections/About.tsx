'use client';

import { Reveal } from '@/components/motion/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { skillGroups } from '@/data/skills';
import { education } from '@/data/about';
import { certifications } from '@/data/certifications';
import { currentlyItems } from '@/data/currently';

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

const accentBorder = {
  primary: 'hover:border-primary/40',
  accent: 'hover:border-accent/40',
  warning: 'hover:border-warning/40',
};

export function About() {
  return (
    <Section id="about">
      <Reveal>
        <SectionTitle
          eyebrow="About"
          title="Full Stack Developer & AI Engineer."
          subtitle="Analista Programador con foco en sistemas que combinan software, inteligencia artificial generativa y automatización. Diseño arquitecturas donde cada capa tiene un propósito claro, desde la interfaz hasta el modelo."
        />
      </Reveal>

      {/* Currently */}
      <Reveal>
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-primary" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-primary">
            Currently
          </span>
        </div>
      </Reveal>

      <div className="mb-20 grid gap-5 md:grid-cols-3 md:gap-6">
        {currentlyItems.map((item, i) => (
          <Reveal key={item.id} delay={i * 100}>
            <article
              className={`group h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-500 md:p-8 ${accentBorder[item.accent]}`}
            >
              <div className="mb-4 flex items-center gap-3">
                <span className={`h-1.5 w-1.5 rounded-full ${accentBg[item.accent]}`} />
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.25em] ${accentText[item.accent]}`}
                >
                  {item.label}
                </span>
              </div>
              <h4 className="font-display text-lg font-bold leading-tight text-fg md:text-xl">
                {item.title}
              </h4>
              <p className="mt-3 font-body text-[14px] leading-relaxed text-muted">
                {item.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Certifications */}
      <Reveal>
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-accent">
            Certifications
          </span>
        </div>
      </Reveal>

      <div className="mb-20 grid gap-5 md:grid-cols-2 md:gap-6">
        {certifications.map((cert, i) => (
          <Reveal key={cert.id} delay={(i % 2) * 100}>
            <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-primary/40 md:p-8">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-display text-lg font-bold leading-tight text-fg md:text-xl">
                    {cert.title}
                  </h4>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
                {cert.status === 'certified' && (
                  <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    Certified
                  </span>
                )}
              </div>

              <div className="mt-auto flex flex-wrap gap-1.5">
                {cert.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-surface-2 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Skills */}
      <Reveal>
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-primary" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-primary">
            Stack
          </span>
        </div>
      </Reveal>

      <div className="mb-20 grid gap-5 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
        {skillGroups.map((group, i) => (
          <Reveal key={group.id} delay={(i % 3) * 100}>
            <div className="group h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-primary/40">
              <h4
                className={`mb-4 font-display text-sm font-bold uppercase tracking-wider ${accentText[group.accent]}`}
              >
                {group.title}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-surface-2 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Education */}
      <Reveal>
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-warning" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-warning">
            Education
          </span>
        </div>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {education.map((item, i) => (
          <Reveal key={item.title} delay={i * 100}>
            <div className="flex h-full flex-col gap-2 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-primary/40 md:p-8">
              <span className="font-mono text-xs tracking-widest text-primary">
                {item.year}
              </span>
              <h4 className="font-display text-base font-semibold text-fg md:text-lg">
                {item.title}
              </h4>
              <p className="font-body text-xs text-muted">{item.institution}</p>
              <p className="mt-2 font-body text-[13px] leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}