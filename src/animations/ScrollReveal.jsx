import { createContext, useContext, useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  MOTION_EASE,
  MOTION_TIMING,
  VIEWPORT_CONFIG,
  staggerContainerVariant,
  staggerItemVariant,
} from './motionVariants';

// Tracks whether an ancestor <StaggerGroup> has already entered view so dynamically
// hydrated items (e.g. rows fetched from Django API after mount) never stay stuck at opacity: 0.
const StaggerVisibilityContext = createContext({ hasEntered: false });

/**
 * Reusable scroll-triggered reveal wrapper supporting fadeUp, fadeIn, and scaleIn.
 * Automatically disables transform movement when prefers-reduced-motion is enabled.
 */
export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  duration = MOTION_TIMING.card,
  variant = 'fadeUp',
  once = true,
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial =
    variant === 'fadeIn'
      ? { opacity: 0 }
      : variant === 'scaleIn'
        ? { opacity: 0, scale: 0.92 }
        : { opacity: 0, y };

  const whileInView =
    variant === 'fadeIn'
      ? { opacity: 1 }
      : variant === 'scaleIn'
        ? { opacity: 1, scale: 1 }
        : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      viewport={{ once, amount: 'some' }}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Reusable stagger container for sequential card, tag, or list-item reveals.
 * Safe for async API hydration: newly mounted children always animate into view
 * instead of getting stuck at hidden opacity: 0.
 */
export function StaggerGroup({
  children,
  className = '',
  staggerDelay = MOTION_TIMING.stagger,
  delayChildren = 0.04,
  as = 'div',
}) {
  const prefersReducedMotion = useReducedMotion();
  const groupRef = useRef(null);
  const isInView = useInView(groupRef, VIEWPORT_CONFIG);
  const Component = motion[as] || motion.div;

  if (prefersReducedMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <StaggerVisibilityContext.Provider value={{ hasEntered: isInView }}>
      <Component
        ref={groupRef}
        variants={{
          ...staggerContainerVariant,
          visible: {
            transition: { staggerChildren: staggerDelay, delayChildren },
          },
        }}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className={className}
      >
        {children}
      </Component>
    </StaggerVisibilityContext.Provider>
  );
}

/**
 * Child item inside a <StaggerGroup>.
 * Explicitly animates to "visible" if its parent group has already entered the viewport.
 */
export function StaggerItem({ children, className = '', as = 'div', y = 14 }) {
  const prefersReducedMotion = useReducedMotion();
  const { hasEntered } = useContext(StaggerVisibilityContext);
  const Component = motion[as] || motion.div;

  if (prefersReducedMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <Component
      variants={{
        ...staggerItemVariant,
        hidden: { opacity: 0, y },
      }}
      initial={hasEntered ? { opacity: 0, y } : undefined}
      animate={hasEntered ? 'visible' : undefined}
      transition={{ duration: 0.42, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
}

/**
 * Scroll-linked vertical timeline spine that draws top-to-bottom as the user scrolls.
 */
export function TimelineTrack({ targetRef, className = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 78%', 'end 68%'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      {/* Subtle static guide rail */}
      <div
        className={`pointer-events-none absolute top-2 bottom-2 w-[1px] bg-[#383838]/45 ${className}`}
        aria-hidden="true"
      />
      {/* Scroll-drawn gradient accent rail */}
      <motion.div
        style={{ scaleY: prefersReducedMotion ? 1 : scaleY }}
        className={`pointer-events-none absolute top-2 bottom-2 w-[1.5px] origin-top bg-gradient-to-b from-[#36B9E9] via-[#A879D8]/80 to-[#36B9E9]/35 ${className}`}
        aria-hidden="true"
      />
    </>
  );
}
