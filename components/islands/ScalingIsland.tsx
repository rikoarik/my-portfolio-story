'use client';

import { motion } from 'framer-motion';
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
    <section id="island-5" className="island relative">
      <motion.div
        className="relative z-10 max-w-xl w-full lg:ml-auto lg:mr-[5%]"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <motion.p variants={itemVariants} className="label text-[#8DC9F4]/70 mb-4 text-left lg:text-right">
          {STORY.scaling.intro}
        </motion.p>

        <motion.h2 variants={itemVariants} className="text-left lg:text-right text-white/95 mb-6">
          Scaling Phase
        </motion.h2>

        <motion.p variants={itemVariants} className="text-white/50 leading-relaxed mb-8 text-left lg:text-right">
          {STORY.scaling.narrative}
        </motion.p>

        {/* Big number highlight */}
        <motion.div
          variants={itemVariants}
          className="mb-8 text-left lg:text-right"
        >
          <span className="text-6xl font-bold text-[#8DC9F4]/80" style={{ fontFamily: 'var(--font-heading)' }}>
            15+
          </span>
          <p className="text-white/40 text-sm mt-2">Aplikasi aktif dalam satu ekosistem</p>
        </motion.div>

        {/* Scaling aspects */}
        <motion.div variants={itemVariants} className="space-y-3 mb-8">
          {SCALING_ASPECTS.map((aspect, index) => (
            <motion.div
              key={aspect}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              className="flex items-center justify-start lg:justify-end gap-3"
            >
              <div className="w-8 h-[2px] bg-gradient-to-r lg:bg-gradient-to-l from-[#8DC9F4]/60 to-transparent lg:hidden" />
              <span className="text-white/50 text-sm">{aspect}</span>
              <div className="w-8 h-[2px] bg-gradient-to-l from-[#8DC9F4]/60 to-transparent hidden lg:block" />
            </motion.div>
          ))}
        </motion.div>

        {/* Key insight */}
        <motion.div
          variants={itemVariants}
          className="p-4 sm:p-5 rounded-lg border border-[#264B3C]/40 bg-[#264B3C]/10 text-left lg:text-right"
        >
          <p className="text-white/60 text-sm leading-relaxed">
            Tanpa arsitektur yang rapi, kompleksitas akan tumbuh sangat cepat. 
            Di sinilah <span className="text-[#8DC9F4]">arsitektur menjadi fondasi utama</span>.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

