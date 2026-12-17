'use client';

const systems = [
  { label: 'AI ENGINE', status: 'ONLINE' },
  { label: 'API', status: 'ONLINE' },
  { label: 'DATABASE', status: 'ONLINE' },
  { label: 'AUTOMATION', status: 'ONLINE' },
  { label: 'RAG', status: 'ONLINE' },
];

export function SystemStatus() {
  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface,rgba(17,20,27,0.6))] px-4 py-1.5 font-mono text-xs tracking-wider text-[var(--muted)]">
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
      </span>
      <span className="text-[var(--accent)]">DISPONIBLE</span>
      <span aria-hidden="true">·</span>
      <span>Puerto Montt, Chile · Remoto</span>
    </div>
  );
}