/**
 * Shared Motion for React timing, easing, and reusable scroll animation variants.
 * Used across About, Education, Skills, Projects, Certificates, Achievements, and Contact.
 */

export const MOTION_EASE = [0.22, 1, 0.36, 1];

export const MOTION_TIMING = {
  fade: 0.48,
  card: 0.56,
  stagger: 0.08,
  hover: 0.22,
};

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_TIMING.card, ease: MOTION_EASE },
  },
};

export const fadeInVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: MOTION_TIMING.fade, ease: MOTION_EASE },
  },
};

export const scaleInVariant = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: MOTION_EASE },
  },
};

export const staggerContainerVariant = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: MOTION_TIMING.stagger,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariant = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: MOTION_EASE },
  },
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 'some',
};
