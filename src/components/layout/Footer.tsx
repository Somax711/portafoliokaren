import Link from 'next/link';
import { siteConfig } from '@/data/SiteConfig';

const footerLinks = [
  { label: 'Proyectos', href: '/#portfolio' },
  { label: 'Lab de IA', href: '/#ai-lab' },
  { label: 'Experiencia', href: '/#experiencia' },
  { label: 'Sobre mí', href: '/#about' },
  { label: 'Contacto', href: '/#contacto' },
];

const socials = [
  {
    label: 'GitHub',
    href: siteConfig.links.github,
  },
  {
    label: 'LinkedIn',
    href: siteConfig.links.linkedin,
  },
  {
    label: 'Email',
    href: `mailto:${siteConfig.email}`,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)]/60 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              href="/#inicio"
              className="font-display text-lg font-bold text-[var(--text)] transition-colors hover:text-[var(--primary)]"
            >
              KB<span className="text-[var(--primary)]">.</span>
            </Link>
            <p className="mt-3 max-w-xs font-body text-xs leading-relaxed text-[var(--muted)]">
              TNS Analista Programador · Full Stack · IA Generativa (OCI &
              RAG). Desde {siteConfig.location.display} y en remoto para LATAM.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--muted)]">
              Navegación
            </p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--muted)]">
              Redes
            </p>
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
          <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
            © {new Date().getFullYear()} {siteConfig.fullName}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
            Hecho con Next.js · TypeScript · Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}