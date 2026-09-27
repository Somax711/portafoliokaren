import { KBMonogram } from './KBMonogram';

export function HeroVisual() {
  return (
    <div className="relative flex h-[400px] w-full items-center justify-center lg:h-[560px]">
      {/* Glow detrás */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, rgba(91,124,250,0.35) 0%, transparent 65%)',
        }}
      />

      {/* Monograma KB 3D */}
      <div className="relative h-full w-full">
        <KBMonogram />
      </div>
    </div>
  );
}