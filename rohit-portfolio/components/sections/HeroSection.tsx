'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { BlackHoleScene, WebGLFallback } from '@/components/three';
import { RocketParticle } from '@/components/ui/RocketParticle';
import { resume } from '@/data/resume';
import { useWebGL } from '@/hooks/useWebGL';

export function HeroSection() {
  const { scrollYProgress } = useScroll();

  // Hero fade-out and zoom-out as user scrolls
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.15]);

  const isWebGLSupported = useWebGL();

  function handleExploreClick() {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <section
      id="hero"
      className="relative h-screen overflow-hidden"
      aria-label="Hero section"
    >
      {/* Three.js Black Hole Background */}
      <div className="absolute inset-0" aria-hidden="true">
        {isWebGLSupported ? <BlackHoleScene /> : <WebGLFallback />}
      </div>

      {/* Dark overlay for text readability */}
      <div
        className="absolute inset-0 bg-black/30"
        aria-hidden="true"
      />

      {/* Hero content overlay */}
      <motion.div
        className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center"
        style={{ opacity: heroOpacity, scale: heroScale }}
      >
        {/* Name */}
        <motion.h1
          className="font-orbitron text-4xl font-black tracking-wider sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
          style={{
            color: '#00f5ff',
            textShadow:
              '0 0 7px #00f5ff, 0 0 10px #00f5ff, 0 0 21px #00f5ff, 0 0 42px #00f5ff',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {resume.name}
        </motion.h1>

        {/* Title */}
        <motion.p
          className="mt-4 font-orbitron text-lg font-semibold tracking-widest sm:text-xl md:text-2xl"
          style={{
            color: '#ff66ff',
            textShadow:
              '0 0 7px #ff00ff, 0 0 10px #ff00ff, 0 0 21px #ff00ff',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          {resume.title}
        </motion.p>

        {/* Location */}
        <motion.p
          className="mt-2 text-sm tracking-widest text-slate-400 sm:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
        >
          📍 {resume.location}
        </motion.p>

        {/* CTA Button */}
        <motion.button
          onClick={handleExploreClick}
          className="mt-10 rounded-full border border-cyan-500/60 bg-cyan-500/10 px-8 py-3 font-orbitron text-sm font-semibold tracking-widest text-cyan-300 backdrop-blur-sm transition-all hover:bg-cyan-500/25 hover:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          style={{
            boxShadow: '0 0 15px rgba(0,245,255,0.3)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
          whileHover={{
            boxShadow: '0 0 30px rgba(0,245,255,0.6)',
            scale: 1.05,
          }}
          whileTap={{ scale: 0.97 }}
        >
          Explore My Universe
        </motion.button>

        {/* Social Links */}
        <motion.div
          className="mt-8 flex items-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
        >
          {/* LinkedIn */}
          <a
            href={resume.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
          >
            {/* LinkedIn icon */}
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>

          <span className="text-slate-600" aria-hidden="true">|</span>

          {/* GitHub */}
          <a
            href={resume.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
          >
            {/* GitHub icon */}
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            GitHub
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <motion.div
            className="flex flex-col items-center gap-1 text-slate-500"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-xs tracking-widest">SCROLL</span>
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Rocket Particles */}
      <RocketParticle side="left" scrollProgress={scrollYProgress} />
      <RocketParticle side="right" scrollProgress={scrollYProgress} />
    </section>
  );
}
