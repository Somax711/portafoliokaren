'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';

const kiaNodes = [
  { label: 'LLM', description: 'Procesamiento de lenguaje' },
  { label: 'API', description: 'Conexión con servicios' },
  { label: 'CONTEXT', description: 'Memoria de conversación' },
  { label: 'AUTOMATION', description: 'Flujos y acciones' },
  { label: 'RESPONSE', description: 'Respuesta al usuario' },
];

export function KiaSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="kia"
      className="relative border-t border-[var(--border)]/60 py-28 md:py-32"
      aria-label="K'IA"
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionTitle
            eyebrow="K'IA"
            title="Mi asistente conversacional."
            subtitle="K'IA es la demostración viva de mi trabajo con IA: un sistema que combina LLM, memoria de contexto, APIs y automatización para responder con intención."
          />
        </Reveal>

        <div ref={ref} className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          {/* Núcleo K'IA */}
          <div className="relative flex items-center justify-center">
            <div className="relative flex h-64 w-64 items-center justify-center md:h-80 md:w-80">
              {/* Anillos orbitales */}
              <div className="absolute inset-0 animate-[spin_24s_linear_infinite] rounded-full border border-dashed border-[var(--border)]" />
              <div className="absolute inset-8 animate-[spin_18s_linear_infinite_reverse] rounded-full border border-[var(--border)]/60" />

              {/* Glow */}
              <div
                className="pointer-events-none absolute inset-0 rounded-full opacity-50 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(32,201,151,0.35) 0%, transparent 65%)',
                }}
              />

              {/* Núcleo */}
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-sm md:h-40 md:w-40">
                <div className="text-center">
                  <div className="font-display text-2xl font-bold text-[var(--accent)] md:text-3xl">
                    K&apos;IA
                  </div>
                  <div className="mt-1 font-mono text-[9px] tracking-[0.3em] text-[var(--muted)]">
                    ONLINE
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Árbol de arquitectura */}
          <div className="space-y-1">
            {kiaNodes.map((node, i) => (
              <motion.div
                key={node.label}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex items-center gap-4 rounded-lg border border-transparent px-4 py-3 transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)]/40"
              >
                <span className="font-mono text-[10px] tracking-widest text-[var(--accent)]">
                  ├──
                </span>
                <span className="font-mono text-xs tracking-[0.15em] text-[var(--text)]">
                  {node.label}
                </span>
                <span className="ml-auto font-body text-xs text-[var(--muted)]">
                  {node.description}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}