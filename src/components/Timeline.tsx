import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import RevealText from './RevealText';

const experiences = [
  { period: 'Jan 2025 — Fév 2025', role: 'Stagiaire PFE', place: 'Tunisie Telecom', text: 'Conception d\'une plateforme RH avec monitoring Grafana et automatisation DevOps.' },
  { period: 'Jan 2024 — Fév 2024', role: 'Développeur Mobile (Flutter)', place: 'Galactech', text: 'Jeu Tic-Tac-Toe professionnel, architecture cloud.' },
  { period: 'Jan 2023 — Fév 2023', role: 'Développeur Full Stack', place: 'CIAM Solution', text: 'Gestion scolaire complète — Java / Spring Boot / Angular.' },
  { period: 'Jan 2022 — Fév 2022', role: 'Stagiaire Technique', place: 'Skidata', text: 'Surveillance, contrôle d\'accès, serveurs haute disponibilité.' },
  { period: 'Juin 2019 — Présent', role: 'Restaurant Manager (Saisonnier)', place: 'Capitaine El Bounta, Ghar El Melh', text: 'Gestion d\'équipe et opérations en haute saison.' },
];

const formations = [
  { period: '2022 — 2026', title: 'Licence Technologies de l\'Informatique', place: 'ISET Bizerte' },
  { period: '2021', title: 'Baccalauréat Technique', place: 'Med Ali Annabi' },
];

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { damping: 30, stiffness: 100 });

  return (
    <section id="parcours" className="relative w-full max-w-4xl mx-auto px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-paper)]/40">Chronologie</p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
          <RevealText text="Parcours" />
        </h2>
      </motion.div>

      <div ref={ref} className="relative pl-8">
        <div className="absolute left-[3px] top-0 bottom-0 w-px bg-white/10" />
        <motion.div
          style={{ scaleY, transformOrigin: 'top' }}
          className="absolute left-[3px] top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-signal)] via-[var(--color-violet)] to-[var(--color-frequency)]"
        />

        <div className="space-y-10">
          {experiences.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.15 }}
                className="absolute -left-8 top-1.5 h-2 w-2 rounded-full bg-[var(--color-signal)]"
              />
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-paper)]/40">{e.period}</p>
              <h3 className="mt-1 text-lg font-bold">{e.role}</h3>
              <p className="text-sm text-[var(--color-frequency)]/80">{e.place}</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--color-paper)]/55">{e.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {formations.map((f) => (
          <div key={f.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-paper)]/40">{f.period}</p>
            <h4 className="mt-1 font-bold">{f.title}</h4>
            <p className="text-sm text-[var(--color-paper)]/55">{f.place}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
