import { useState } from 'react';
import { motion } from 'motion/react';
import { Home, User, Layers, Grid3x3, MessageSquare, Lock } from 'lucide-react';

const links = [
  { href: '#home', label: 'Accueil', icon: Home },
  { href: '#univers', label: 'Univers', icon: User },
  { href: '#skills', label: 'Compétences', icon: Layers },
  { href: '#gallery', label: 'Galerie', icon: Grid3x3 },
  { href: '#contact', label: 'Contact', icon: MessageSquare },
];

export default function Dock() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.6, ease: 'easeOut' }}
      className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 rounded-2xl border border-white/10 bg-white/5 px-2 py-2 backdrop-blur-xl shadow-2xl shadow-black/40"
    >
      {links.map(({ href, label, icon: Icon }) => (
        <a
          key={href}
          href={href}
          data-cursor-hover
          onMouseEnter={() => setHovered(href)}
          onMouseLeave={() => setHovered(null)}
          className="relative flex flex-col items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl text-[var(--color-paper)]/60 hover:text-[var(--color-paper)] hover:bg-white/10 transition-colors"
        >
          <Icon size={18} strokeWidth={1.75} />
          {hovered === href && (
            <motion.span
              layoutId="dock-tooltip"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute -top-9 whitespace-nowrap rounded-md bg-[var(--color-paper)] px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--color-ink)]"
            >
              {label}
            </motion.span>
          )}
        </a>
      ))}
      <div className="mx-1 h-6 w-px bg-white/10" />
      <a
        href="/admin"
        data-cursor-hover
        onMouseEnter={() => setHovered('/admin')}
        onMouseLeave={() => setHovered(null)}
        className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl text-[var(--color-paper)]/40 hover:text-[var(--color-signal)] hover:bg-white/10 transition-colors"
      >
        <Lock size={16} strokeWidth={1.75} />
        {hovered === '/admin' && (
          <motion.span
            layoutId="dock-tooltip"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-9 whitespace-nowrap rounded-md bg-[var(--color-paper)] px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--color-ink)]"
          >
            Admin
          </motion.span>
        )}
      </a>
    </motion.nav>
  );
}
