'use client';

import { useEffect, useState } from 'react';

const systems = [
  { label: 'AI ENGINE', status: 'ONLINE' },
  { label: 'API', status: 'ONLINE' },
  { label: 'DATABASE', status: 'ONLINE' },
  { label: 'AUTOMATION', status: 'ONLINE' },
  { label: 'RAG', status: 'ONLINE' },
];

export function SystemStatus() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`flex flex-wrap items-center gap-x-6 gap-y-2 transition-opacity duration-700 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {systems.map((sys, i) => (
        <div
          key={sys.label}
          className="flex items-center gap-2 text-xs font-mono tracking-widest text-[var(--muted)]"
          style={{ transitionDelay: `${i * 100}ms` }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          </span>
          <span>{sys.label}</span>
          <span className="text-[var(--accent)]">{sys.status}</span>
        </div>
      ))}
    </div>
  );
}