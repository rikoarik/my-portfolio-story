'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface SidebarNavProps {
  activeIsland: number;
  onIslandClick: (index: number) => void;
  totalIslands?: number;
}

// Helper to convert CSS variable to rgba
function getBackgroundRgba(opacity: number): string {
  if (typeof window === 'undefined') return `rgba(24, 35, 15, ${opacity})`;
  const root = getComputedStyle(document.documentElement);
  const bgColor = root.getPropertyValue('--background').trim();
  
  if (bgColor.startsWith('#')) {
    const hex = bgColor.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
  
  return `rgba(24, 35, 15, ${opacity})`; // fallback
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
  const [bgGradient, setBgGradient] = useState('');

  useEffect(() => {
    const updateGradient = () => {
      const color1 = getBackgroundRgba(0.98);
      const color2 = getBackgroundRgba(0.9);
      setBgGradient(`linear-gradient(to right, ${color1} 0%, ${color2} 80%, transparent 100%)`);
    };

    updateGradient();
    // Update on theme change
    const interval = setInterval(updateGradient, 100);
    return () => clearInterval(interval);
  }, []);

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
          background: bgGradient || 'linear-gradient(to right, var(--background) 0%, var(--background) 80%, transparent 100%)',
        } as React.CSSProperties}
      />

      {/* Logo/Brand */}
      <div className="relative z-10 p-6 pt-8">
        <motion.h2 
          className="text-lg text-white/90 tracking-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Riko Arik
        </motion.h2>
        <p className="text-[10px] tracking-[0.2em] uppercase mt-1" style={{ color: 'var(--accent)' }}>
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
                  background: isActive ? 'var(--accent)' : 'transparent',
                  opacity: isActive ? 0.1 : 1,
                } as React.CSSProperties}
              >
                {/* Number */}
                <span 
                  className="text-[9px] font-mono transition-colors duration-300 w-6"
                  style={{
                    color: isActive ? 'var(--accent)' : isPast ? 'var(--accent)' : 'rgba(255, 255, 255, 0.2)',
                    opacity: isPast && !isActive ? 0.5 : 1,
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
                    className="w-1 h-1 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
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
          <a href="https://github.com/rikoarik" target="_blank" rel="noopener noreferrer" className="transition-colors hover:opacity-100" style={{ color: 'rgba(255, 255, 255, 0.3)' }} onMouseEnter={(e) => {
            const root = getComputedStyle(document.documentElement);
            e.currentTarget.style.color = root.getPropertyValue('--accent').trim();
          }} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.3)'}>
            GitHub
          </a>
          <a href="https://linkedin.com/in/rikoarik" target="_blank" rel="noopener noreferrer" className="transition-colors hover:opacity-100" style={{ color: 'rgba(255, 255, 255, 0.3)' }} onMouseEnter={(e) => {
            const root = getComputedStyle(document.documentElement);
            e.currentTarget.style.color = root.getPropertyValue('--accent').trim();
          }} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.3)'}>
            LinkedIn
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
