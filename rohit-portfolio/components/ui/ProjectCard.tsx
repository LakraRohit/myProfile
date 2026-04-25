'use client';

import { motion } from 'framer-motion';

export interface ProjectCardProps {
  name: string;
  date: string;
  bullets: string[];
  githubUrl: string;
}

export function ProjectCard({ name, date, bullets, githubUrl }: ProjectCardProps) {
  return (
    <motion.div
      className="glass-card rounded-xl p-6 backdrop-blur-sm bg-white/5 border border-cyan-500/20 flex flex-col gap-4"
      whileHover={{
        y: -8,
        boxShadow: '0 0 30px rgba(0,245,255,0.3)',
      }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-orbitron text-lg font-semibold neon-text-cyan leading-tight">
          {name}
        </h3>
        <span className="shrink-0 text-xs text-slate-400">{date}</span>
      </div>

      {/* Bullet list */}
      <ul className="flex flex-col gap-2 text-sm text-slate-300">
        {bullets.map((bullet, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-1 shrink-0 text-cyan-400">▸</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Project link */}
      <div className="mt-auto pt-2">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
          aria-label={`View ${name} live demo`}
        >
          {/* External link icon */}
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          View Project
        </a>
      </div>
    </motion.div>
  );
}
