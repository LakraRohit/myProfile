import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { SkillTag } from '@/components/ui/SkillTag';
import { resume } from '@/data/resume';
import { fadeSlideUp, staggerContainer } from '@/lib/animations';

export function SkillsSection() {
  return (
    <SectionWrapper
      id="skills"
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
          Skills &amp; Technologies
        </motion.h2>

        {/* Skill groups */}
        <div className="flex flex-col gap-10">
          {resume.skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
            >
              {/* Category heading */}
              <motion.h3
                className="mb-4 font-orbitron text-sm font-semibold uppercase tracking-widest text-slate-400 sm:text-base"
                variants={fadeSlideUp}
                custom={groupIndex}
              >
                {group.category}
              </motion.h3>

              {/* Skill tags with staggered wave animation */}
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, skillIndex) => (
                  <SkillTag
                    key={skill}
                    name={skill}
                    category={group.category}
                    index={skillIndex}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
