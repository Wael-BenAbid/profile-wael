import { motion } from 'motion/react';
import { Code2, Palette } from 'lucide-react';
import TiltCard from './TiltCard';
import RevealText from './RevealText';
import MagicIcon from './MagicIcon';

const faces = [
  {
    icon: Code2,
    tag: '01 — Le code',
    title: 'Développeur',
    accent: 'var(--color-signal)',
    text: "J'architecture des applications full-stack — back-end solide (Java, Python, Node), front-end soigné (React, TypeScript) — pensées pour durer et évoluer.",
    tags: ['React', 'TypeScript', 'Django', 'Spring Boot', 'Firebase'],
  },
  {
    icon: Palette,
    tag: '02 — L’image',
    title: 'Designer graphique',
    accent: 'var(--color-violet)',
    text: "Je pense l'identité visuelle avant l'écran : composition, couleur, mouvement. Photographie et prises de vue par drone pour raconter une histoire par l'image.",
    tags: ['Direction Artistique', 'Lightroom', 'Motion Design', 'Drone DJI', 'Montage vidéo'],
  },
];

export default function Univers() {
  return (
    <section id="univers" className="relative w-full max-w-6xl mx-auto px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="mb-14 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-paper)]/40">Deux regards, une seule signature</p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
          <RevealText text="Univers" />
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" style={{ perspective: 1200 }}>
        {faces.map((f, idx) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 40, rotateY: idx === 0 ? -22 : 22, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard className="group relative h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8 overflow-hidden">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: f.accent }}
              />
              <div className="relative z-10" style={{ transform: 'translateZ(40px)' }}>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-paper)]/40">{f.tag}</span>
                  <MagicIcon delay={idx * 0.15 + 0.3}>
                    <f.icon size={22} style={{ color: f.accent }} strokeWidth={1.5} />
                  </MagicIcon>
                </div>
                <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--color-paper)]/60 mb-6">{f.text}</p>
                <div className="flex flex-wrap gap-2">
                  {f.tags.map((t, ti) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.7, y: 8 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.35, delay: idx * 0.15 + 0.5 + ti * 0.05 }}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[var(--color-paper)]/70"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
