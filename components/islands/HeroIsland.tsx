'use client';

import { motion } from 'framer-motion';
import MagneticButton from '../ui/MagneticButton';
import ConnectedCard from '../ui/ConnectedCard';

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
    <section id="island-0" className="island relative overflow-hidden">
      {/* Background Decor: Chapter Label Watermark */}
      <div className="absolute top-8 right-8 z-0 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[10vw] font-bold text-white tracking-tight whitespace-nowrap">Awal Ketertarikan</span>
      </div>

      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full px-6 md:px-12 h-full flex flex-col justify-center pt-0 pb-0 overflow-hidden">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
        >
          {/* LEFT COLUMN: The Identity (Massive) */}
          <div className="lg:col-span-7 flex flex-col justify-center relative">
            {/* Decorative Coordinates */}
            <div className="absolute -left-8 top-0 bottom-0 w-px bg-white/5 hidden xl:block"></div>
            <motion.div variants={itemVariants} className="absolute -left-12 top-10 -rotate-90 origin-bottom-right hidden xl:block">
              <p className="text-white/20 text-xs font-mono tracking-widest">LAT: -6.1754 | LNG: 106.8272</p>
            </motion.div>

            <ConnectedCard delay={0.1} isLast={false} className="border-none bg-transparent shadow-none p-0 hover:bg-transparent hover:translate-y-0 hover:border-transparent">
              <motion.div className="relative">
                {/* Adjusted clamp to prevent overflow */}
                <motion.h1 variants={itemVariants} className="text-white mb-2 leading-[0.9] tracking-tighter" style={{ fontSize: 'clamp(3.5rem, 8vw, 9rem)' }}>
                  {HERO_DATA.name.split(' ')[0]}<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white" style={{ 
                    backgroundImage: 'linear-gradient(to right, white, white, var(--accent))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    opacity: 0.5,
                  } as React.CSSProperties}>{HERO_DATA.name.split(' ')[1]}</span>
                </motion.h1>

                <motion.div variants={itemVariants} className="flex items-center gap-6 mt-6">
                  <span className="h-px w-24" style={{ backgroundColor: 'var(--accent-secondary)' }}></span>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-light tracking-wide uppercase" style={{ color: 'var(--accent-secondary)' }}>
                    {HERO_DATA.role}
                  </p>
                </motion.div>
              </motion.div>
            </ConnectedCard>
          </div>

          {/* RIGHT COLUMN: The Context (Narrative & Manifesto) */}
          <div className="lg:col-span-5 flex flex-col gap-6 relative">
            {/* Decorative Status */}
            <motion.div variants={itemVariants} className="absolute -right-8 top-0 flex items-center gap-2 rotate-90 origin-top-left hidden xl:flex">
              <span className="w-2 h-2 bg-green-500 animate-pulse rounded-full"></span>
              <span className="text-green-500/60 text-xs font-mono tracking-widest uppercase">SYSTEM_ONLINE</span>
            </motion.div>

            <ConnectedCard delay={0.2} isLast={false} connectToNextIsland={true}>
              <div className="flex flex-col gap-6 p-2">
                <motion.blockquote
                  variants={itemVariants}
                  className="text-xl sm:text-2xl text-white/80 font-serif italic leading-relaxed"
                >
                  &quot;{HERO_DATA.tagline}&quot;
                </motion.blockquote>

                <motion.p variants={itemVariants} className="text-white/50 leading-relaxed text-base sm:text-lg border-l-2 border-white/5 pl-6">
                  {STORY.hero.narrative}
                </motion.p>

                <motion.div variants={itemVariants} className="mt-2 p-4 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-mono uppercase" style={{ color: 'var(--accent)' }}>Manifesto</span>
                    <span className="text-white/20 text-xs">01</span>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Mobile app terasa paling nyata karena hasil kerja langsung ada di tangan pengguna.
                    <span className="text-white block mt-1 font-medium">Impact is immediate.</span>
                  </p>
                </motion.div>

                <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-2">
                  <MagneticButton className="text-black border-none hover:bg-white text-sm px-6 py-3" style={{ backgroundColor: 'var(--accent-secondary)' }}>Explore Journey</MagneticButton>
                  <MagneticButton variant="secondary" className="px-6 py-3 text-sm">Download CV</MagneticButton>
                </motion.div>
              </div>
            </ConnectedCard>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        viewport={{ once: false }}
        className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 pointer-events-none"
        style={{ bottom: 'var(--nav-height-bottom)' }}
      >
        <span className="label text-[10px] tracking-[0.2em] uppercase">Scroll to explore</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0"
          animate={{ scaleY: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
