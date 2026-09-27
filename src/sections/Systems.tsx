'use client';

import { Reveal } from '@/components/motion/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SystemDiagram } from '@/components/ui/SystemDiagram';
import { systemFlows } from '@/data/systems';

export function Systems() {
  return (
    <Section id="systems">
      <Reveal>
        <SectionTitle
          eyebrow="Systems"
          title="Arquitecturas que construyo."
          subtitle="No solo escribo código: diseño sistemas donde cada capa tiene una responsabilidad clara, desde la interfaz hasta el modelo de IA."
        />
      </Reveal>

      <div className="grid gap-6 xl:grid-cols-2 xl:gap-8">
        {systemFlows.map((flow, i) => (
          <Reveal key={flow.id} delay={i * 150}>
            <SystemDiagram flow={flow} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}