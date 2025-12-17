'use client';

import { motion } from 'framer-motion';

interface SidebarNavProps {
  activeIsland: number;
  onIslandClick: (index: number) => void;
  totalIslands?: number;
}

const CHAPTERS = [
  { id: 'intro', label: 'Awal Ketertarikan', number: '001' },
  { id: 'learning', label: 'Fase Eksperimen', number: '002' },
  { id: 'freelance', label: 'Freelance', number: '003' },
  { id: 'production', label: 'Produksi Nyata', number: '004' },
  { id: 'projects', label: 'Project & Dampak', number: '005' },
  { id: 'scaling', label: 'Skala & Kompleksitas', number: '006' },
  { id: 'architecture', label: 'Arsitektur', number: '007' },
  { id: 'reliability', label: 'Stabilitas', number: '008' },
  { id: 'working', label: 'Cara Kerja', number: '009' },
  { id: 'future', label: 'Ke Depan', number: '010' },
];

export default function SidebarNav({ activeIsland, onIslandClick, totalIslands = 10 }: SidebarNavProps) {
  const chapters = CHAPTERS.slice(0, totalIslands);

  const handleClick = (index: number) => {
    console.log('Clicking chapter:', index);
    onIslandClick(index);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
      className="fixed left-0 top-0 bottom-0 w-[240px] z-50 flex-col hidden lg:flex"
    >
      {/* Background */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to right, rgba(7, 15, 54, 0.98) 0%, rgba(7, 15, 54, 0.9) 80%, transparent 100%)',
        }}
      />

      {/* Logo/Brand */}
      <div className="relative z-10 p-6 pt-8">
        <motion.h2 
          className="text-lg text-white/90 tracking-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Riko Arik
        </motion.h2>
        <p className="text-[10px] text-[#8DC9F4]/60 tracking-[0.2em] uppercase mt-1">
          Mobile Developer
        </p>
      </div>

      {/* Chapter List */}
      <div className="relative z-10 flex-1 px-4 py-2 overflow-y-auto">
        <p className="text-[9px] text-white/20 tracking-[0.2em] uppercase mb-3 px-2">
          Chapters
        </p>
        <div className="space-y-0.5">
          {chapters.map((chapter, index) => {
            const isActive = activeIsland === index;
            const isPast = index < activeIsland;

            return (
              <motion.button
                key={chapter.id}
                onClick={() => handleClick(index)}
                type="button"
                className="w-full text-left py-2.5 px-2 rounded-md transition-all duration-300 group flex items-center gap-2 cursor-pointer hover:bg-white/5"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: isActive ? 'rgba(141, 201, 244, 0.1)' : 'transparent',
                }}
              >
                {/* Number */}
                <span 
                  className="text-[9px] font-mono transition-colors duration-300 w-6"
                  style={{
                    color: isActive ? '#8DC9F4' : isPast ? 'rgba(141, 201, 244, 0.5)' : 'rgba(255, 255, 255, 0.2)',
                  }}
                >
                  {chapter.number}
                </span>

                {/* Label */}
                <span
                  className="text-xs transition-colors duration-300 flex-1 truncate"
                  style={{
                    color: isActive ? '#fff' : isPast ? 'rgba(255, 255, 255, 0.6)' : 'rgba(255, 255, 255, 0.35)',
                    fontWeight: isActive ? 500 : 400,
                  }}
                >
                  {chapter.label}
                </span>

                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="w-1 h-1 rounded-full bg-[#8DC9F4]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Bottom links */}
      <div className="relative z-10 p-4 border-t border-white/5">
        <div className="flex flex-col gap-2 text-[9px] text-white/30 tracking-wider uppercase">
          <a href="https://github.com/rikoarik" target="_blank" rel="noopener noreferrer" className="hover:text-[#8DC9F4] transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com/in/rikoarik" target="_blank" rel="noopener noreferrer" className="hover:text-[#8DC9F4] transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
