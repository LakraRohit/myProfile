import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';

/**
 * Returns true if the user has enabled the "prefers-reduced-motion" media query.
 * Wraps Framer Motion's built-in hook for consistent usage across the app.
 */
export function useReducedMotion() {
  return useFramerReducedMotion(); // returns true if prefers-reduced-motion: reduce
}
