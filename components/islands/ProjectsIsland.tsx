'use client';

import { motion } from 'framer-motion';
import { PROJECTS, STORY } from '@/lib/constants';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }
  }
};

export default function ProjectsIsland() {
  return (
    <section id="island-4" className="island lg:!min-w-[160vw] lg:!max-w-[160vw] relative">
      <motion.div
        className="w-full px-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-12 max-w-lg">
          <p className="label text-[#8DC9F4]/70 mb-4">
            {STORY.projects.intro}
          </p>
          <h2 className="text-white/95 mb-4">
            Showcase Projects
          </h2>
          <p className="text-white/50 leading-relaxed">
            {STORY.projects.narrative}
          </p>
        </motion.div>

        {/* Projects - Horizontal scroll cards */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-stretch">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: '-50px' }}
              transition={{
                delay: index * 0.1,
                duration: 0.7,
                ease: [0.4, 0, 0.2, 1] as const
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex-shrink-0 w-full lg:w-[340px]"
              style={{ marginTop: index % 2 === 0 ? '0' : (typeof window !== 'undefined' && window.innerWidth >= 1024 ? '30px' : '0') }}
            >
              <div 
                className="h-full rounded-2xl p-6 border transition-all duration-500"
                style={{
                  borderColor: `${project.color}20`,
                  background: `linear-gradient(135deg, ${project.color}08 0%, transparent 50%)`,
                }}
              >
                {/* Header */}
                <div className="mb-4">
                  <h3 className="text-white/90 text-xl mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                    {project.title}
                  </h3>
                  <p className="label" style={{ color: `${project.color}90` }}>{project.subtitle}</p>
                </div>

                {/* Description */}
                <p className="text-white/50 mb-6 leading-relaxed text-sm">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex gap-6 mb-5">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key}>
                      <div className="text-lg font-semibold" style={{ color: project.color }}>{value}</div>
                      <div className="label text-white/30 text-[10px]">{key}</div>
                    </div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] px-2 py-1 rounded-full text-white/40 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* More projects indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 0.5 }}
            className="flex-shrink-0 w-full lg:w-[200px] flex items-center justify-center py-4 lg:py-0"
          >
            <div className="text-center">
              <p className="text-white/20 text-sm mb-2">+ More projects</p>
              <p className="text-white/10 text-xs">in production</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.p
          variants={itemVariants}
          className="mt-10 text-white/30 text-xs"
        >
          Project-project ini digunakan langsung di lapangan, bukan sekadar demo.
        </motion.p>
      </motion.div>
    </section>
  );
}
