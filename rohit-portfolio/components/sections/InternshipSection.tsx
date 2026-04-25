import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { resume } from '@/data/resume';
import { fadeSlideUp, staggerContainer } from '@/lib/animations';

// SPY D Technology is experience[1]
const internship = resume.experience[1];

// Technologies extracted from the internship bullets
const technologies = [
  'React',
  'Node.js',
  'Express',
  'Tailwind',
  'DaisyUI',
  'RESTful APIs',
  'Authentication',
  'MongoDB',
  'Java',
  'DSA',
];

export function InternshipSection() {
  return (
    <SectionWrapper
      id="internship"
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
          Internship Experience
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
              {/* Internship badge */}
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-cyan-500/40 bg-cyan-500/10 text-2xl"
                style={{ boxShadow: '0 0 20px rgba(0,245,255,0.25)' }}
                aria-hidden="true"
              >
                💻
              </div>

              <div>
                <h3
                  className="font-orbitron text-xl font-bold sm:text-2xl neon-text-cyan"
                >
                  {internship.company}
                </h3>
                <p className="mt-1 text-base font-semibold text-slate-200">
                  {internship.role}
                </p>
              </div>
            </div>

            {/* Meta info */}
            <div className="flex flex-col gap-1 text-sm text-slate-400 sm:text-right">
              <span className="font-medium text-slate-300">
                {internship.startDate} – {internship.endDate}
              </span>
              {internship.location && (
                <span>📍 {internship.location}</span>
              )}
              <span
                className="inline-flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-0.5 text-xs font-semibold self-start sm:self-end neon-text-cyan"
              >
                ✦ Internship
              </span>
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            className="my-6 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
            variants={fadeSlideUp}
            custom={2}
            aria-hidden="true"
          />

          {/* Responsibilities */}
          <motion.ul
            className="flex flex-col gap-4 mb-8"
            variants={staggerContainer}
          >
            {internship.bullets.map((bullet, i) => (
              <motion.li
                key={i}
                className="flex gap-3 text-sm text-slate-300 sm:text-base"
                variants={fadeSlideUp}
                custom={i + 3}
              >
                <span
                  className="mt-1 shrink-0 neon-text-cyan"
                  aria-hidden="true"
                >
                  ▸
                </span>
                <span>{bullet}</span>
              </motion.li>
            ))}
          </motion.ul>

          {/* Technologies */}
          <motion.div variants={fadeSlideUp} custom={7}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-cyan-500/30 bg-cyan-500/5 px-3 py-1 text-xs font-medium text-cyan-300 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
