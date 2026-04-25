'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import type { ProjectCardProps } from './ProjectCard';

interface FeaturedCardProps extends ProjectCardProps {
  description: string;
  techStack: string[];
}

export function FeaturedCard({
  name,
  date,
  bullets,
  githubUrl,
  description,
  techStack,
}: FeaturedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Motion values for 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Map mouse position to ±15 degree rotation
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    // Normalize to [-0.5, 0.5]
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    /* Outer wrapper: animated rotating conic-gradient border */
    <div className="gradient-border p-[2px] rounded-xl">
      <motion.div
        ref={cardRef}
        className="glass-card rounded-xl p-8 backdrop-blur-sm bg-white/5 border border-cyan-500/20 flex flex-col gap-6"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          perspective: 1000,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ boxShadow: '0 0 40px rgba(0,245,255,0.4)' }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="font-orbitron text-xl font-bold neon-text-cyan leading-tight sm:text-2xl">
            {name}
          </h3>
          <span className="shrink-0 text-sm text-slate-400">{date}</span>
        </div>

        {/* Description */}
        <p className="text-slate-300 text-base leading-relaxed">{description}</p>

        {/* Bullet list */}
        <ul className="flex flex-col gap-3 text-sm text-slate-300">
          {bullets.map((bullet, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1 shrink-0 neon-text-cyan">▸</span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        {techStack.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Project link */}
        <div className="mt-auto pt-2">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
            aria-label={`View ${name} live demo`}
          >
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
    </div>
  );
}
