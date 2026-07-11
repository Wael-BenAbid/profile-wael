import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export default function MagicIcon({
  children,
  delay = 0,
  float = true,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  float?: boolean;
  className?: string;
}) {
  return (
    <motion.span
      className={`inline-flex ${className}`}
      initial={{ opacity: 0, scale: 0.3, rotate: -130 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 220, damping: 14, delay }}
    >
      <motion.span
        className="inline-flex"
        animate={float ? { y: [0, -5, 0] } : undefined}
        transition={float ? { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.6 } : undefined}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
