import { useEffect } from 'react';
import MeshBackground from '@/components/MeshBackground';
import CustomCursor from '@/components/CustomCursor';
import Dock from '@/components/Dock';
import Hero from '@/components/Hero';
import Univers from '@/components/Univers';
import Skills from '@/components/Skills';
import Gallery from '@/components/Gallery';
import Timeline from '@/components/Timeline';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import { trackVisit } from '@/lib/analytics';

export default function Home() {
  useEffect(() => {
    trackVisit();
  }, []);

  return (
    <div className="grain custom-cursor-active relative min-h-svh w-full overflow-x-hidden font-sans selection:bg-[var(--color-signal)]/30">
      <MeshBackground />
      <CustomCursor />
      <Dock />
      <FloatingWhatsapp />
      <main className="relative z-10">
        <Hero />
        <Univers />
        <Skills />
        <Gallery />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
