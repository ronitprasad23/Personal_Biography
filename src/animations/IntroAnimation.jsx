import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

/**
 * Short, premium intro reveal (~1.2s) that plays on every fresh page load
 * and gracefully skips when prefers-reduced-motion is enabled.
 */
export default function IntroAnimation({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      onComplete?.();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1150);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion, onComplete]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = '';
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#151515]"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-baseline font-heading text-5xl font-bold tracking-tight text-white sm:text-6xl"
            >
              <span>RONIT</span>
              <span className="text-[#36B9E9]">.</span>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-[2px] w-28 origin-center rounded-full bg-gradient-to-r from-[#36B9E9] to-[#A879D8]"
            />

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs font-medium tracking-[0.26em] text-[#B8B8B8] uppercase"
            >
              Data &amp; Business Analysis
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
