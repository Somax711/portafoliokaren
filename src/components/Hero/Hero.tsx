'use client';

import { useEffect, useState } from 'react';
import { HeroTitle } from './HeroTitle';
import { SystemStatus } from './SystemStatus';
import { HeroVisual } from './HeroVisual';

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
      aria-label="Hero"
    >
      {/* Grid pattern */}
      <div className="grid-pattern pointer-events-none absolute inset-0" />

      {/* Glow radial */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(91,124,250,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* Columna izquierda: texto */}
        <div
          className={`space-y-8 transition-all duration-1000 ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <SystemStatus />
          <HeroTitle />

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#portfolio"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-500 text-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(91,124,250,0.4)]"
            >
              <span className="relative z-10">Ver Proyectos</span>
              <svg
                className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>

            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-7 py-3.5 text-sm font-500 text-[var(--text)] transition-all duration-300 hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              Hablemos
            </a>
          </div>
        </div>

        {/* Columna derecha: visual */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <HeroVisual />
        </div>
      </div>

     {/* Scroll indicator — clickable */}
<a
  href="#what-i-build"
  aria-label="Ir a la siguiente sección"
  className="group absolute bottom-8 left-1/2 -translate-x-1/2"
>
  <div className="flex flex-col items-center gap-2 text-[var(--muted)] transition-colors group-hover:text-[var(--primary)]">
    <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
    <div className="h-8 w-px overflow-hidden">
      <div className="h-full w-full bg-gradient-to-b from-[var(--primary)] to-transparent transition-transform duration-1000 group-hover:translate-y-full" />
    </div>
  </div>
</a>
    </section>
  );
}

