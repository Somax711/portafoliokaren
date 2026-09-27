'use client';

import { useState } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';

const contactLinks = [
  {
    label: 'Email',
    value: 'karenbustamanteayan@gmail.com',
    href: 'mailto:karenbustamanteayan@gmail.com',
    icon: '→',
  },
  {
    label: 'LinkedIn',
    value: '/in/karenbustamanteayan',
    href: 'https://www.linkedin.com/in/karen-jasmin-bustamante-ayan-03401b240/',
    icon: '→',
  },
  {
    label: 'GitHub',
    value: '/Somax711',
    href: 'https://github.com/Somax711',
    icon: '→',
  },
];

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setFeedback({
        type: 'error',
        text: 'Completa todos los campos para continuar.',
      });
      return;
    }
    setFeedback({
      type: 'success',
      text: 'Mensaje enviado. Te responderé en menos de 24 horas.',
    });
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contacto"
      className="relative border-t border-[var(--border)]/60 py-24 md:py-32"
      aria-label="Contact"
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Contact"
            title="Construyamos algo inteligente."
            subtitle="¿Tienes un proyecto en mente o buscas sumar IA y automatización a tu producto? Cuéntame la idea."
          />
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* Links directos */}
          <div className="space-y-3">
            {contactLinks.map((link, i) => (
              <Reveal key={link.label} delay={i * 80}>
                <a
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    link.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)]/40 px-5 py-4 transition-all hover:border-[var(--primary)]/50 hover:bg-[var(--surface)]/70"
                >
                  <div>
                    <div className="font-mono text-[10px] tracking-widest uppercase text-[var(--muted)]">
                      {link.label}
                    </div>
                    <div className="mt-1 font-body text-sm text-[var(--text)]">
                      {link.value}
                    </div>
                  </div>
                  <span className="font-mono text-[var(--primary)] transition-transform group-hover:translate-x-1">
                    {link.icon}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Formulario */}
          <Reveal delay={150}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 p-6 md:p-8"
            >
              <div className="space-y-5">
                <Field
                  id="name"
                  label="Nombre"
                  value={formState.name}
                  onChange={(v) => setFormState({ ...formState, name: v })}
                />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  value={formState.email}
                  onChange={(v) => setFormState({ ...formState, email: v })}
                />
                <Field
                  id="message"
                  label="Mensaje"
                  textarea
                  value={formState.message}
                  onChange={(v) => setFormState({ ...formState, message: v })}
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-5 rounded-lg border px-4 py-3 font-body text-xs ${
                    feedback.type === 'success'
                      ? 'border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[var(--accent)]'
                      : 'border-[var(--warning)]/40 bg-[var(--warning)]/10 text-[var(--warning)]'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 font-body text-sm font-medium text-white transition-all hover:shadow-[0_0_30px_rgba(91,124,250,0.4)] md:w-auto"
              >
                Enviar mensaje
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = 'text',
  textarea = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  textarea?: boolean;
}) {
  const baseClasses =
    'w-full rounded-lg border border-[var(--border)] bg-[var(--bg)]/60 px-4 py-3 font-body text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--muted)]/60 focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]/30';

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-mono text-[10px] tracking-widest uppercase text-[var(--muted)]"
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          className={baseClasses}
          placeholder="Cuéntame brevemente tu idea..."
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={baseClasses}
          placeholder={label}
        />
      )}
    </div>
  );
}