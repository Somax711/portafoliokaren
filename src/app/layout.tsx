import type { Metadata } from 'next';
import { Sora, Inter } from 'next/font/google';
import { NeuralBackground } from '@/components/layout/NeuralBackground';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
});


export const metadata: Metadata = {
  metadataBase: new URL('https://karenbustamante.vercel.app'),
  title: 'Karen Bustamante — Full Stack Developer & AI Engineer',
  description:
    'Desarrolladora Full Stack especializada en Inteligencia Artificial Generativa, asistentes de IA, RAG y automatización. Construyo sistemas digitales completos.',
  keywords: [
    'Full Stack Developer',
    'Generative AI Developer',
    'AI Automation',
    'RAG',
    'AI Assistants',
    'Python Developer',
    'Web Developer',
  ],


  authors: [{ name: 'Karen Bustamante' }],
  openGraph: {
    title: 'Karen Bustamante — Full Stack × Generative AI × Automation',
    description:
      'Construyo sistemas digitales completos que integran software, IA y automatización.',
    url: 'https://karenbustamante.netlify.app',
    siteName: 'Karen Bustamante',
    locale: 'es_CL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Karen Bustamante — Full Stack × Generative AI × Automation',
    description:
      'Construyo sistemas digitales completos que integran software, IA y automatización.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${sora.variable} ${inter.variable}`}>
      <body className="antialiased">
        <NeuralBackground />
        {children}
      </body>
    </html>
  );
}