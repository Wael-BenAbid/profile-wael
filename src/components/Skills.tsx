import { motion } from 'motion/react';
import RevealText from './RevealText';

const marqueeItems = [
  'React', 'TypeScript', 'Java · Spring Boot', 'Node.js', 'Python · Django', 'PostgreSQL',
  'MongoDB', 'Flutter', 'Docker', 'Firebase', 'Angular', 'Adobe Lightroom', 'DJI Drone', 'Tailwind CSS',
];

const groups = [
  {
    title: 'Backend',
    color: 'var(--color-signal)',
    skills: [
      { name: 'Java / Spring Boot', level: 85 },
      { name: 'Node.js', level: 80 },
      { name: 'Python / Django', level: 78 },
      { name: 'SQL & NoSQL', level: 82 },
    ],
  },
  {
    title: 'Frontend',
    color: 'var(--color-frequency)',
    skills: [
      { name: 'React / TypeScript', level: 90 },
      { name: 'Angular', level: 72 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Flutter (Mobile)', level: 75 },
    ],
  },
  {
    title: 'Créatif',
    color: 'var(--color-violet)',
    skills: [
      { name: 'Direction artistique', level: 84 },
      { name: 'Photographie / Drone', level: 88 },
      { name: 'Adobe Lightroom', level: 80 },
      { name: 'Montage vidéo', level: 76 },
    ],
  },
];

function Bar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="text-[var(--color-paper)]/80">{name}</span>
        <span className="font-mono text-[var(--color-paper)]/40">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative w-full py-28">
      <div className="mb-14 max-w-6xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-paper)]/40"
        >
          Stack &amp; outils
        </motion.p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
          <RevealText text="Compétences" delay={0.1} />
        </h2>
      </div>

      {/* marquee */}
      <div className="mask-fade-x mb-16 overflow-hidden border-y border-white/10 py-4">
        <div className="flex w-max animate-marquee gap-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="whitespace-nowrap font-mono text-sm text-[var(--color-paper)]/30">
              {item} <span className="text-[var(--color-signal)]/50 ml-10">/</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10" style={{ perspective: 1000 }}>
        {groups.map((g, gi) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 50, rotateX: 35, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: gi * 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '50% 100%' }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
          >
            <h3 className="mb-6 flex items-center gap-2 text-sm font-bold uppercase tracking-wider" style={{ color: g.color }}>
              {g.title}
            </h3>
            <div className="space-y-5">
              {g.skills.map((s, si) => (
                <Bar key={s.name} {...s} color={g.color} delay={si * 0.08} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
