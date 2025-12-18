'use client';

import { motion } from 'framer-motion';
import ConnectedCard from '../ui/ConnectedCard';
import { STORY, ARCHITECTURE_PATTERNS } from '@/lib/constants';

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

export default function ArchitectureIsland() {
  return (
    <section id="island-6" className="island relative overflow-hidden">
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-0 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[10vw] font-bold text-white tracking-tight whitespace-nowrap">Arsitektur</span>
      </div>
      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full px-6 md:px-12 h-full flex flex-col justify-center pt-0 pb-0 overflow-hidden">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-100px' }}
          className="flex flex-col gap-6"
        >
          {/* Top Section: Asymmetric Header */}
          <ConnectedCard delay={0.1} isLast={false}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4">
                <motion.h2 variants={itemVariants} className="text-white/90 text-4xl lg:text-5xl font-light tracking-tight m-0">
                  Engineering<br />
                  <span className="font-bold">Mindset</span>
                </motion.h2>
              </div>
              <div className="lg:col-span-8">
                <motion.p variants={itemVariants} className="text-white/55 leading-relaxed text-lg border-l-2 border-white/5 pl-8">
                  {STORY.architecture.narrative}
                </motion.p>
              </div>
            </div>
          </ConnectedCard>

          {/* Middle Section: The Patterns Schematic */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ARCHITECTURE_PATTERNS.map((pattern, index) => (
              <ConnectedCard
                key={pattern.name}
                delay={0.2 + index * 0.1}
                isLast={false}
                className="h-full group"
              >
                <motion.div
                  variants={itemVariants}
                  className="flex flex-col h-full p-2"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-mono text-xs uppercase tracking-widest border px-2 py-0.5 rounded" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', opacity: 0.4, borderOpacity: 0.2 } as React.CSSProperties}>
                      {pattern.platform}
                    </span>
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20 transition-colors" onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--accent)';
                    }} onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                    }} />
                  </div>

                  <div className="flex-1 flex items-end">
                    <p className="text-white/90 text-2xl font-light group-hover:pl-2 transition-all duration-300">
                      {pattern.name.split(' ')[0]}
                      <span className="font-bold block text-white/40 group-hover:text-white/70 transition-colors">
                        {pattern.name.split(' ').slice(1).join(' ')}
                      </span>
                    </p>
                  </div>
                </motion.div>
              </ConnectedCard>
            ))}
          </div>

          {/* Bottom Card: Goals (High Contrast Footer) */}
          <ConnectedCard delay={0.4} isLast={false} connectToNextIsland={true}>
            <motion.div variants={itemVariants} className="flex flex-col lg:flex-row items-center gap-8 justify-between p-2">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border flex items-center justify-center" style={{ borderColor: 'var(--accent-secondary)', borderOpacity: 0.2 } as React.CSSProperties}>
                  <span className="font-serif italic font-bold" style={{ color: 'var(--accent-secondary)' }}>G</span>
                </div>
                <span className="label text-white/30 text-xs uppercase tracking-widest shrink-0">Core Goals</span>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {['Mudah dirawat', 'Mudah dikembangkan', 'Aman di produksi'].map((goal) => (
                  <span
                    key={goal}
                    className="px-6 py-2 rounded-full border text-sm font-medium transition-colors cursor-default"
                    style={{ 
                      borderColor: 'var(--accent-secondary)',
                      backgroundColor: 'var(--accent-secondary)',
                      color: 'var(--accent-secondary)',
                      borderOpacity: 0.15,
                      backgroundOpacity: 0.05,
                      opacity: 0.9,
                    } as React.CSSProperties}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundOpacity = '0.1';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundOpacity = '0.05';
                    }}
                  >
                    {goal}
                  </span>
                ))}
              </div>

              <span className="text-white/30 text-xs font-mono hidden lg:inline-block">
                // LONG_TERM_SUSTAINABILITY
              </span>
            </motion.div>
          </ConnectedCard>

        </motion.div>
      </div>
    </section>
  );
}

