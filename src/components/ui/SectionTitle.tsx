interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function SectionTitle({ eyebrow, title, subtitle }: SectionTitleProps) {
  return (
    <header className="mx-auto mb-20 max-w-3xl text-center">
      {eyebrow && (
        <div className="mb-5 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-primary" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-primary">
            {eyebrow}
          </span>
          <span className="h-px w-8 bg-primary" />
        </div>
      )}
      <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-fg md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-6 max-w-2xl font-body text-base font-light leading-relaxed text-muted md:text-lg">
          {subtitle}
        </p>
      )}
    </header>
  );
}