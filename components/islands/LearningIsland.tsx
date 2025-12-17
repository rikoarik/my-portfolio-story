'use client';

import { motion } from 'framer-motion';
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
    <section id="island-1" className="island relative">
      <motion.div
        className="relative z-10 max-w-xl w-full lg:ml-auto lg:mr-[5%]"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <motion.p variants={itemVariants} className="label text-[#8DC9F4]/70 mb-4 text-left lg:text-right">
          {STORY.learning.intro}
        </motion.p>

        <motion.h2 variants={itemVariants} className="text-left lg:text-right text-white/95 mb-6">
          Fondasi Teknis
        </motion.h2>

        <motion.p variants={itemVariants} className="text-white/50 leading-relaxed mb-8 text-left lg:text-right">
          {STORY.learning.narrative}
        </motion.p>

        {/* Challenges faced */}
        <motion.div variants={itemVariants} className="mb-8">
          <p className="label text-[#fff58c]/60 mb-4 text-left lg:text-right">Tantangan yang dihadapi:</p>
          <div className="space-y-2">
            {LEARNING_CHALLENGES.map((challenge, index) => (
              <motion.div
                key={challenge}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.3 + index * 0.08, duration: 0.5 }}
                className="flex items-center justify-start lg:justify-end gap-3"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#8DC9F4]/50 lg:hidden" />
                <span className="text-white/50 text-sm">{challenge}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#8DC9F4]/50 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key learning */}
        <motion.div
          variants={itemVariants}
          className="p-4 sm:p-5 rounded-lg border border-[#fff58c]/20 bg-[#fff58c]/5 text-left lg:text-right"
        >
          <p className="text-white/70 text-sm leading-relaxed italic">
            "Aplikasi yang baik bukan yang paling cepat dibuat, melainkan yang paling stabil saat dipakai di dunia nyata."
          </p>
        </motion.div>

        <motion.p variants={itemVariants} className="mt-6 text-white/30 text-xs text-left lg:text-right">
          Fase ini membentuk fondasi teknis sebelum masuk ke dunia profesional.
        </motion.p>
      </motion.div>
    </section>
  );
}

