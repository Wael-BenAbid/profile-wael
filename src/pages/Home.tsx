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

export default function Home() {
  return (
    <div className="grain relative min-h-screen w-full overflow-x-hidden font-sans selection:bg-[var(--color-signal)]/30">
      <MeshBackground />
      <CustomCursor />
      <Dock />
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
