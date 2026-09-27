'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import type { SystemFlow } from '@/data/systems';

interface SystemDiagramProps {
  flow: SystemFlow;
}

export function SystemDiagram({ flow }: SystemDiagramProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const accentClass = flow.accent === 'primary' ? 'text-primary' : 'text-accent';
  const accentBg = flow.accent === 'primary' ? 'bg-primary' : 'bg-accent';
  const accentBorder =
    flow.accent === 'primary' ? 'hover:border-primary/50' : 'hover:border-accent/50';

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 md:p-12"
    >
      {/* Header */}
      <div className="mb-10">
        <div className="mb-3 flex items-center gap-3">
          <span className={`h-1.5 w-1.5 rounded-full ${accentBg}`} />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            {flow.subtitle}
          </span>
        </div>
        <h3 className="font-display text-2xl font-bold tracking-tight text-fg md:text-3xl">
          {flow.title}
        </h3>
        <p className="mt-3 max-w-xl font-body text-[15px] leading-relaxed text-muted">
          {flow.description}
        </p>
      </div>

      {/* Nodos */}
      <div className="relative flex flex-col items-start">
        {flow.nodes.map((node, i) => (
          <div key={node.id} className="flex w-full flex-col items-start">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex items-center gap-4 rounded-xl border border-line bg-surface-2 px-5 py-3.5 transition-colors md:px-6 md:py-4 ${accentBorder}`}
            >
              <span className={`font-mono text-[10px] tracking-widest ${accentClass}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-mono text-xs tracking-[0.18em] text-fg md:text-sm">
                {node.label}
              </span>
            </motion.div>

            {/* Conector */}
            {i < flow.nodes.length - 1 && (
              <motion.div
                initial={{ scaleY: 0, opacity: 0 }}
                animate={inView ? { scaleY: 1, opacity: 1 } : {}}
                transition={{
                  duration: 0.3,
                  delay: i * 0.12 + 0.3,
                  ease: 'easeOut',
                }}
                className="ml-7 origin-top"
              >
                <div
                  className={`h-6 w-px ${accentBg}`}
                  style={{ opacity: 0.4 }}
                />
              </motion.div>
            )}
          </div>
        ))}

        {/* Punto final */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{
            duration: 0.4,
            delay: flow.nodes.length * 0.12 + 0.3,
          }}
          className="ml-[26px] mt-2 flex items-center gap-2"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${accentBg}`}
            />
            <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${accentBg}`} />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            ready
          </span>
        </motion.div>
      </div>
    </div>
  );
}