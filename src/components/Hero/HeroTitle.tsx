'use client';

export function HeroTitle() {
  return (
    <div className="space-y-4">
      <h1 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight">
        <span className="block">Karen</span>
        <span className="block text-gradient">Bustamante</span>
      </h1>

      <h2 className="font-body text-[clamp(0.9rem,1.5vw,1.1rem)] font-light tracking-wide text-muted">
        TNS Analista Programador <span className="mx-1 text-primary">×</span>{' '}
        Desarrolladora Full Stack <span className="mx-1 text-primary">×</span>{' '}
        IA Generativa (OCI & RAG)
      </h2>

      <p className="max-w-xl font-body text-[clamp(1rem,1.8vw,1.35rem)] font-light leading-relaxed text-fg">
        Diseño y despliego aplicaciones web, soluciones de inteligencia
        artificial con búsqueda semántica y automatizaciones para empresas desde
        Puerto Montt, Chile y en remoto para LATAM.
      </p>
    </div>
  );
}