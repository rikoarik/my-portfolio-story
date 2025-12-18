'use client';

import { motion } from 'framer-motion';
import ConnectedCard from '../ui/ConnectedCard';
import { STORY, WORKING_STYLE, TESTIMONIALS } from '@/lib/constants';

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

export default function WorkingStyleIsland() {
  return (
    <section id="island-8" className="island relative overflow-hidden">
      <div className="absolute top-12 left-12 z-0 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[10vw] font-bold text-white tracking-tight whitespace-nowrap">Cara Kerja</span>
      </div>
      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full px-6 md:px-12 h-full flex flex-col justify-center pt-0 pb-0 overflow-hidden">
        <ConnectedCard delay={0.1} isLast={false}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-col gap-10"
          >
            {/* Header & Styles Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4">
                <motion.h2 variants={itemVariants} className="text-white/90 mb-4">
                  Working Style
                </motion.h2>
                <motion.p variants={itemVariants} className="text-white/55 text-sm leading-relaxed">
                  {STORY.working.narrative}
                </motion.p>
              </div>

              {/* Styles Cards */}
              <div className="lg:col-span-8 grid grid-cols-3 gap-4">
                {WORKING_STYLE.map((style, index) => (
                  <motion.div
                    key={style}
                    variants={itemVariants}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="p-4 rounded-xl border border-white/10 bg-white/[0.02] flex items-center justify-center text-center h-[100px]"
                  >
                    <span className="text-white/70 text-sm sm:text-base font-medium">{style}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Testimonials Wall */}
            <div>
              <motion.p variants={itemVariants} className="label text-white/30 mb-6">Testimonials</motion.p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((item, index) => (
                  <motion.div
                    key={item.name}
                    variants={itemVariants}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="p-5 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-lg border flex items-center justify-center text-xs font-bold" style={{ backgroundColor: 'var(--accent)', borderColor: 'var(--accent)', color: 'var(--accent)', opacity: 0.1, borderOpacity: 0.2 } as React.CSSProperties}>
                        {item.avatar}
                      </div>
                      <div>
                        <p className="text-white/80 text-xs font-medium">{item.name}</p>
                        <p className="text-white/40 text-[10px]">{item.role}</p>
                      </div>
                    </div>
                    <p className="text-white/60 text-sm leading-relaxed italic">
                      "{item.quote}"
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.p variants={itemVariants} className="text-center text-white/30 text-xs border-t border-white/5 pt-6">
              Solusi yang realistis dan bisa dipakai jauh lebih penting daripada solusi yang terlihat kompleks.
            </motion.p>

          </motion.div>
        </ConnectedCard>
      </div>
    </section>
  );
}

