import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { resume } from '@/data/resume';
import { fadeSlideUp, staggerContainer } from '@/lib/animations';

// First Harvests is experience[0]
const startup = resume.experience[0];

export function StartupSection() {
  return (
    <SectionWrapper
      id="startup"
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
          Startup Experience
        </motion.h2>

        {/* Company card */}
        <motion.div
          className="glass-card rounded-2xl p-8 sm:p-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Card header */}
          <motion.div
            className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
            variants={fadeSlideUp}
            custom={1}
          >
            <div className="flex items-start gap-4">
              {/* Glowing startup badge */}
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-amber-500/40 bg-amber-500/10 text-2xl"
                style={{ boxShadow: '0 0 20px rgba(255,179,0,0.3)' }}
                aria-hidden="true"
              >
                🚀
              </div>

              <div>
                <h3
                  className="font-orbitron text-xl font-bold sm:text-2xl"
                  style={{
                    color: '#ffb300',
                    textShadow: '0 0 7px #ffb300, 0 0 14px #ffb300',
                  }}
                >
                  {startup.company}
                </h3>
                <p className="mt-1 text-base font-semibold text-slate-200">
                  {startup.role}
                </p>
              </div>
            </div>

            {/* Meta info */}
            <div className="flex flex-col gap-1 text-sm text-slate-400 sm:text-right">
              <span className="font-medium text-slate-300">
                {startup.startDate} – {startup.endDate}
              </span>
              {startup.location && (
                <span>📍 {startup.location}</span>
              )}
              <span
                className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 text-xs font-semibold self-start sm:self-end"
                style={{ color: '#ffb300' }}
              >
                ✦ Co-Founder
              </span>
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            className="my-6 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"
            variants={fadeSlideUp}
            custom={2}
            aria-hidden="true"
          />

          {/* About the startup */}
          <motion.p
            className="mb-6 text-sm leading-relaxed text-slate-400 sm:text-base"
            variants={fadeSlideUp}
            custom={3}
          >
            First Harvests was a startup focused on improving inefficiencies in the agricultural supply chain by connecting stakeholders more effectively and streamlining parts of the process. Through the venture, we aimed to reduce friction in supply movement and improve accessibility and coordination. Building it gave me hands-on experience solving real-world problems through technology.
          </motion.p>

          {/* Achievements */}
          <motion.ul
            className="flex flex-col gap-4"
            variants={staggerContainer}
          >
            {startup.bullets.map((bullet, i) => (
              <motion.li
                key={i}
                className="flex gap-3 text-sm text-slate-300 sm:text-base"
                variants={fadeSlideUp}
                custom={i + 4}
              >
                <span
                  className="mt-1 shrink-0 text-base"
                  style={{ color: '#ffb300' }}
                  aria-hidden="true"
                >
                  ▸
                </span>
                <span>{bullet}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
