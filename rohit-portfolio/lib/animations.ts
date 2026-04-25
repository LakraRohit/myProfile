import type { Variants } from 'framer-motion';

/**
 * Fade and slide up animation variant.
 * Supports custom stagger index via the `custom` prop.
 */
export const fadeSlideUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
};

/**
 * Stagger container variant — staggers children by 80ms.
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/**
 * Spotlight reveal animation — scales up from 80% with a blur effect.
 */
export const spotlightReveal: Variants = {
  hidden: { opacity: 0, scale: 0.8, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.8 },
  },
};

/**
 * Simple fade-in variant.
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

/**
 * Returns a static (no-animation) variant when reduced motion is preferred.
 * The returned variant transitions immediately to the visible state with no movement.
 *
 * @param variant - The original animation variant
 * @param prefersReducedMotion - Whether the user prefers reduced motion
 */
export function getReducedVariant(
  variant: Variants,
  prefersReducedMotion: boolean | null
): Variants {
  if (!prefersReducedMotion) {
    return variant;
  }

  // Return a static variant that jumps directly to visible state
  return {
    hidden: { opacity: 1, y: 0, scale: 1, filter: 'none' },
    visible: { opacity: 1, y: 0, scale: 1, filter: 'none', transition: { duration: 0 } },
  };
}
