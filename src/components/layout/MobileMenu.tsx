'use client';

import Link from 'next/link';
import { useEffect } from 'react';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}

export function MobileMenu({ open, onClose, links }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label="Menú de navegación"
      className={`fixed inset-0 z-[55] md:hidden ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[var(--bg)]/90 backdrop-blur-xl transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panel */}
      <nav
        aria-label="Menú móvil"
        className={`relative flex h-full flex-col items-center justify-center gap-6 transition-all duration-500 ${
          open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        {links.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] transition-colors hover:text-[var(--primary)]"
            style={{
              transitionDelay: open ? `${i * 60}ms` : '0ms',
            }}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}