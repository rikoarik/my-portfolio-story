'use client';

import { motion } from 'framer-motion';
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
    <section id="island-7" className="island relative">
      <motion.div
        className="relative z-10 max-w-xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <motion.p variants={itemVariants} className="label text-[#8DC9F4]/70 mb-4">
          {STORY.reliability.intro}
        </motion.p>

        <motion.h2 variants={itemVariants} className="text-white/95 mb-6">
          Reliability & Security
        </motion.h2>

        <motion.p variants={itemVariants} className="text-white/50 leading-relaxed mb-8">
          {STORY.reliability.narrative}
        </motion.p>

        {/* Focus areas */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {RELIABILITY_FOCUS.map((focus, index) => (
            <motion.div
              key={focus}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-lg border border-[#92522D]/30 bg-[#92522D]/10 text-center"
            >
              <p className="text-white/60 text-sm">{focus}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Priority highlight */}
        <motion.div
          variants={itemVariants}
          className="p-4 sm:p-5 rounded-xl border border-[#8DC9F4]/20 bg-gradient-to-r from-[#8DC9F4]/10 to-transparent"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-2 rounded-full bg-[#8DC9F4] animate-pulse" />
            <p className="text-[#8DC9F4] text-sm font-medium">Prioritas Utama</p>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Di aplikasi pembayaran dan pemerintahan, stabilitas dan keamanan bukan pilihan — 
            tapi <span className="text-white/80">keharusan</span>.
          </p>
        </motion.div>

        {/* Commitment */}
        <motion.p variants={itemVariants} className="mt-6 text-white/40 text-sm italic">
          "Setiap rilis saya anggap sebagai tanggung jawab jangka panjang."
        </motion.p>
      </motion.div>
    </section>
  );
}

