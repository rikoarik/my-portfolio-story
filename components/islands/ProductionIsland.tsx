'use client';

import { motion } from 'framer-motion';
import ConnectedCard from '../ui/ConnectedCard';
import { STORY, PRODUCTION_LEARNINGS } from '@/lib/constants';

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

export default function ProductionIsland() {
  return (
    <section id="island-3" className="island relative overflow-hidden">
      <div className="absolute top-1/2 right-8 -translate-y-1/2 z-0 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[10vw] font-bold text-white tracking-tight whitespace-nowrap">Produksi Nyata</span>
      </div>
      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full px-6 md:px-12 h-full flex flex-col justify-center pt-0 pb-0 overflow-hidden">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
        >
          {/* Left Column: Context & The "Hero" (Company) */}
          <ConnectedCard delay={0.1} isLast={false} className="h-full">
            <div className="flex flex-col h-full justify-center">
              <div>
                <motion.h2 variants={itemVariants} className="text-white/90 mb-8 text-4xl lg:text-5xl tracking-tight">
                  Professional<br />Growth
                </motion.h2>
              </div>

              {/* Company Highlight - Massive Typography */}
              <motion.div variants={itemVariants} className="py-6 sm:py-8 border-l-2 pl-6 mb-8" style={{ borderColor: 'var(--accent)' }}>
                <p className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--accent)' }}>
                  PT Teknologi<br />Kartu Indonesia
                </p>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-white/50 text-sm mt-4">
                  <span className="font-medium text-white/70">Staff Mobile Developer</span>
                  <span className="hidden sm:block">•</span>
                  <span className="font-mono" style={{ color: 'var(--accent)', opacity: 0.6 }}>Payment Tech</span>
                </div>
              </motion.div>

              <motion.p variants={itemVariants} className="text-white/55 leading-relaxed text-base sm:text-lg max-w-md">
                {STORY.production.narrative}
              </motion.p>
            </div>
          </ConnectedCard>

          {/* Right Column: Key Learnings & Impact */}
          <ConnectedCard delay={0.2} isLast={false} className="h-full" connectToNextIsland={true}>
            <div className="flex flex-col h-full sm:pt-10">
              <motion.div variants={itemVariants} className="mb-8">
                <p className="label text-white/30 mb-6">Key Learnings</p>

                {/* "System Modules" Layout instead of simple grid */}
                <div className="flex flex-wrap gap-x-4 gap-y-3">
                  {PRODUCTION_LEARNINGS.map((learning, index) => (
                    <motion.div
                      key={learning}
                      variants={itemVariants}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className={`
                              px-4 py-2 rounded-lg border text-sm transition-all
                              ${index % 2 === 0
                          ? 'bg-white/[0.03] border-white/10 text-white/70'
                          : ''}
                      style={index % 2 === 0 ? {} : {
                        backgroundColor: 'var(--accent)',
                        borderColor: 'var(--accent)',
                        color: 'var(--accent)',
                        opacity: 0.05,
                        borderOpacity: 0.2,
                        colorOpacity: 0.8,
                      } as React.CSSProperties}
                            `}
                    >
                      {learning}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Warning Insight - Styled as a System Alert */}
              <motion.div
                variants={itemVariants}
                className="mt-auto p-5 rounded-lg border relative overflow-hidden group"
                style={{ borderColor: 'var(--accent-secondary)', backgroundColor: 'var(--accent-secondary)', opacity: 0.25, borderOpacity: 0.25, backgroundOpacity: 0.05 } as React.CSSProperties}
              >
                <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--accent-secondary)' }}><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z" /></svg>
                </div>
                <p className="font-medium text-lg mb-1" style={{ color: 'var(--accent-secondary)' }}>Critical Insight</p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--accent-secondary)', opacity: 0.7 }}>
                  Kesalahan kecil bisa berdampak ke banyak pengguna.
                  <span className="block mt-2 font-semibold" style={{ color: 'var(--accent-secondary)', opacity: 1 }}>Stability is non-negotiable.</span>
                </p>
              </motion.div>
            </div>
          </ConnectedCard>
        </motion.div>
      </div>
    </section>
  );
}

