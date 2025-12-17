'use client';

import { motion } from 'framer-motion';
import { TESTIMONIALS, BADGES, STORY } from '@/lib/constants';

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

export default function TestimonialsIsland() {
  return (
    <section id="island-4" className="island relative">
      {/* Content */}
      <motion.div 
        className="relative z-10 max-w-xl ml-[8%] mr-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <motion.div variants={itemVariants} className="mb-10">
          <p className="label text-emerald-500/70 mb-4">
            {STORY.testimonials.intro}
          </p>
          <h2 className="text-white/95 mb-4">
            Proof
          </h2>
          <p className="text-white/40 leading-relaxed max-w-sm">
            {STORY.testimonials.narrative}
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="space-y-4">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              whileHover={{ x: 6 }}
              className="glass rounded-xl p-5 max-w-sm"
            >
              <p className="text-white/50 leading-relaxed mb-4 text-sm">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500/70 text-xs font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-white/70 text-sm font-medium">{testimonial.name}</div>
                  <div className="label text-white/30">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Badges */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-8 mt-10">
          {BADGES.map((badge, index) => (
            <motion.div
              key={badge.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.4 + index * 0.08, ease: [0.4, 0, 0.2, 1] }}
              className="text-center"
            >
              <div className="text-xl font-bold text-white/80">{badge.value}</div>
              <div className="label text-white/30">{badge.name}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
