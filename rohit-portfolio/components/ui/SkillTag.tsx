'use client';

import { motion } from 'framer-motion';
import type { SkillCategory } from '@/data/resume';

interface SkillTagProps {
  name: string;
  category: SkillCategory;
  index: number; // for stagger delay
}

/**
 * Maps a skill category to its neon color class set.
 * cyan  → Programming Languages, Tools & Applications, Non-Technical Skills
 * magenta → Web Development, Skills & Concepts
 * amber → Databases, Additional Proficiencies
 */
function getCategoryColor(category: SkillCategory): {
  text: string;
  border: string;
} {
  switch (category) {
    case 'Programming Languages':
    case 'Tools & Applications':
    case 'Non-Technical Skills':
      return { text: 'neon-text-cyan', border: 'neon-border-cyan' };
    case 'Web Development':
    case 'Skills & Concepts':
      return { text: 'neon-text-magenta', border: 'neon-border-magenta' };
    case 'Databases':
    case 'Additional Proficiencies':
      return { text: 'neon-text-amber', border: 'neon-border-amber' };
    default:
      return { text: 'neon-text-cyan', border: 'neon-border-cyan' };
  }
}

export function SkillTag({ name, category, index }: SkillTagProps) {
  const { text, border } = getCategoryColor(category);

  return (
    <motion.span
      className={`inline-block rounded-full border px-3 py-1 text-sm font-medium ${text} ${border}`}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        delay: index * 0.05,
        duration: 0.3,
        ease: 'easeOut',
      }}
    >
      {name}
    </motion.span>
  );
}
