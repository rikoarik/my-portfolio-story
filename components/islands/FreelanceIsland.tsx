'use client';

import { motion } from 'framer-motion';
import { STORY, FREELANCE_SKILLS } from '@/lib/constants';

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

export default function FreelanceIsland() {
  return (
    <section id="island-2" className="island relative">
      <motion.div
        className="relative z-10 max-w-xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <motion.p variants={itemVariants} className="label text-[#8DC9F4]/70 mb-4">
          {STORY.freelance.intro}
        </motion.p>

        <motion.h2 variants={itemVariants} className="text-white/95 mb-6">
          End-to-End Ownership
        </motion.h2>

        <motion.p variants={itemVariants} className="text-white/50 leading-relaxed mb-8">
          {STORY.freelance.narrative}
        </motion.p>

        {/* Skills developed */}
        <motion.div variants={itemVariants} className="mb-8">
          <p className="label text-[#92522D]/80 mb-4">Yang saya pelajari:</p>
          <div className="grid grid-cols-1 gap-3">
            {FREELANCE_SKILLS.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.3 + index * 0.08, duration: 0.5 }}
                whileHover={{ x: 8 }}
                className="flex items-center gap-3 p-3 rounded-lg border border-white/5 bg-white/[0.02] hover:border-[#8DC9F4]/20 transition-all cursor-default"
              >
                <span className="text-[#8DC9F4]/60 text-xs font-mono">0{index + 1}</span>
                <span className="text-white/60 text-sm">{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key insight */}
        <motion.div
          variants={itemVariants}
          className="p-4 sm:p-5 rounded-lg border border-[#92522D]/30 bg-[#92522D]/5"
        >
          <p className="text-white/60 text-sm leading-relaxed">
            Setiap bug, error, dan review buruk adalah tanggung jawab saya sendiri. 
            Dari sini saya terbiasa berpikir <span className="text-[#fff58c]">end-to-end</span>, 
            dan selalu bertanya: <em>"apakah aplikasi ini benar-benar siap dipakai user?"</em>
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

