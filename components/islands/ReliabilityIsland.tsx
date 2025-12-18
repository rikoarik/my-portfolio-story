'use client';

import { motion } from 'framer-motion';
import ConnectedCard from '../ui/ConnectedCard';
import { STORY, RELIABILITY_FOCUS } from '@/lib/constants';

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

export default function ReliabilityIsland() {
  return (
    <section id="island-7" className="island relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[10vw] font-bold text-white tracking-tight whitespace-nowrap">Stabilitas</span>
      </div>
      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full px-6 md:px-12 h-full flex flex-col justify-center pt-0 pb-0 overflow-hidden">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
        >
          {/* Left Column: The Philosophy (Narrative) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <ConnectedCard delay={0.1} isLast={false} className="h-full">
              <div className="flex flex-col h-full justify-center">
                <motion.h2 variants={itemVariants} className="text-white/90 text-4xl lg:text-6xl font-medium tracking-tight mb-8">
                  Zero<br />
                  <span className="text-transparent bg-clip-text" style={{ 
                    backgroundImage: 'linear-gradient(to right, var(--accent), white)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  } as React.CSSProperties}>Compromise</span>
                </motion.h2>

                <motion.div variants={itemVariants} className="border-l-2 pl-6" style={{ borderColor: 'var(--accent)', opacity: 0.3 } as React.CSSProperties}>
                  <motion.p className="text-white/60 leading-relaxed text-lg">
                    {STORY.reliability.narrative}
                  </motion.p>
                </motion.div>
              </div>
            </ConnectedCard>
          </div>

          {/* Right Column: The Implementation (Vault Visuals) */}
          <div className="lg:col-span-7">
            <ConnectedCard delay={0.2} isLast={false} className="h-full" connectToNextIsland={true}>
              <div className="grid grid-cols-1 gap-6">
                {/* Priority Card - The "Status" Banner */}
                <motion.div
                  variants={itemVariants}
                  className="p-6 rounded-xl border relative overflow-hidden group"
                  style={{ 
                    borderColor: 'var(--accent)',
                    background: 'linear-gradient(to right, var(--background), var(--background))',
                    borderOpacity: 0.2,
                  } as React.CSSProperties}
                >
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" /></svg>
                  </div>

                  <div className="flex items-center gap-4 mb-4 relative z-10">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center border" style={{ backgroundColor: 'var(--accent)', borderColor: 'var(--accent)', opacity: 0.1, borderOpacity: 0.3 } as React.CSSProperties}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--accent)' }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                    </div>
                    <div>
                      <p className="font-medium text-lg" style={{ color: 'var(--accent)' }}>Security Protocol</p>
                      <p className="text-white/40 text-xs font-mono uppercase tracking-wider">STATUS: ACTIVE & ENFORCED</p>
                    </div>
                  </div>

                  <p className="text-white/70 text-base leading-relaxed relative z-10">
                    Di aplikasi pembayaran dan pemerintahan, stabilitas dan keamanan adalah <span className="text-white font-bold underline decoration-2 underline-offset-4" style={{ textDecorationColor: 'var(--accent)' }}>keharusan mutlak</span>.
                  </p>
                </motion.div>

                {/* Focus Quadrants - Modernized */}
                <div className="grid grid-cols-2 gap-4">
                  {RELIABILITY_FOCUS.map((focus, index) => (
                    <motion.div
                      key={focus}
                      variants={itemVariants}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.03)' }}
                      className="p-4 rounded-lg border border-white/5 bg-white/[0.01] flex items-center gap-3 transition-colors"
                    >
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-green)' }} />
                      <span className="text-white/60 text-sm font-medium">{focus}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ConnectedCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

