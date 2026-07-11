import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import fallbackAvatar from '@/media/avatar.jpg';

function RoleSwitcher({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(0);
    if (roles.length < 2) return;
    const id = setInterval(() => setI((v) => (v + 1) % roles.length), 2400);
    return () => clearInterval(id);
  }, [roles]);
  return (
    <span className="relative inline-block h-6 overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="block whitespace-nowrap text-[var(--color-frequency)]"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const { profile } = useProfile();
  const nameParts = profile.name.toUpperCase().split(' ');

  return (
    <section id="home" className="relative w-full min-h-svh flex flex-col items-center justify-center px-6 pt-28 pb-20">
      {/* status badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-10 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-paper)]/70"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-frequency)] opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-frequency)]" />
        </span>
        {profile.badge}
      </motion.div>

      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative shrink-0 order-1 md:order-2"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-5 rounded-full border border-dashed border-white/15"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-9 rounded-full border border-white/5"
          />
          <div className="w-36 h-36 md:w-44 md:h-44 rounded-full p-[3px] bg-gradient-to-tr from-[var(--color-signal)] via-[var(--color-violet)] to-[var(--color-frequency)]">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-[var(--color-ink)] bg-zinc-900">
              <img src={profile.avatarUrl || fallbackAvatar} alt={profile.name} className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>

        {/* Name + role */}
        <div className="order-2 md:order-1 text-center md:text-left">
          <h1
            className="flex flex-wrap justify-center md:justify-start gap-x-4 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight"
            style={{ perspective: 500 }}
          >
            {nameParts.map((word, wi) => (
              <span key={wi} className="inline-flex">
                {word.split('').map((ch, i) => (
                  <motion.span
                    key={i}
                    style={{ transformOrigin: '50% 100%', display: 'inline-block' }}
                    initial={{ opacity: 0, y: 40, rotateX: 90 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: 0.3 + (wi * 6 + i) * 0.035, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          <p className="mt-4 font-mono text-base sm:text-lg text-[var(--color-paper)]/70">
            <RoleSwitcher roles={profile.roles} />
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-[var(--color-paper)]/60"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
            className="mt-8 flex items-center justify-center md:justify-start gap-4"
          >
            <a
              href="#contact"
              data-cursor-hover
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-paper)] px-6 py-3 text-sm font-bold text-[var(--color-ink)] transition-transform hover:-translate-y-0.5"
            >
              Démarrer un projet
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#gallery"
              data-cursor-hover
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-[var(--color-paper)]/80 transition-colors hover:border-white/40 hover:text-white"
            >
              Voir le travail
            </a>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#univers"
        data-cursor-hover
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 2 }, y: { delay: 2, duration: 1.8, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 text-[var(--color-paper)]/30 hover:text-[var(--color-paper)]/70"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
