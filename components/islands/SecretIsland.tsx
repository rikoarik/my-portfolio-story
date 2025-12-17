'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { STORY } from '@/lib/constants';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
  }
};

const PRINCIPLES = [
  "Real-world usage > demo",
  "Stability > hype",
  "Architecture > shortcut",
  "User experience > ego developer",
  "Aplikasi harus stabil sebelum terlihat keren",
  "Skalabilitas bukan soal server saja",
  "Kode yang baik: mudah dipahami, mudah dirawat",
  "Membangun untuk bertahan lama",
];

export default function SecretIsland() {
  const [clickCount, setClickCount] = useState(0);

  return (
    <section id="island-6" className="island relative">
      {/* Content */}
      <motion.div
        className="relative z-10 max-w-lg ml-auto mr-[8%]"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <motion.p variants={itemVariants} className="label text-emerald-500/70 mb-4">
          {STORY.secret.intro}
        </motion.p>
        
        <motion.h2 
          variants={itemVariants} 
          className="text-white/95 mb-4"
        >
          Code
        </motion.h2>
        
        <motion.p variants={itemVariants} className="text-white/40 leading-relaxed mb-8 text-sm">
          {STORY.secret.narrative}
        </motion.p>

        {/* Interactive element */}
        <motion.div
          variants={itemVariants}
          onClick={() => setClickCount(prev => prev + 1)}
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="glass rounded-xl p-6 cursor-pointer"
        >
          <p className="label text-emerald-500/70 mb-3">#{clickCount + 1}</p>
          <p className="text-white/70 text-lg font-bold uppercase tracking-tight">
            {PRINCIPLES[clickCount % PRINCIPLES.length]}
          </p>
        </motion.div>

        <motion.p variants={itemVariants} className="mt-8 label text-white/25">
          Thanks for exploring.
        </motion.p>
      </motion.div>
    </section>
  );
}
