'use client';

import { motion } from 'framer-motion';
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
    <section id="island-9" className="island lg:!min-w-[120vw] relative">
      <motion.div
        className="relative z-10 w-full max-w-4xl mx-auto px-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left - Future focus */}
          <motion.div variants={itemVariants}>
            <p className="label text-[#8DC9F4]/70 mb-4">
              {STORY.future.intro}
            </p>
            <h2 className="text-white/95 mb-6">
              Closing Narrative
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              {STORY.future.narrative}
            </p>

            {/* Future focus */}
            <div className="mb-8">
              <p className="label text-[#fff58c]/60 mb-4">Fokus ke depan:</p>
              <div className="space-y-3">
                {FUTURE_FOCUS.map((focus, index) => (
                  <motion.div
                    key={focus}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-[2px] bg-gradient-to-r from-[#8DC9F4]/60 to-transparent" />
                    <span className="text-white/60 text-sm">{focus}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-4 mb-8">
              {BADGES.map((badge, index) => (
                <motion.div
                  key={badge.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-lg font-semibold text-[#8DC9F4]/80">{badge.value}</div>
                  <div className="label text-white/30 text-[10px]">{badge.name}</div>
                </motion.div>
              ))}
            </div>

            {/* Closing quote */}
            <motion.div
              variants={itemVariants}
              className="p-5 rounded-xl border border-[#264B3C]/40 bg-[#264B3C]/10"
            >
              <p className="text-white/70 text-sm leading-relaxed italic">
                "Saya percaya teknologi terbaik adalah teknologi yang bisa diandalkan dalam jangka panjang."
              </p>
            </motion.div>
          </motion.div>

          {/* Right - Contact & Tech stack */}
          <motion.div variants={itemVariants} className="pt-8 md:pt-16">
            {/* Tech stack infinite scroll */}
            <div className="mb-10 overflow-hidden">
              <p className="label text-white/30 mb-4">Tech Stack</p>
              <div className="relative">
                <motion.div
                  className="flex gap-3"
                  animate={{ x: [0, -500] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  {[...TECH_STACK_DISPLAY, ...TECH_STACK_DISPLAY].map((tech, index) => (
                    <span
                      key={`${tech}-${index}`}
                      className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/50 text-xs whitespace-nowrap"
                    >
                      {tech}
                    </span>
                  ))}
                </motion.div>
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-6">
              <div>
                <p className="label text-white/30 mb-3">Email</p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-white/60 hover:text-[#8DC9F4] transition-colors"
                >
                  {CONTACT.email}
                </a>
              </div>

              <div>
                <p className="label text-white/30 mb-3">Links</p>
                <div className="flex gap-4">
                  <a
                    href={CONTACT.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/50 hover:text-[#8DC9F4] transition-colors text-sm"
                  >
                    GitHub →
                  </a>
                  <a
                    href={CONTACT.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/50 hover:text-[#8DC9F4] transition-colors text-sm"
                  >
                    LinkedIn →
                  </a>
                </div>
              </div>

              <div className="pt-4">
                <MagneticButton>
                  Mari Terhubung
                </MagneticButton>
              </div>
            </div>

            {/* Thank you */}
            <motion.p
              variants={itemVariants}
              className="mt-10 text-white/20 text-xs"
            >
              Thanks for exploring my journey.
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

