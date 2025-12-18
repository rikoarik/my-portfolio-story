'use client';

import { motion } from 'framer-motion';
import ConnectedCard from '../ui/ConnectedCard';

import { STORY, FREELANCE_SKILLS } from '@/lib/constants';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }
  }
};

export default function FreelanceIsland() {
  return (
    <section id="island-2" className="island relative overflow-hidden">
      <div className="absolute top-8 right-8 z-0 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[10vw] font-bold text-white tracking-tight whitespace-nowrap">Freelance</span>
      </div>
      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full px-6 md:px-12 h-full flex flex-col justify-center pt-0 pb-0 overflow-hidden">
        <ConnectedCard delay={0.1} isLast={false} connectToNextIsland={true}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: '-100px' }}
            className="flex flex-col gap-12"
          >
            {/* Part 1: The Impact Statement (Asymmetric Split) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <motion.h2 variants={itemVariants} className="text-white/90 text-5xl lg:text-7xl font-bold leading-[0.9] tracking-tight mb-6">
                  End-to-End<br />
                  <span className="text-transparent bg-clip-text" style={{ 
                    backgroundImage: 'linear-gradient(to right, var(--accent-secondary), var(--accent-green))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  } as React.CSSProperties}>Ownership</span>
                </motion.h2>
              </div>
              <div className="lg:col-span-4 pb-2">
                <motion.p variants={itemVariants} className="text-white/60 text-lg leading-relaxed border-l-2 pl-6" style={{ borderColor: 'var(--accent-green)', borderOpacity: 0.3 } as React.CSSProperties}>
                  {STORY.freelance.narrative}
                </motion.p>
              </div>
            </div>

            {/* Part 2: The Responsibility (Key Insight) */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              <div className="p-8 rounded-2xl border flex flex-col justify-center" style={{ borderColor: 'var(--accent-green)', backgroundColor: 'var(--accent-green)', borderOpacity: 0.2, backgroundOpacity: 0.05 } as React.CSSProperties}>
                <p className="text-white/80 text-xl lg:text-2xl font-serif italic leading-relaxed">
                  &quot;Setiap bug, error, dan review buruk adalah tanggung jawab saya sendiri.&quot;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-px flex-1" style={{ backgroundColor: 'var(--accent-green)', opacity: 0.2 }} />
                  <span className="text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--accent-secondary)' }}>The Freelance Reality</span>
                </div>
              </div>

              {/* Skills Cloud - Dynamic Layout */}
              <div className="flex flex-col justify-center">
                <p className="label mb-6 font-mono text-xs" style={{ color: 'var(--accent)', opacity: 0.6 }}>/// ACQUIRED_SKILLSET</p>
                <div className="flex flex-wrap gap-3">
                  {FREELANCE_SKILLS.map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + index * 0.05 }}
                      whileHover={{ y: -2, color: "#fff" }}
                      className={`
                            px-4 py-2 rounded-full border text-sm sm:text-base transition-all cursor-default
                            ${index === 0 || index === 4 ? '' : 'bg-white/[0.03] border-white/10 text-white/50'}
                      style={index === 0 || index === 4 ? {
                        backgroundColor: 'var(--accent)',
                        borderColor: 'var(--accent)',
                        color: 'var(--accent)',
                        opacity: 0.1,
                        borderOpacity: 0.3,
                      } as React.CSSProperties : {}}
                          `}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>

          </motion.div>
        </ConnectedCard>
      </div>
    </section>
  );
}
