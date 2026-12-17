import type { Metadata } from 'next';
import { Sora, Inter } from 'next/font/google';
import { NeuralBackground } from '@/components/layout/NeuralBackground';
import { siteConfig } from '@/data/SiteConfig';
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
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'Karen Bustamante',
    'Analista Programador Puerto Montt',
    'Desarrolladora Full Stack Chile',
    'IA Generativa OCI',
    'RAG Oracle Database 23ai',
    'Automatización n8n Chile',
    'Integración Webpay Plus',
    'Desarrollo web Los Lagos',
    'Python Flask Developer',
  ],
  authors: [{ name: siteConfig.fullName, url: siteConfig.url }],
  creator: siteConfig.fullName,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteConfig.shortTitle,
    description:
      'Desarrollo web Full Stack, sistemas empresariales, IA generativa (OCI y RAG) y automatización desde Puerto Montt, Chile.',
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'es_CL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.shortTitle,
    description:
      'Aplicaciones web Full Stack, IA generativa sobre OCI y automatización con n8n en Chile.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.fullName,
  url: siteConfig.url,
  // image: `${siteConfig.url}/foto-karen.webp`,
  jobTitle: 'TNS Analista Programador y Desarrolladora Full Stack',
  address: {
    '@type': 'PostalAddress',
    addressLocality: siteConfig.location.city,
    addressRegion: siteConfig.location.region,
    addressCountry: siteConfig.location.country,
  },
  areaServed: ['Puerto Montt', 'Región de Los Lagos', 'Chile', 'LATAM'],
  email: `mailto:${siteConfig.email}`,
  sameAs: [siteConfig.links.linkedin, siteConfig.links.github],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Universidad Gabriela Mistral' },
    { '@type': 'EducationalOrganization', name: 'CFT Cenco' },
    { '@type': 'EducationalOrganization', name: 'Instituto Profesional AIEP' },
  ],
  knowsAbout: [
    'Desarrollo Full Stack',
    'Python',
    'Flask',
    'React',
    'Next.js',
    'TypeScript',
    'SQL',
    'MySQL',
    'Oracle Database 23ai Vector Search',
    'Oracle Cloud Infrastructure',
    'Inteligencia Artificial Generativa',
    'RAG',
    'Búsqueda semántica',
    'n8n',
    'WooCommerce',
    'Webpay Plus',
    'ERP y trazabilidad',
  ],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Oracle Cloud Infrastructure Generative AI Professional',
      credentialCategory: 'certification',
      recognizedBy: { '@type': 'Organization', name: 'Oracle' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Oracle Cloud Infrastructure Architect Associate',
      credentialCategory: 'certification',
      recognizedBy: { '@type': 'Organization', name: 'Oracle' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Microsoft Azure AI Essentials Professional Certificate',
      credentialCategory: 'certification',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Microsoft / LinkedIn Learning',
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${sora.variable} ${inter.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <NeuralBackground />
        {children}
      </body>
    </html>
  );
}