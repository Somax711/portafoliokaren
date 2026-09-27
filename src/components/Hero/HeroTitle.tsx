'use client';

import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function HeroTitle() {
  const prefersReduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setStep(3);
      return;
    }
    const timers = [
      setTimeout(() => setStep(1), 200),
      setTimeout(() => setStep(2), 600),
      setTimeout(() => setStep(3), 1000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [prefersReduced]);

  return (
    <div className="space-y-3">
      {/* Nombre — aparece en dos tiempos */}
      <h1 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight">
        <span
          className={`block transition-all duration-700 ${
            step >= 1
              ? 'translate-y-0 opacity-100 blur-0'
              : 'translate-y-8 opacity-0 blur-sm'
          }`}
        >
          Karen
        </span>
        <span
          className={`block text-gradient transition-all duration-700 delay-150 ${
            step >= 2
              ? 'translate-y-0 opacity-100 blur-0'
              : 'translate-y-8 opacity-0 blur-sm'
          }`}
        >
          Bustamante
        </span>
      </h1>

      {/* Especialidades */}
         <p
          className={`font-body text-[clamp(0.9rem,1.5vw,1.1rem)] font-light tracking-wide text-muted transition-all duration-700 delay-300 ${
           step >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
           >
         Full Stack Developer <span className="mx-1 text-primary">×</span>{' '}
         AI Engineer <span className="mx-1 text-primary">×</span> Automation
        </p>

      {/* Tagline */}
      <p
        className={`font-body text-[clamp(1rem,1.8vw,1.35rem)] font-light text-fg transition-all duration-700 delay-500 ${
        step >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
       >
        Construyo sistemas digitales que piensan, responden y ejecutan.
      </p>
    </div>
  );
}