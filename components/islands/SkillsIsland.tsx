'use client';

import { motion } from 'framer-motion';
import { SKILLS, STORY } from '@/lib/constants';
import { 
  SiKotlin, 
  SiJetpackcompose, 
  SiReact, 
  SiFlutter,
  SiBluetooth,
  SiAndroid
} from 'react-icons/si';
import { HiCube, HiTemplate } from 'react-icons/hi';

const skillIcons: Record<string, React.ReactNode> = {
  'Kotlin': <SiKotlin />,
  'Jetpack Compose': <SiJetpackcompose />,
  'React Native': <SiReact />,
  'Flutter': <SiFlutter />,
  'Clean Architecture': <HiCube />,
  'MVVM': <HiTemplate />,
  'NFC & Bluetooth': <SiBluetooth />,
  'Android TV': <SiAndroid />,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 0 },
  visible: { 
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
  }
};

export default function SkillsIsland() {
  return (
    <section id="island-1" className="island relative">
      {/* Content */}
      <motion.div 
        className="relative z-10 max-w-xl ml-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        <motion.p variants={itemVariants} className="label text-emerald-500/70 mb-4 text-right">
          {STORY.skills.intro}
        </motion.p>

        <motion.h2 
          variants={itemVariants} 
          className="text-right text-white/95 mb-6"
        >
          Stack
        </motion.h2>

        <motion.p variants={itemVariants} className="text-white/40 leading-relaxed mb-10 text-right">
          {STORY.skills.narrative}
        </motion.p>

        {/* Skills */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-end gap-3">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ 
                delay: 0.3 + index * 0.04, 
                duration: 0.5,
                ease: [0.4, 0, 0.2, 1]
              }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass px-4 py-3 rounded-lg cursor-default flex items-center gap-2"
            >
              <span className="text-emerald-500/70 text-base">{skillIcons[skill.name]}</span>
              <span className="text-white/60 text-sm font-medium">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.p variants={itemVariants} className="mt-8 text-white/25 text-xs text-right label">
          + CI/CD • Testing • Room • Retrofit
        </motion.p>
      </motion.div>
    </section>
  );
}
