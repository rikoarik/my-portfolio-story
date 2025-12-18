'use client';

import { motion } from 'framer-motion';
import ConnectedCard from '../ui/ConnectedCard';
import { PROJECTS, STORY } from '@/lib/constants';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }
  }
};

export default function ProjectsIsland() {
  return (
    <section id="island-4" className="island relative overflow-hidden">
      <div className="absolute top-1/2 left-8 -translate-y-1/2 z-0 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[10vw] font-bold text-white tracking-tight whitespace-nowrap">Project & Dampak</span>
      </div>
      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full min-h-screen flex flex-col pt-24 pb-40 md:pt-32 md:pb-48">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-100px' }}
          className="space-y-8 md:space-y-12"
        >
          {/* Header */}
          <ConnectedCard delay={0.1} isLast={false}>
            <motion.div variants={itemVariants}>
              <h2 className="text-white/90 mb-4 md:mb-6 text-3xl md:text-4xl">
                Showcase Projects
              </h2>
              <p className="text-white/55 leading-relaxed text-base sm:text-lg max-w-3xl">
                {STORY.projects.narrative}
              </p>
            </motion.div>
          </ConnectedCard>

          {/* Projects - Improved Grid Layout */}
          <div 
            className="grid pb-16 md:pb-20"
            style={{
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'clamp(1.5rem, 4vw, 2.5rem)',
            } as React.CSSProperties}
          >
            {PROJECTS.map((project, index) => {
              const isFeatured = index === 0;
              return (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: index * 0.08 }}
                  className="flex flex-col w-full"
                >
                  <ConnectedCard
                    delay={0.2 + index * 0.1}
                    isLast={false}
                    className="h-full group"
                  >
                    <motion.div
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      className={`h-full flex flex-col relative overflow-hidden ${isFeatured ? 'p-6 md:p-8' : 'p-5 md:p-6'}`}
                    >
                      {/* Accent indicator */}
                      <div 
                        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      {/* Header */}
                      <div className="mb-4">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h3 className="text-white/90 text-lg md:text-xl font-semibold leading-tight flex-1" style={{ fontFamily: 'var(--font-heading)' }}>
                            {project.title}
                          </h3>
                          {index === 0 && (
                            <span className="px-2.5 py-1 rounded-full border border-[var(--accent)]/30 text-[10px] bg-[var(--accent)]/10 text-[var(--accent)] whitespace-nowrap flex-shrink-0">
                              Featured
                            </span>
                          )}
                        </div>
                        <p className="text-xs md:text-sm font-medium" style={{ color: 'var(--accent)', opacity: 0.9 }}>
                          {project.subtitle}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-white/55 mb-5 leading-relaxed text-sm md:text-base line-clamp-3 flex-1">
                        {project.description}
                      </p>

                      {/* Metrics */}
                      {project.metrics && (
                        <div className="flex gap-4 md:gap-6 mb-5 pb-4 border-b border-white/5">
                          {Object.entries(project.metrics).slice(0, 2).map(([key, value]) => (
                            <div key={key} className="flex-1">
                              <div className="text-lg md:text-xl font-bold mb-0.5" style={{ color: 'var(--accent)' }}>
                                {value}
                              </div>
                              <div className="text-white/35 text-[10px] md:text-xs uppercase tracking-wider">
                                {key}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-1.5 md:gap-2">
                        {project.tech.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="text-[9px] md:text-[10px] px-2 md:px-2.5 py-1 rounded-full text-white/50 border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-[var(--accent)]/30 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 5 && (
                          <span className="text-[9px] md:text-[10px] px-2 md:px-2.5 py-1 text-white/30">
                            +{project.tech.length - 5}
                          </span>
                        )}
                      </div>

                      {/* Hover effect overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/0 to-[var(--accent)]/0 group-hover:from-[var(--accent)]/5 group-hover:to-transparent transition-all duration-300 pointer-events-none rounded-lg" />
                    </motion.div>
                  </ConnectedCard>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom note */}
          <motion.div
            variants={itemVariants}
            className="mt-6 md:mt-8 mb-8 md:mb-12 pt-6 border-t border-white/5"
          >
            <p className="text-white/35 text-xs sm:text-sm text-center">
              Project-project ini digunakan langsung di lapangan, bukan sekadar demo.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Manual Connector for Grid Layout to bridge gap to next island */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-[30vh] -mb-[30vh] z-0" style={{ 
        background: 'linear-gradient(to bottom, var(--accent), var(--accent), transparent)',
        opacity: 0.25,
      } as React.CSSProperties} />
    </section>
  );
}
