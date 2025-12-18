'use client';

import { motion } from 'framer-motion';
import ConnectedCard from '../ui/ConnectedCard';
import { STORY, FUTURE_FOCUS, BADGES, CONTACT, TECH_STACK_DISPLAY } from '@/lib/constants';
import MagneticButton from '../ui/MagneticButton';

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

export default function FutureIsland() {
  return (
    <section id="island-9" className="island relative overflow-hidden">
      <div className="absolute top-1/2 right-12 -translate-y-1/2 z-0 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[10vw] font-bold text-white tracking-tight whitespace-nowrap">Ke Depan</span>
      </div>
      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full px-6 md:px-12 h-full flex flex-col justify-center pt-0 pb-0 overflow-hidden">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          {/* Left Column: The Vision (Narrative) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <ConnectedCard delay={0.1} isLast={false} className="h-full">
              <div className="p-2 sm:p-4">
                <motion.h2 variants={itemVariants} className="text-white/90 text-5xl lg:text-7xl font-bold tracking-tighter mb-8 max-w-md">
                  Next<br />
                  <span className="text-transparent bg-clip-text" style={{ 
                    backgroundImage: 'linear-gradient(to right, white, var(--accent))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  } as React.CSSProperties}>Chapter</span>
                </motion.h2>

                <motion.p variants={itemVariants} className="text-white/55 leading-relaxed text-lg mb-10 border-l-2 border-white/5 pl-6">
                  {STORY.future.narrative}
                </motion.p>

                <motion.div
                  variants={itemVariants}
                  className="p-5 rounded-lg border"
                  style={{
                    borderColor: 'var(--background)',
                    backgroundColor: 'var(--background)',
                    opacity: 0.35,
                    borderOpacity: 0.35,
                  } as React.CSSProperties}
                >
                  <p className="text-white/70 text-sm leading-relaxed italic">
                    &quot;Saya percaya teknologi terbaik adalah teknologi yang bisa diandalkan dalam jangka panjang.&quot;
                  </p>
                </motion.div>
              </div>
            </ConnectedCard>
          </div>

          {/* Right Column: The Action (Focus & Contact) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Top Row: Focus Areas */}
            <ConnectedCard delay={0.2} isLast={false} className="flex-1">
              <div className="p-2 sm:p-4">
                <p className="label mb-6 font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--accent-secondary)', opacity: 0.7 }}>FUTURE_FOCUS_AREAS</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {FUTURE_FOCUS.map((focus, index) => (
                    <motion.div
                      key={focus}
                      variants={itemVariants}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      className="group flex items-center gap-4 p-3 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all"
                    >
                      <div className="w-10 h-10 rounded-full flex items-center justify-center transition-colors" style={{ backgroundColor: 'var(--accent-secondary)', opacity: 0.1 }} onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--accent-secondary)';
                        e.currentTarget.style.opacity = '1';
                      }} onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--accent-secondary)';
                        e.currentTarget.style.opacity = '0.1';
                      }}>
                        <span className="text-lg group-hover:text-black transition-colors" style={{ color: 'var(--accent-secondary)' }}>↗</span>
                      </div>
                      <span className="text-white/70 text-sm font-medium">{focus}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ConnectedCard>

            {/* Middle Row: Badges & Contact */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ConnectedCard delay={0.3} isLast={false}>
                <div className="grid grid-cols-2 gap-3 h-full">
                  {BADGES.map((badge) => (
                    <div key={badge.name} className="flex flex-col items-center justify-center p-4 rounded-lg bg-white/[0.02] border border-white/5">
                      <span className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>{badge.value}</span>
                      <span className="text-[10px] text-white/30 uppercase tracking-wider text-center mt-1">{badge.name}</span>
                    </div>
                  ))}
                </div>
              </ConnectedCard>

              <ConnectedCard delay={0.35} isLast={false}>
                <div className="flex flex-col justify-between h-full p-2">
                  <div>
                    <p className="text-xs text-white/30 mb-2 uppercase tracking-wider">Start a Conversation</p>
                    <a href={`mailto:${CONTACT.email}`} className="text-white/90 text-lg transition-colors block mb-4" style={{ color: 'rgba(255, 255, 255, 0.9)' }} onMouseEnter={(e) => {
                      const root = getComputedStyle(document.documentElement);
                      e.currentTarget.style.color = root.getPropertyValue('--accent').trim();
                    }} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)'}>{CONTACT.email}</a>
                    <div className="flex gap-4">
                      <a href={CONTACT.socials.github} target="_blank" className="text-white/40 hover:text-white text-xs uppercase tracking-widest transition-colors">GitHub</a>
                      <a href={CONTACT.socials.linkedin} target="_blank" className="text-white/40 hover:text-white text-xs uppercase tracking-widest transition-colors">LinkedIn</a>
                    </div>
                  </div>
                  <MagneticButton className="w-full justify-center mt-6 text-black border-none hover:bg-white" style={{ backgroundColor: 'var(--accent)' }}>Let&apos;s Talk</MagneticButton>
                </div>
              </ConnectedCard>
            </div>

            {/* Bottom Row: Ticker (The Horizon Line) */}
            <ConnectedCard delay={0.4} isLast={true}>
              <div className="overflow-hidden border-t py-3" style={{ backgroundColor: 'var(--accent)', borderColor: 'var(--accent)', opacity: 0.05, borderOpacity: 0.2 } as React.CSSProperties}>
                <motion.div
                  className="flex gap-8 whitespace-nowrap"
                  animate={{ x: [0, -1000] }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                >
                  {[...TECH_STACK_DISPLAY, ...TECH_STACK_DISPLAY, ...TECH_STACK_DISPLAY, ...TECH_STACK_DISPLAY].map((tech, index) => (
                    <div key={`${tech}-${index}`} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)', opacity: 0.4 }}></span>
                      <span className="text-sm font-mono uppercase tracking-widest" style={{ color: 'var(--accent)', opacity: 0.6 }}>{tech}</span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </ConnectedCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

