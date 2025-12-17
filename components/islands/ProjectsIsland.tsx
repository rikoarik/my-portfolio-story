'use client';

import { motion } from 'framer-motion';
import { PROJECTS, STORY } from '@/lib/constants';
import TiltCard from '../ui/TiltCard';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] }
  }
};

export default function ProjectsIsland() {
  return (
    <section id="island-2" className="island !min-w-[140vw] !max-w-[140vw] relative">
      <motion.div 
        className="w-full px-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-12 max-w-lg">
          <p className="label text-emerald-500/70 mb-4">
            {STORY.projects.intro}
          </p>
          <h2 className="text-white/95 mb-4">
            Apps
          </h2>
          <p className="text-white/40 leading-relaxed">
            {STORY.projects.narrative}
          </p>
        </motion.div>

        {/* Projects */}
        <div className="flex gap-8 items-start">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: '-50px' }}
              transition={{ 
                delay: index * 0.1, 
                duration: 0.7,
                ease: [0.4, 0, 0.2, 1]
              }}
              className="flex-shrink-0 w-[360px]"
              style={{ marginTop: index % 2 === 0 ? '0' : '40px' }}
            >
              <TiltCard glareColor="rgba(16,185,129,0.08)">
                <div className="glass rounded-2xl p-6">
                  <div className="mb-4">
                    <h3 className="text-white/90 mb-1 normal-case">
                      {project.title}
                    </h3>
                    <p className="label text-emerald-500/60">{project.subtitle}</p>
                  </div>

                  <p className="text-white/45 mb-6 leading-relaxed text-sm">
                    {project.description}
                  </p>

                  <div className="flex gap-6 mb-5">
                    {Object.entries(project.metrics).slice(0, 2).map(([key, value]) => (
                      <div key={key}>
                        <div className="text-xl font-bold text-white/80">{value}</div>
                        <div className="label text-white/30">{key}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech}
                        className="text-xs px-3 py-1 rounded-full text-white/40 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
