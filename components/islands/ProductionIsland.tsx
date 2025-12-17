'use client';

import { motion } from 'framer-motion';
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
    <section id="island-3" className="island relative">
      <motion.div
        className="relative z-10 max-w-2xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <motion.p variants={itemVariants} className="label text-[#8DC9F4]/70 mb-4">
          {STORY.production.intro}
        </motion.p>

        <motion.h2 variants={itemVariants} className="text-white/95 mb-6">
          Professional Growth
        </motion.h2>

        <motion.p variants={itemVariants} className="text-white/50 leading-relaxed mb-8 max-w-lg mx-auto">
          {STORY.production.narrative}
        </motion.p>

        {/* Company highlight */}
        <motion.div
          variants={itemVariants}
          className="p-6 rounded-xl border border-[#8DC9F4]/20 bg-[#8DC9F4]/5 mb-8 max-w-md mx-auto"
        >
          <p className="text-[#8DC9F4] text-lg font-medium mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            PT Teknologi Kartu Indonesia
          </p>
          <p className="text-white/40 text-sm">Staff Mobile Developer</p>
          <p className="text-white/30 text-xs mt-2">Fokus Teknologi Pembayaran</p>
        </motion.div>

        {/* Key learnings */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3 mb-8">
          {PRODUCTION_LEARNINGS.map((learning, index) => (
            <motion.div
              key={learning}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-sm"
            >
              {learning}
            </motion.div>
          ))}
        </motion.div>

        {/* Warning insight */}
        <motion.div
          variants={itemVariants}
          className="p-4 rounded-lg border border-[#fff58c]/20 bg-[#fff58c]/5 max-w-sm mx-auto"
        >
          <p className="text-[#fff58c]/80 text-sm">
            ⚠️ Kesalahan kecil bisa berdampak ke banyak pengguna
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

