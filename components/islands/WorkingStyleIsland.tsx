'use client';

import { motion } from 'framer-motion';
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
    <section id="island-8" className="island relative">
      <motion.div
        className="relative z-10 max-w-2xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <motion.p variants={itemVariants} className="label text-[#8DC9F4]/70 mb-4 text-center">
          {STORY.working.intro}
        </motion.p>

        <motion.h2 variants={itemVariants} className="text-center text-white/95 mb-6">
          Working Style
        </motion.h2>

        <motion.p variants={itemVariants} className="text-white/50 leading-relaxed mb-10 text-center max-w-lg mx-auto">
          {STORY.working.narrative}
        </motion.p>

        {/* Working style tags */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3 mb-10">
          {WORKING_STYLE.map((style, index) => (
            <motion.div
              key={style}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-white/60 text-sm"
            >
              {style}
            </motion.div>
          ))}
        </motion.div>

        {/* Principles */}
        <motion.div variants={itemVariants} className="space-y-4">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.4 + index * 0.15, duration: 0.6 }}
              whileHover={{ x: index % 2 === 0 ? 8 : -8 }}
              className="p-5 rounded-xl border border-white/10 bg-white/[0.02]"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#8DC9F4]/10 border border-[#8DC9F4]/30 flex items-center justify-center text-[#8DC9F4]/70 text-xs font-bold flex-shrink-0">
                  {item.avatar}
                </div>
                <div>
                  <p className="text-white/70 text-sm leading-relaxed mb-2">
                    "{item.quote}"
                  </p>
                  <p className="text-white/30 text-xs">{item.name} • {item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Key message */}
        <motion.p variants={itemVariants} className="mt-8 text-center text-white/40 text-sm">
          Solusi yang realistis dan bisa dipakai jauh lebih penting daripada solusi yang terlihat kompleks.
        </motion.p>
      </motion.div>
    </section>
  );
}

