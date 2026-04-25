import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { fadeSlideUp, fadeIn, spotlightReveal, getReducedVariant } from '@/lib/animations';
import type { Variants } from 'framer-motion';

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  animationVariant?: 'fadeSlideUp' | 'fadeIn' | 'spotlight';
}

const variantMap: Record<string, Variants> = {
  fadeSlideUp,
  fadeIn,
  spotlight: spotlightReveal,
};

export function SectionWrapper({
  id,
  children,
  className = '',
  animationVariant = 'fadeSlideUp',
}: SectionWrapperProps) {
  const prefersReducedMotion = useReducedMotion();
  const baseVariant = variantMap[animationVariant] ?? fadeSlideUp;
  const variant = getReducedVariant(baseVariant, prefersReducedMotion);

  return (
    <motion.section
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={variant}
    >
      {children}
    </motion.section>
  );
}
