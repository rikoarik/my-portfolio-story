'use client';

import { motion } from 'framer-motion';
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
    <section id="island-6" className="island relative">
      <motion.div
        className="relative z-10 max-w-2xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <motion.p variants={itemVariants} className="label text-[#8DC9F4]/70 mb-4 text-center">
          {STORY.architecture.intro}
        </motion.p>

        <motion.h2 variants={itemVariants} className="text-center text-white/95 mb-6">
          Engineering Mindset
        </motion.h2>

        <motion.p variants={itemVariants} className="text-white/50 leading-relaxed mb-10 text-center max-w-lg mx-auto">
          {STORY.architecture.narrative}
        </motion.p>

        {/* Architecture patterns */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-10">
          {ARCHITECTURE_PATTERNS.map((pattern, index) => (
            <motion.div
              key={pattern.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.3 + index * 0.15, duration: 0.6 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="p-5 rounded-xl border border-white/10 bg-white/5 text-center hover:border-[#8DC9F4]/30 transition-all"
            >
              <p className="text-[#8DC9F4]/60 text-xs font-mono mb-2">{pattern.platform}</p>
              <p className="text-white/80 text-sm font-medium">{pattern.name}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Goals */}
        <motion.div variants={itemVariants} className="text-center">
          <p className="label text-white/30 mb-4">Tujuannya:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Mudah dirawat', 'Mudah dikembangkan', 'Aman di produksi'].map((goal, index) => (
              <motion.span
                key={goal}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="px-4 py-2 rounded-full border border-[#fff58c]/20 bg-[#fff58c]/5 text-[#fff58c]/80 text-sm"
              >
                {goal}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Bottom note */}
        <motion.p variants={itemVariants} className="mt-10 text-white/30 text-xs text-center">
          Arsitektur membantu menjaga kualitas aplikasi dalam jangka panjang.
        </motion.p>
      </motion.div>
    </section>
  );
}

