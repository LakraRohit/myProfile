import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { resume } from '@/data/resume';
import { fadeSlideUp, staggerContainer } from '@/lib/animations';

// All non-featured projects
const recentProjects = resume.projects.filter((p) => !p.featured);

export function RecentProjectsSection() {
  return (
    <SectionWrapper
      id="projects"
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
          Recent Projects
        </motion.h2>

        {/* Responsive project grid with staggered entrance */}
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {recentProjects.map((project, i) => (
            <motion.div
              key={project.name}
              variants={fadeSlideUp}
              custom={i + 1}
            >
              <ProjectCard
                name={project.name}
                date={project.date}
                bullets={project.bullets}
                githubUrl={project.githubUrl}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
