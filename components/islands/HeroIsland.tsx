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
      ease: [0.4, 0, 0.2, 1] as const
    }
  }
};

export default function HeroIsland() {
  return (
    <section id="island-0" className="island relative">
      {/* Main content */}
      <motion.div
        className="relative z-10 max-w-2xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        {/* Label */}
        <motion.p
          variants={itemVariants}
          className="label text-[#8DC9F4]/70 mb-6"
        >
          {STORY.hero.intro}
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-white/95 mb-3"
        >
          {HERO_DATA.name}
        </motion.h1>

        {/* Role */}
        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl lg:text-3xl text-[#fff58c]/80 font-normal mb-6 sm:mb-8"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {HERO_DATA.role}
        </motion.p>

        {/* Tagline */}
        <motion.blockquote
          variants={itemVariants}
          className="text-white/60 text-lg italic mb-6 border-l-2 border-[#8DC9F4]/30 pl-4"
        >
          {HERO_DATA.tagline}
        </motion.blockquote>

        {/* Narrative */}
        <motion.p
          variants={itemVariants}
          className="text-white/50 leading-relaxed mb-12 max-w-lg text-base"
        >
          {STORY.hero.narrative}
        </motion.p>

        {/* Key insight */}
        <motion.div
          variants={itemVariants}
          className="p-4 rounded-lg border border-white/10 bg-white/5 mb-10 max-w-md"
        >
          <p className="text-white/60 text-sm leading-relaxed">
            Mobile app terasa paling nyata karena hasil kerja langsung ada di tangan pengguna. 
            Kesalahan kecil langsung terasa, tapi dampaknya juga langsung terlihat ketika aplikasi bekerja dengan baik.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
          <MagneticButton>Explore Journey</MagneticButton>
          <MagneticButton variant="secondary">Download CV</MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll hint - hidden on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        viewport={{ once: false }}
        className="absolute bottom-12 right-16 items-center gap-3 text-white/20 hidden lg:flex"
      >
        <span className="label">Scroll to explore</span>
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
