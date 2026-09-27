'use client';

import { useState } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { projects, type Project } from '@/data/projects';

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <Section id="portfolio">
      <Reveal>
        <SectionTitle
          eyebrow="Selected Work"
          title="Proyectos destacados."
          subtitle="Soluciones reales con problema, arquitectura y resultado. Cada caso es una pieza de un sistema mayor: software, datos e IA trabajando juntos."
        />
      </Reveal>

     <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 100}>
            <ProjectCard
              project={project}
              onClick={() => setSelected(project)}
            />
          </Reveal>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}