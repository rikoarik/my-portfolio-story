'use client';

import { motion } from 'framer-motion';
import { TIMELINE, STORY } from '@/lib/constants';
import { 
  HiAcademicCap, 
  HiBriefcase, 
  HiOfficeBuilding, 
  HiViewGrid, 
  HiCube,
  HiShieldCheck,
  HiDeviceMobile,
  HiLightningBolt
} from 'react-icons/hi';

const iconMap: Record<string, React.ReactNode> = {
  academic: <HiAcademicCap />,
  briefcase: <HiBriefcase />,
  building: <HiOfficeBuilding />,
  apps: <HiViewGrid />,
  architecture: <HiCube />,
  shield: <HiShieldCheck />,
  devices: <HiDeviceMobile />,
  rocket: <HiLightningBolt />,
};

export default function TimelineIsland() {
  return (
    <section id="island-3" className="island relative">
      <div className="relative z-10 w-full max-w-6xl ml-8 lg:ml-16 px-8 flex flex-col justify-center h-full">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <p className="label text-emerald-500/70 mb-3">
            {STORY.timeline.intro}
          </p>
          <h2 className="text-white/95 mb-4 normal-case tracking-normal">
            Journey
          </h2>
          <p className="text-white/50 max-w-md">
            {STORY.timeline.narrative}
          </p>
        </motion.div>

        {/* Timeline horizontal */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-5 h-[2px] bg-gradient-to-r from-emerald-500/40 via-emerald-500/20 to-transparent" />

          {/* Items */}
          <div className="flex gap-6 overflow-x-auto pb-4">
            {TIMELINE.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ 
                  delay: 0.15 + index * 0.08, 
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="relative flex-shrink-0 w-52 group"
              >
                {/* Dot with icon */}
                <div className="relative z-10 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#080808] border-2 border-emerald-500/40 flex items-center justify-center text-emerald-500/70 text-lg group-hover:border-emerald-500 group-hover:text-emerald-500 group-hover:scale-110 transition-all duration-500 ease-out">
                    {iconMap[item.icon]}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <span className="label text-emerald-500/70 block mb-2">
                    {item.year}
                  </span>
                  <h4 className="text-white/90 mb-2 group-hover:text-white transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="text-white/60 text-sm leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
