'use client';

import { motion } from 'framer-motion';
import MagneticButton from '../ui/MagneticButton';
import { HERO_DATA, STORY } from '@/lib/constants';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.7, 
      ease: [0.4, 0, 0.2, 1]
    }
  }
};

export default function HeroIsland() {
  return (
    <section id="island-0" className="island relative">
      {/* Main content */}
      <motion.div 
        className="relative z-10 max-w-3xl ml-[8%] mr-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        {/* Label */}
        <motion.p
          variants={itemVariants}
          className="label text-emerald-500/70 mb-4"
        >
          {STORY.hero.intro}
        </motion.p>

        {/* Name - HUGE */}
        <motion.h1 
          variants={itemVariants}
          className="text-white/95 mb-2"
        >
          {HERO_DATA.name}
        </motion.h1>

        {/* Role */}
        <motion.p
          variants={itemVariants}
          className="text-2xl md:text-3xl text-emerald-500/80 font-bold uppercase tracking-tight mb-8"
        >
          {HERO_DATA.role}
        </motion.p>

        {/* Narrative */}
        <motion.p
          variants={itemVariants}
          className="text-white/40 leading-relaxed mb-10 max-w-lg text-base"
        >
          {STORY.hero.narrative}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
          <MagneticButton>Explore</MagneticButton>
          <MagneticButton variant="secondary">CV</MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        viewport={{ once: false }}
        className="absolute bottom-12 right-16 flex items-center gap-3 text-white/20"
      >
        <span className="label">Scroll</span>
        <motion.span
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          →
        </motion.span>
      </motion.div>
    </section>
  );
}
