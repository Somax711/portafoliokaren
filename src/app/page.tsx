import { Header } from '@/components/layout/Header';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { Footer } from '@/components/layout/Footer';
import { KiaWidget } from '@/components/layout/KiaWidget';
import { Hero } from '@/components/Hero/Hero';
import { WhatIBuild } from '@/sections/WhatIBuild';
import { Projects } from '@/sections/Projects';
import { AILab } from '@/sections/AILab';
import { Systems } from '@/sections/Systems';
import { About } from '@/sections/About';
import { KiaSection } from '@/sections/KiaSection';
import { Contact } from '@/sections/Contact';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main className="relative">
        <Hero />
        <WhatIBuild />
        <Projects />
        <AILab />
        <Systems />
        <About />
        <KiaSection />
        <Contact />
      </main>
      <Footer />
      <KiaWidget />
    </>
  );
}