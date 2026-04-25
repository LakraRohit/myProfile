import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { FeaturedCard } from '@/components/ui/FeaturedCard';
import { resume } from '@/data/resume';
import { fadeSlideUp } from '@/lib/animations';

// Graph Query System-AI is the featured project
const featuredProject = resume.projects.find((p) => p.featured)!;

export function FeaturedProjectSection() {
  return (
    <SectionWrapper
      id="featured"
      className="py-20 px-4 sm:px-6 lg:px-8"
      animationVariant="fadeSlideUp"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <motion.div
          className="mb-12 text-center"
          variants={fadeSlideUp}
          custom={0}
        >
          <span
            className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: '#00f5ff' }}
          >
            ✦ Featured Project
          </span>
          <h2 className="font-orbitron text-3xl font-bold neon-text-cyan sm:text-4xl">
            Flagship Work
          </h2>
        </motion.div>

        {/* Featured card */}
        <motion.div
          variants={fadeSlideUp}
          custom={1}
          className="max-w-4xl mx-auto"
        >
          <FeaturedCard
            name={featuredProject.name}
            date={featuredProject.date}
            bullets={featuredProject.bullets}
            githubUrl={featuredProject.githubUrl}
            description="An AI-powered system that bridges natural language and graph databases — enabling intuitive querying of complex relational data through intelligent NLP parsing and real-time visualization."
            techStack={featuredProject.techStack ?? []}
          />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
