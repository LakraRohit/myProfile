import Image from 'next/image';
import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { resume } from '@/data/resume';
import { fadeSlideUp } from '@/lib/animations';

export function AboutSection() {
  return (
    <SectionWrapper
      id="about"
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
          About Me
        </motion.h2>

        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-16 lg:gap-20">
          {/* Profile photo */}
          <motion.div
            className="shrink-0"
            variants={fadeSlideUp}
            custom={1}
          >
            <div className="relative h-48 w-48 rounded-full overflow-hidden border-2 border-cyan-500/40 sm:h-56 sm:w-56 lg:h-64 lg:w-64"
              style={{ boxShadow: '0 0 30px rgba(0,245,255,0.2)' }}
            >
              {resume.contact.profilePhotoUrl !== 'YOUR_PROFILE_PHOTO_URL' ? (
                <Image
                  src={resume.contact.profilePhotoUrl}
                  alt={`${resume.name} profile photo`}
                  fill
                  sizes="(max-width: 768px) 192px, (max-width: 1024px) 224px, 256px"
                  className="object-cover"
                  priority={false}
                  loading="lazy"
                />
              ) : (
                /* Fallback: initials avatar */
                <div className="flex h-full w-full items-center justify-center bg-space-mid">
                  <span
                    className="font-orbitron text-4xl font-bold"
                    style={{
                      color: '#00f5ff',
                      textShadow: '0 0 10px #00f5ff, 0 0 20px #00f5ff',
                    }}
                  >
                    RKL
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Bio content */}
          <div className="flex flex-col gap-6 text-center md:text-left">
            {/* Name & title */}
            <motion.div variants={fadeSlideUp} custom={2}>
              <h3 className="font-orbitron text-2xl font-bold text-slate-100 sm:text-3xl">
                {resume.name}
              </h3>
              <p
                className="mt-1 font-orbitron text-base font-semibold"
                style={{
                  color: '#ff66ff',
                  textShadow: '0 0 7px #ff00ff',
                }}
              >
                {resume.title}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                📍 {resume.location}
              </p>
            </motion.div>

            {/* Summary */}
            <motion.p
              className="text-base leading-relaxed text-slate-300 max-w-2xl"
              variants={fadeSlideUp}
              custom={3}
            >
              {resume.summary}
            </motion.p>

            {/* Contact links */}
            <motion.div
              className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
              variants={fadeSlideUp}
              custom={4}
            >
              {/* Email */}
              <a
                href={`mailto:${resume.contact.email}`}
                className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                aria-label={`Email: ${resume.contact.email}`}
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 text-cyan-400 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                {resume.contact.email}
              </a>

              {/* Phone */}
              <a
                href={`tel:${resume.contact.phone}`}
                className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                aria-label={`Phone: ${resume.contact.phone}`}
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 text-cyan-400 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                {resume.contact.phone}
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
