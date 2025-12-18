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
      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full min-h-screen flex flex-col pt-8 pb-[calc(104px+10rem)] md:pt-10 md:pb-[calc(104px+12rem)]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-100px' }}
          className="space-y-6 md:space-y-8"
        >
          {/* Header */}
          <ConnectedCard delay={0.1} isLast={false}>
            <motion.div variants={itemVariants} className="py-2">
              <h2 className="text-white/90 mb-2 text-2xl md:text-3xl font-semibold">
                Showcase Projects
              </h2>
              <p className="text-white/55 leading-relaxed text-sm sm:text-base max-w-3xl">
                {STORY.projects.narrative}
              </p>
            </motion.div>
          </ConnectedCard>

          {/* Projects Layout: Featured Left + Grid Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
            {/* Featured Project - Left Column */}
            {PROJECTS.filter(p => p.id === 1).map((featured) => (
              <motion.div
                key={featured.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="lg:col-span-5 flex flex-col"
              >
                <ConnectedCard delay={0.2} isLast={false} className="h-full group">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="h-full flex flex-col relative overflow-hidden p-6 md:p-8"
                  >
                    {/* Accent indicator */}
                    <div 
                      className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />

                    {/* Featured Badge */}
                    <div className="mb-4">
                      <span className="px-3 py-1.5 rounded-full border border-[var(--accent)]/40 text-xs bg-[var(--accent)]/10 text-[var(--accent)] font-medium">
                        Featured
                      </span>
                    </div>

                    {/* Header */}
                    <div className="mb-6">
                      <h3 className="text-white/90 text-2xl md:text-3xl font-semibold leading-tight mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                        {featured.title}
                      </h3>
                      <p className="text-sm md:text-base font-medium" style={{ color: 'var(--accent)', opacity: 0.9 }}>
                        {featured.subtitle}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-white/55 mb-6 leading-relaxed text-base md:text-lg flex-1">
                      {featured.description}
                    </p>

                    {/* Metrics */}
                    {featured.metrics && (
                      <div className="flex gap-6 md:gap-8 mb-6 pb-6 border-b border-white/5">
                        {Object.entries(featured.metrics).slice(0, 2).map(([key, value]) => (
                          <div key={key}>
                            <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: 'var(--accent)' }}>
                              {value}
                            </div>
                            <div className="text-white/35 text-xs uppercase tracking-wider">
                              {key}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2">
                      {featured.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-3 py-1.5 rounded-full text-white/50 border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-[var(--accent)]/30 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Hover effect overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/0 to-[var(--accent)]/0 group-hover:from-[var(--accent)]/5 group-hover:to-transparent transition-all duration-300 pointer-events-none rounded-lg" />
                  </motion.div>
                </ConnectedCard>
              </motion.div>
            ))}

            {/* Other Projects Grid - Right Column */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
              {PROJECTS.filter(p => p.id !== 1).map((project, index) => (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: index * 0.08 }}
                  className="flex flex-col"
                >
                  <ConnectedCard
                    delay={0.3 + index * 0.1}
                    isLast={false}
                    className="h-full group"
                  >
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      className="h-full flex flex-col relative overflow-hidden p-5 md:p-6"
                    >
                      {/* Accent indicator */}
                      <div 
                        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      {/* Header */}
                      <div className="mb-4">
                        <h3 className="text-white/90 text-lg md:text-xl font-semibold leading-tight mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                          {project.title}
                        </h3>
                        <p className="text-xs md:text-sm font-medium" style={{ color: 'var(--accent)', opacity: 0.9 }}>
                          {project.subtitle}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-white/55 mb-4 leading-relaxed text-sm line-clamp-2 flex-1">
                        {project.description}
                      </p>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-1.5 mt-auto">
                        {project.tech.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] px-2 py-1 rounded-full text-white/50 border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-[var(--accent)]/30 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 3 && (
                          <span className="text-[10px] px-2 py-1 text-white/30">
                            +{project.tech.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Hover effect overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/0 to-[var(--accent)]/0 group-hover:from-[var(--accent)]/5 group-hover:to-transparent transition-all duration-300 pointer-events-none rounded-lg" />
                    </motion.div>
                  </ConnectedCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom note */}
          <motion.div
            variants={itemVariants}
            className="mt-6 md:mt-8 mb-12 md:mb-16 pt-6 border-t border-white/5"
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
