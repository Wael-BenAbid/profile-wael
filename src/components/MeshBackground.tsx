import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export default function MeshBackground() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { damping: 40, stiffness: 60 });
  const sy = useSpring(my, { damping: 40, stiffness: 60 });
  const tx1 = useTransform(sx, (v) => v * 0.04);
  const ty1 = useTransform(sy, (v) => v * 0.04);
  const tx2 = useTransform(sx, (v) => v * -0.03);
  const ty2 = useTransform(sy, (v) => v * -0.03);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.set(e.clientX - window.innerWidth / 2);
      my.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [mx, my]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[var(--color-ink)]" />
      <motion.div
        style={{ x: tx1, y: ty1 }}
        className="absolute top-[-10%] left-[-10%] w-[55%] h-[55%] rounded-full bg-[var(--color-signal)]/20 blur-[130px]"
      />
      <motion.div
        style={{ x: tx2, y: ty2 }}
        className="absolute bottom-[-15%] right-[-10%] w-[55%] h-[55%] rounded-full bg-[var(--color-violet)]/20 blur-[130px]"
      />
      <div className="absolute top-[30%] right-[15%] w-[35%] h-[35%] rounded-full bg-[var(--color-frequency)]/10 blur-[140px]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_60%,transparent_100%)]" />
    </div>
  );
}
