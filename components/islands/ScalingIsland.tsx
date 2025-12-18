'use client';

import { motion } from 'framer-motion';
import ConnectedCard from '../ui/ConnectedCard';
import { STORY, SCALING_ASPECTS } from '@/lib/constants';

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

export default function ScalingIsland() {
  return (
    <section id="island-5" className="island relative overflow-hidden">
      <div className="absolute top-1/2 right-8 -translate-y-1/2 z-0 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[10vw] font-bold text-white tracking-tight whitespace-nowrap">Skala & Kompleksitas</span>
      </div>
      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full px-6 md:px-12 h-full flex flex-col justify-center pt-0 pb-0 overflow-hidden">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start"
        >
          {/* Left Column: The Scale (Hero Metric) */}
          <div className="flex flex-col gap-6">
            <ConnectedCard delay={0.1} isLast={false} className="h-full">
              <div className="p-2 sm:p-4">
                <motion.h2 variants={itemVariants} className="text-white/90 text-4xl lg:text-6xl font-medium tracking-tight mb-2">
                  Scaling Up
                </motion.h2>

                <motion.div variants={itemVariants} className="py-8 border-b border-white/5 mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-7xl lg:text-8xl font-bold leading-none tracking-tighter" style={{ fontFamily: 'var(--font-heading)', color: 'var(--accent)' }}>
                      15+
                    </span>
                    <span className="text-white/40 text-xl font-light">Apps</span>
                  </div>
                  <p className="text-white/60 text-lg mt-4 max-w-sm">
                    Ecosystem active users & integrated services running in parallel.
                  </p>
                </motion.div>

                <motion.p variants={itemVariants} className="text-white/55 leading-relaxed text-base">
                  {STORY.scaling.narrative}
                </motion.p>
              </div>
            </ConnectedCard>
          </div>

          {/* Right Column: The Architecture (Checklist Dashboard) */}
          <div className="flex flex-col h-full">
            <ConnectedCard delay={0.3} isLast={false} className="h-full" connectToNextIsland={true}>
              <div className="flex flex-col gap-6 pt-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <p className="label text-white/40 font-mono text-xs uppercase">/// SYSTEM_HEALTH_CHECK</p>
                  <div className="flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500/50 animate-pulse"></span>
                    <span className="text-green-500/70 text-xs font-mono">OPERATIONAL</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {SCALING_ASPECTS.map((aspect, index) => (
                    <motion.div
                      key={aspect}
                      variants={itemVariants}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={{ x: 6, backgroundColor: 'rgba(255,255,255,0.03)' }}
                      className="group flex items-center gap-4 p-4 rounded-lg border border-white/5 bg-white/[0.01] transition-all cursor-crosshair"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--accent)';
                        e.currentTarget.style.borderOpacity = '0.3';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                        e.currentTarget.style.borderOpacity = '1';
                      }}
                    >
                      <div className="flex flex-col items-center justify-center w-10 h-10 rounded border transition-colors" style={{ backgroundColor: 'var(--accent)', borderColor: 'var(--accent)', opacity: 0.05, borderOpacity: 0.1 } as React.CSSProperties} onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = '0.2';
                      }} onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = '0.05';
                      }}>
                        <span className="font-mono text-xs font-bold" style={{ color: 'var(--accent)' }}>{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <span className="text-white/80 text-base font-medium block">{aspect}</span>
                        <span className="text-white/30 text-xs font-mono mt-1 hidden group-hover:block">Status: OPTIMIZED</span>
                      </div>
                      <div className="w-2 h-2 rounded-full transition-colors" style={{ backgroundColor: 'var(--accent)', opacity: 0.3 } as React.CSSProperties} onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = '1';
                      }} onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = '0.3';
                      }} />
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  variants={itemVariants}
                  className="mt-6 p-4 rounded-lg border flex items-start gap-3"
                  style={{ borderColor: 'var(--background)', backgroundColor: 'var(--background)', opacity: 0.4, borderOpacity: 0.4, backgroundOpacity: 0.1 } as React.CSSProperties}
                >
                  <span className="text-xl" style={{ color: 'var(--accent)' }}>NOTE:</span>
                  <p className="text-white/60 text-sm leading-relaxed">
                    Tanpa arsitektur yang rapi, kompleksitas akan tumbuh sangat cepat.
                    <span className="block font-medium mt-1" style={{ color: 'var(--accent)' }}>Arsitektur adalah rem, agar kita bisa ngebut dengan aman.</span>
                  </p>
                </motion.div>
              </div>
            </ConnectedCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

