const footerLinks = [
  { label: 'Work', href: '#portfolio' },
  { label: 'AI Lab', href: '#ai-lab' },
  { label: 'Systems', href: '#systems' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contacto' },
];

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/Somax711',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/karen-jasmin-bustamante-ayan-03401b240/',
  },
  {
    label: 'Email',
    href: 'mailto:karenbustamanteayan@gmail.com',
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)]/60 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="font-display text-lg font-bold text-[var(--text)]">
              KB<span className="text-[var(--primary)]">.</span>
            </div>
            <p className="mt-3 max-w-xs font-body text-xs leading-relaxed text-[var(--muted)]">
              Full Stack × Generative AI × Automation. Construyo experiencias
              digitales inteligentes.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="mb-4 font-mono text-[10px] tracking-[0.3em] uppercase text-[var(--muted)]">
              Navegación
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="mb-4 font-mono text-[10px] tracking-[0.3em] uppercase text-[var(--muted)]">
              Redes
            </h4>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      s.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="font-body text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)]/60 pt-8 md:flex-row">
          <p className="font-mono text-[10px] tracking-widest uppercase text-[var(--muted)]">
            © {new Date().getFullYear()} Karen Bustamante
          </p>
          <p className="font-mono text-[10px] tracking-widest uppercase text-[var(--muted)]">
            Built with Next.js · TypeScript · Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}