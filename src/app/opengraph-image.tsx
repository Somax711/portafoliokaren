import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt =
  'Karen Bustamante — Analista Programador, Full Stack e IA Generativa en Puerto Montt, Chile';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0A0B0F',
          padding: '80px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          position: 'relative',
        }}
      >
        {/* Grid pattern */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(91,124,250,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(91,124,250,0.06) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Glow */}
        <div
          style={{
            position: 'absolute',
            top: -200,
            left: -200,
            width: 700,
            height: 700,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(91,124,250,0.35) 0%, transparent 70%)',
          }}
        />

        {/* Header: KB */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 56,
              height: 56,
              borderRadius: 14,
              border: '1px solid #242A36',
              background: '#11141B',
              color: '#5B7CFA',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            KB
          </div>
          <div
            style={{
              fontSize: 20,
              color: '#9AA4B2',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Puerto Montt, Chile · Portafolio 2026
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div
              style={{
                fontSize: 82,
                fontWeight: 700,
                color: '#F4F7FB',
                lineHeight: 1,
                letterSpacing: '-0.03em',
              }}
            >
              Karen Bustamante
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 600,
                background:
                  'linear-gradient(135deg, #5B7CFA 0%, #20C997 100%)',
                backgroundClip: 'text',
                color: 'transparent',
                lineHeight: 1.2,
              }}
            >
              Analista Programador · Full Stack · IA Generativa
            </div>
          </div>

          <div
            style={{
              fontSize: 24,
              color: '#9AA4B2',
              maxWidth: 840,
              lineHeight: 1.4,
            }}
          >
            Aplicaciones web, sistemas empresariales, arquitecturas RAG en
            Oracle Cloud (OCI) y automatización.
          </div>
        </div>

        {/* Footer: stack */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            position: 'relative',
          }}
        >
          {[
            'Python',
            'React',
            'OCI Gen AI',
            'RAG',
            'Oracle 23ai',
            'n8n',
          ].map((t) => (
            <div
              key={t}
              style={{
                display: 'flex',
                padding: '8px 16px',
                borderRadius: 999,
                border: '1px solid #242A36',
                background: '#11141B',
                color: '#9AA4B2',
                fontSize: 16,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}