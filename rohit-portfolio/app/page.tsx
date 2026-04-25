'use client';

import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { StartupSection } from '@/components/sections/StartupSection';
import { InternshipSection } from '@/components/sections/InternshipSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { FeaturedProjectSection } from '@/components/sections/FeaturedProjectSection';
import { RecentProjectsSection } from '@/components/sections/RecentProjectsSection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Navbar } from '@/components/ui/Navbar';
import { StarfieldBackground } from '@/components/ui/StarfieldBackground';

/**
 * Main page — composes all 9 sections in order with scroll-driven animations.
 *
 * Scroll architecture:
 * - HeroSection manages its own useScroll internally (opacity/scale + RocketParticle)
 * - StarfieldBackground is fixed behind all sections below the hero
 * - Navbar is fixed at the top across all sections
 */
export default function Home() {
  return (
    <div className="relative bg-[#0a0a0f]">
      {/* ── Fixed Navbar ── */}
      <Navbar />

      {/* ── Fixed starfield background (visible below the hero) ── */}
      {/*
        The StarfieldBackground uses `absolute inset-0` internally, so we wrap
        it in a `fixed inset-0` container that sits behind all page content.
        pointer-events-none ensures it never blocks interaction.
      */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <StarfieldBackground />
      </div>

      {/* ── Main content ── */}
      <main id="main-content" className="relative z-10">
        {/* 1. Hero — full-viewport black hole scene */}
        <HeroSection />

        {/* 2. About */}
        <AboutSection />

        {/* 3. Startup experience — First Harvests */}
        <StartupSection />

        {/* 4. Internship experience — SPY D Technology */}
        <InternshipSection />

        {/* 5. Skills — neon pill tags by category */}
        <SkillsSection />

        {/* 6. Featured Project — Graph Query System-AI */}
        <FeaturedProjectSection />

        {/* 7. Recent Projects — 3-project grid */}
        <RecentProjectsSection />

        {/* 8. Achievements — TATA award */}
        <AchievementsSection />

        {/* 9. Contact — form + social links */}
        <ContactSection />
      </main>
    </div>
  );
}
