'use client';

import { useEffect, useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';

interface RocketParticleProps {
  side: 'left' | 'right';
  scrollProgress: MotionValue<number>;
}

export function RocketParticle({ side, scrollProgress }: RocketParticleProps) {
  const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    setWindowHeight(window.innerHeight);
    const handleResize = () => setWindowHeight(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Y position: 0 at 5% scroll → windowHeight * 0.8 at 100% scroll
  const y = useTransform(
    scrollProgress,
    [0.05, 1],
    [0, windowHeight * 0.8]
  );

  // Opacity: fade in at 5–10%, stay visible, fade out at 90–100%
  const opacity = useTransform(
    scrollProgress,
    [0.05, 0.1, 0.9, 1],
    [0, 1, 1, 0]
  );

  const positionClass = side === 'left' ? 'left-4' : 'right-4';
  // Flip the rocket horizontally for the right side
  const flipStyle = side === 'right' ? { scaleX: -1 } : {};

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed top-0 ${positionClass} z-10 pointer-events-none`}
      style={{ y, opacity, ...flipStyle }}
    >
      {/* SVG Rocket */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_0_8px_rgba(0,245,255,0.8)]"
      >
        {/* Rocket body */}
        <path
          d="M16 2C16 2 10 8 10 18H22C22 8 16 2 16 2Z"
          fill="#00f5ff"
          fillOpacity="0.9"
        />
        {/* Rocket window */}
        <circle cx="16" cy="13" r="2.5" fill="#0a0a0f" stroke="#00f5ff" strokeWidth="1" />
        {/* Left fin */}
        <path d="M10 18L6 24H10V18Z" fill="#ff00ff" fillOpacity="0.8" />
        {/* Right fin */}
        <path d="M22 18L26 24H22V18Z" fill="#ff00ff" fillOpacity="0.8" />
        {/* Exhaust flame */}
        <path
          d="M13 24C13 24 14 28 16 30C18 28 19 24 19 24H13Z"
          fill="#ffb300"
          fillOpacity="0.9"
        />
        <path
          d="M14.5 24C14.5 24 15 27 16 28.5C17 27 17.5 24 17.5 24H14.5Z"
          fill="#ff6600"
          fillOpacity="0.7"
        />
      </svg>
    </motion.div>
  );
}
