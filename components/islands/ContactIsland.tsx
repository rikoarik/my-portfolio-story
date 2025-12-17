'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { CONTACT, STORY } from '@/lib/constants';
import MagneticButton from '../ui/MagneticButton';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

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

export default function ContactIsland() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    alert('Message sent! I will reply soon.');
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section id="island-5" className="island relative">
      <motion.div 
        className="relative z-10 w-full max-w-3xl mx-auto px-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Form */}
          <motion.div variants={itemVariants}>
            <p className="label text-emerald-500/70 mb-4">
              {STORY.contact.intro}
            </p>
            <h2 className="text-white/95 mb-4">
              Contact
            </h2>
            <p className="text-white/40 leading-relaxed mb-10 text-sm">
              {STORY.contact.narrative}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                { name: 'email', label: 'Email', type: 'email', placeholder: 'email@domain.com' },
              ].map((field, i) => (
                <motion.div
                  key={field.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                >
                  <label className="label text-white/30 block mb-2">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    value={formData[field.name as keyof typeof formData]}
                    onChange={e => setFormData({ ...formData, [field.name]: e.target.value })}
                    required
                    className="w-full glass rounded-lg px-4 py-3 text-white/80 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all placeholder:text-white/20"
                    placeholder={field.placeholder}
                  />
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.46, duration: 0.5 }}
              >
                <label className="label text-white/30 block mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={3}
                  className="w-full glass rounded-lg px-4 py-3 text-white/80 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all resize-none placeholder:text-white/20"
                  placeholder="Tell me about your project..."
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.54, duration: 0.5 }}
              >
                <MagneticButton className="w-full">
                  {isSubmitting ? 'Sending...' : 'Send'}
                </MagneticButton>
              </motion.div>
            </form>
          </motion.div>

          {/* Contact info */}
          <motion.div variants={itemVariants} className="pt-16">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <p className="label text-white/30 mb-3">Email</p>
                <a 
                  href={`mailto:${CONTACT.email}`}
                  className="block text-white/60 hover:text-emerald-500 transition-colors font-medium"
                >
                  {CONTACT.email}
                </a>
                <p className="text-white/30 mt-2 text-sm">{CONTACT.location}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <p className="label text-white/30 mb-3">Social</p>
                <div className="flex gap-3">
                  {CONTACT.socials.github && (
                    <a
                      href={CONTACT.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 glass rounded-lg flex items-center justify-center text-white/50 hover:text-emerald-500 transition-colors text-xl"
                    >
                      <FaGithub />
                    </a>
                  )}
                  {CONTACT.socials.linkedin && (
                    <a
                      href={CONTACT.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 glass rounded-lg flex items-center justify-center text-white/50 hover:text-emerald-500 transition-colors text-xl"
                    >
                      <FaLinkedinIn />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
