import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { resume } from '@/data/resume';
import { spotlightReveal } from '@/lib/animations';

const achievement = resume.achievements[0];

export function AchievementsSection() {
  return (
    <SectionWrapper
      id="achievements"
      className="py-20 px-4 sm:px-6 lg:px-8"
      animationVariant="spotlight"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <motion.h2
          className="font-orbitron text-3xl font-bold mb-12 text-center sm:text-4xl"
          style={{
            color: '#ffb300',
            textShadow: '0 0 7px #ffb300, 0 0 14px #ffb300',
          }}
          variants={spotlightReveal}
        >
          Achievements
        </motion.h2>

        {/* Achievement card */}
        <motion.div
          className="max-w-3xl mx-auto"
          variants={spotlightReveal}
        >
          <div
            className="glass-card rounded-2xl p-8 sm:p-10 relative overflow-hidden"
            style={{ boxShadow: '0 0 40px rgba(255,179,0,0.15)' }}
          >
            {/* Decorative amber glow background */}
            <div
              className="absolute inset-0 rounded-2xl opacity-5"
              style={{
                background:
                  'radial-gradient(ellipse at center, #ffb300 0%, transparent 70%)',
              }}
              aria-hidden="true"
            />

            {/* Card content */}
            <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
              {/* Trophy motif */}
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-amber-500/40 bg-amber-500/10 text-4xl mx-auto sm:mx-0"
                style={{ boxShadow: '0 0 25px rgba(255,179,0,0.4)' }}
                aria-hidden="true"
              >
                🏆
              </div>

              <div className="flex flex-col gap-3 text-center sm:text-left">
                {/* Achievement title */}
                <div>
                  <span
                    className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ color: '#ffb300' }}
                  >
                    {achievement.highlight}
                  </span>
                  <h3
                    className="font-orbitron text-xl font-bold sm:text-2xl"
                    style={{
                      color: '#ffb300',
                      textShadow: '0 0 7px #ffb300',
                    }}
                  >
                    {achievement.title}
                  </h3>
                </div>

                {/* Organization */}
                <p className="text-base font-semibold text-slate-200">
                  {achievement.organization}
                </p>

                {/* Description */}
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {achievement.description}
                </p>

                {/* Highlight — T.V. Narendran mention */}
                <div
                  className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4"
                >
                  <p className="text-sm text-slate-300 leading-relaxed">
                    <span
                      className="font-semibold"
                      style={{ color: '#ffb300' }}
                    >
                      ✦ Special Honor:{' '}
                    </span>
                    {achievement.highlight}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
