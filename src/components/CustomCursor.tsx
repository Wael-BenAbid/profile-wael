import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 30, stiffness: 400, mass: 0.5 });
  const springY = useSpring(y, { damping: 30, stiffness: 400, mass: 0.5 });
  const [active, setActive] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX - 4);
      y.set(e.clientY - 4);
      if (hidden) setHidden(false);
    };
    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setActive(!!target.closest('a, button, [data-cursor-hover]'));
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
    };
  }, [hidden, x, y]);

  return (
    <div className="hidden md:block">
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-[var(--color-signal)] pointer-events-none z-[100]"
        style={{ x: springX, y: springY, opacity: hidden ? 0 : 1 }}
      />
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[var(--color-paper)]/40 pointer-events-none z-[99] mix-blend-difference"
        style={{ x: springX, y: springY, opacity: hidden ? 0 : 1, translate: '-50% -50%' }}
        animate={{ width: active ? 56 : 28, height: active ? 56 : 28 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      />
    </div>
  );
}
