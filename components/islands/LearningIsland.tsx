'use client';

import { motion } from 'framer-motion';
import ConnectedCard from '../ui/ConnectedCard';
import { STORY, LEARNING_CHALLENGES } from '@/lib/constants';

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

export default function LearningIsland() {
  return (
    <section id="island-1" className="island relative overflow-hidden">
      <div className="absolute top-1/2 left-8 -translate-y-1/2 z-0 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[10vw] font-bold text-white tracking-tight whitespace-nowrap">Fase Eksperimen</span>
      </div>

      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full px-6 md:px-12 h-full flex flex-col justify-center pt-0 pb-0 overflow-hidden">
        <ConnectedCard delay={0.1} isLast={false} connectToNextIsland={true}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            {/* Left Column: The Blueprint (Narrative) */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <motion.h2 variants={itemVariants} className="text-white/90 mb-8 text-4xl lg:text-5xl font-light tracking-tight">
                Foundational<br />
                <span className="font-bold" style={{ color: 'var(--accent)' }}>Engineering</span>
              </motion.h2>

              <motion.div variants={itemVariants} className="pl-6 border-l-2 border-white/10 mb-8">
                <motion.p className="text-white/55 leading-relaxed text-lg">
                  {STORY.learning.narrative}
                </motion.p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="p-6 rounded-xl border relative overflow-hidden"
                style={{ borderColor: 'var(--accent-secondary)', backgroundColor: 'var(--accent-secondary)', opacity: 0.2, borderOpacity: 0.2, backgroundOpacity: 0.05 } as React.CSSProperties}
              >
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" /></svg>
                </div>
                <p className="text-lg leading-relaxed font-serif italic relative z-10" style={{ color: 'var(--accent-secondary)', opacity: 0.9 }}>
                  &quot;Aplikasi yang baik bukan yang paling cepat dibuat, melainkan yang paling stabil saat dipakai di dunia nyata.&quot;
                </p>
              </motion.div>
            </div>

            {/* Right Column: Challenges (The Specs) */}
            <div className="lg:col-span-7 pl-0 lg:pl-12">
              <motion.div variants={itemVariants} className="relative">
                {/* Decorative 'Blueprint' Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)] pointer-events-none" />

                <div className="relative z-10">
                  {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
                  <p className="label text-white/30 mb-8 font-mono text-sm">/// TECHNICAL_CHALLENGES_LOG</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {LEARNING_CHALLENGES.map((challenge, index) => (
                      <motion.div
                        key={challenge}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'var(--accent)';
                          e.currentTarget.style.borderOpacity = '0.4';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                          e.currentTarget.style.borderOpacity = '1';
                        }}
                        whileHover={{ x: 4 }}
                        className="group flex items-center gap-4 p-4 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all"
                      >
                        <div className="w-8 h-8 rounded flex items-center justify-center font-mono text-xs transition-colors" style={{ backgroundColor: 'var(--accent)', color: 'var(--accent)', opacity: 0.1 } as React.CSSProperties} onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'var(--accent)';
                          e.currentTarget.style.color = 'var(--background)';
                          e.currentTarget.style.opacity = '1';
                        }} onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'var(--accent)';
                          e.currentTarget.style.color = 'var(--accent)';
                          e.currentTarget.style.opacity = '0.1';
                        }}>
                          {index < 9 ? `0${index + 1}` : index + 1}
                        </div>
                        <span className="text-white/70 text-sm font-medium">{challenge}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

          </motion.div>
        </ConnectedCard>
      </div>
    </section>
  );
}

