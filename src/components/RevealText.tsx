import { Fragment } from 'react';
import { motion } from 'motion/react';

// No rotateX here on purpose: 3D-transforming live text glyphs triggers a
// rendering bug on some mobile browsers/GPUs (garbled, overlapping
// characters mid-transition). A plain slide + fade is safe everywhere.
const wordVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function RevealText({
  text,
  delay = 0,
  className = '',
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          {/* This wrapper (not the animated word inside it) is the element
              Framer observes for whileInView — an untransformed target keeps
              an accurate bounding box, so it isn't self-clipped-invisible by
              its own overflow-hidden before the reveal has even played. */}
          <motion.span
            className="inline-block overflow-hidden align-top pb-1"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.span
              className="inline-block"
              variants={wordVariants}
              transition={{ duration: 0.5, delay: delay + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          </motion.span>
          {/* Plain sibling space — kept outside the overflow-hidden box so
              it can't be clipped away. */}
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </span>
  );
}
