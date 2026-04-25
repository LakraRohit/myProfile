'use client';

import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { resume } from '@/data/resume';
import { fadeSlideUp, staggerContainer } from '@/lib/animations';

export function ContactSection() {
  return (
    <SectionWrapper
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8"
      animationVariant="fadeSlideUp"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <motion.h2
          className="font-orbitron text-3xl font-bold neon-text-cyan mb-12 text-center sm:text-4xl"
          variants={fadeSlideUp}
          custom={0}
        >
          Get In Touch
        </motion.h2>

        {/* Two-column layout */}
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">

          {/* LEFT: Contact info & social links */}
          <motion.div
            className="flex flex-col gap-8 lg:flex-1"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {/* Direct contact */}
            <motion.div variants={fadeSlideUp} custom={1}>
              <h3 className="font-orbitron text-lg font-semibold text-slate-200 mb-4">
                Direct Contact
              </h3>
              <div className="flex flex-col gap-3">
                {/* Email */}
                <a
                  href={`mailto:${resume.contact.email}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-700/50 bg-white/3 px-4 py-3 text-sm text-slate-300 transition-all hover:border-cyan-500/40 hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  aria-label={`Email: ${resume.contact.email}`}
                >
                  <svg aria-hidden="true" className="h-5 w-5 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="truncate">{resume.contact.email}</span>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${resume.contact.phone}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-700/50 bg-white/3 px-4 py-3 text-sm text-slate-300 transition-all hover:border-cyan-500/40 hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  aria-label={`Phone: ${resume.contact.phone}`}
                >
                  <svg aria-hidden="true" className="h-5 w-5 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>{resume.contact.phone}</span>
                </a>
              </div>
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeSlideUp} custom={2}>
              <h3 className="font-orbitron text-lg font-semibold text-slate-200 mb-4">
                Find Me Online
              </h3>
              <div className="flex flex-col gap-3">
                {/* LinkedIn */}
                <a
                  href={resume.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex items-center gap-3 rounded-xl border border-slate-700/50 bg-white/3 px-4 py-3 text-sm text-slate-300 transition-all hover:border-cyan-500/40 hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <svg aria-hidden="true" className="h-5 w-5 text-cyan-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>

                {/* GitHub */}
                <a
                  href={resume.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex items-center gap-3 rounded-xl border border-slate-700/50 bg-white/3 px-4 py-3 text-sm text-slate-300 transition-all hover:border-cyan-500/40 hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <svg aria-hidden="true" className="h-5 w-5 text-cyan-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Big planet with two orbiting moons */}
          <motion.div
            className="flex items-center justify-center lg:flex-1"
            variants={fadeSlideUp}
            custom={3}
            aria-hidden="true"
          >
            <div className="relative flex items-center justify-center" style={{ width: 320, height: 320 }}>

              {/* Outer orbit ring — cyan moon */}
              <div
                className="orbit-12s absolute rounded-full border border-cyan-500/25"
                style={{ width: 300, height: 300 }}
              >
                {/* Cyan orbiting moon */}
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-6 rounded-full"
                  style={{
                    background: 'radial-gradient(circle at 35% 35%, #00f5ff, #003344)',
                    boxShadow: '0 0 12px #00f5ff, 0 0 24px rgba(0,245,255,0.4)',
                  }}
                />
              </div>

              {/* Middle orbit ring — magenta moon */}
              <div
                className="orbit-8s-r absolute rounded-full"
                style={{
                  width: 200,
                  height: 200,
                  border: '1px solid rgba(255,0,255,0.25)',
                }}
              >
                {/* Magenta orbiting moon */}
                <div
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-5 rounded-full"
                  style={{
                    background: 'radial-gradient(circle at 35% 35%, #ff66ff, #330033)',
                    boxShadow: '0 0 10px #ff00ff, 0 0 20px rgba(255,0,255,0.4)',
                  }}
                />
              </div>

              {/* Inner orbit ring — amber accent */}
              <div
                className="orbit-5s absolute rounded-full"
                style={{
                  width: 120,
                  height: 120,
                  border: '1px solid rgba(255,179,0,0.2)',
                }}
              >
                {/* Amber orbiting dot */}
                <div
                  className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full"
                  style={{
                    background: '#ffb300',
                    boxShadow: '0 0 8px #ffb300',
                  }}
                />
              </div>

              {/* Central big planet */}
              <div
                className="relative h-20 w-20 rounded-full"
                style={{
                  background: 'radial-gradient(circle at 35% 30%, #1a4a6e, #0a0a2e)',
                  boxShadow: '0 0 30px rgba(0,245,255,0.35), 0 0 60px rgba(0,245,255,0.15), inset 0 0 20px rgba(0,245,255,0.1)',
                }}
              >
                {/* Planet ring / equator band */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, transparent 40%, rgba(0,245,255,0.15) 50%, transparent 60%)',
                  }}
                />
                {/* Highlight */}
                <div
                  className="absolute top-3 left-4 h-4 w-6 rounded-full opacity-40"
                  style={{ background: 'radial-gradient(circle, #00f5ff, transparent)' }}
                />
              </div>

              {/* Subtle glow behind the whole system */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(0,245,255,0.04) 0%, transparent 70%)',
                }}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </SectionWrapper>
  );
}
