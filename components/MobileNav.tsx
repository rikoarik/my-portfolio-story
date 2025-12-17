'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface MobileNavProps {
  activeIsland: number;
  onIslandClick: (index: number) => void;
  totalIslands: number;
}

const CHAPTERS = [
  { id: 'intro', label: 'Awal Ketertarikan' },
  { id: 'learning', label: 'Fase Eksperimen' },
  { id: 'freelance', label: 'Freelance' },
  { id: 'production', label: 'Produksi Nyata' },
  { id: 'projects', label: 'Project & Dampak' },
  { id: 'scaling', label: 'Skala & Kompleksitas' },
  { id: 'architecture', label: 'Arsitektur' },
  { id: 'reliability', label: 'Stabilitas' },
  { id: 'working', label: 'Cara Kerja' },
  { id: 'future', label: 'Ke Depan' },
];

export default function MobileNav({ activeIsland, onIslandClick, totalIslands }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const chapters = CHAPTERS.slice(0, totalIslands);

  const handleClick = (index: number) => {
    onIslandClick(index);
    setIsOpen(false);
  };

  return (
    <>
      {/* Top bar */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 px-4 py-3 flex items-center justify-between"
        style={{
          background: 'linear-gradient(to bottom, rgba(7, 15, 54, 0.95) 0%, rgba(7, 15, 54, 0.8) 80%, transparent 100%)',
        }}
      >
        <div>
          <h2 className="text-base text-white/90" style={{ fontFamily: 'var(--font-heading)' }}>
            Riko Arik
          </h2>
          <p className="text-[9px] text-[#8DC9F4]/60 tracking-[0.15em] uppercase">
            Mobile Developer
          </p>
        </div>

        {/* Hamburger button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-white/5 border border-white/10"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 6 : 0 }}
            className="w-5 h-0.5 bg-white/70 rounded-full"
          />
          <motion.span
            animate={{ opacity: isOpen ? 0 : 1 }}
            className="w-5 h-0.5 bg-white/70 rounded-full"
          />
          <motion.span
            animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -6 : 0 }}
            className="w-5 h-0.5 bg-white/70 rounded-full"
          />
        </button>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#070F36]/95 backdrop-blur-sm pt-20 px-6 overflow-y-auto"
          >
            <nav className="space-y-1">
              {chapters.map((chapter, index) => {
                const isActive = activeIsland === index;
                return (
                  <motion.button
                    key={chapter.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleClick(index)}
                    className="w-full text-left py-3 px-4 rounded-lg flex items-center gap-3 transition-colors"
                    style={{
                      background: isActive ? 'rgba(141, 201, 244, 0.15)' : 'transparent',
                    }}
                  >
                    <span
                      className="text-xs font-mono w-8"
                      style={{ color: isActive ? '#8DC9F4' : 'rgba(255, 255, 255, 0.3)' }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="text-sm"
                      style={{
                        color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                        fontWeight: isActive ? 500 : 400,
                      }}
                    >
                      {chapter.label}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="mobileActiveIndicator"
                        className="ml-auto w-2 h-2 rounded-full bg-[#8DC9F4]"
                      />
                    )}
                  </motion.button>
                );
              })}
            </nav>

            {/* Links */}
            <div className="mt-8 pt-6 border-t border-white/10 flex gap-6 text-xs text-white/40 uppercase tracking-wider">
              <a href="https://github.com/rikoarik" target="_blank" rel="noopener noreferrer" className="hover:text-[#8DC9F4]">
                GitHub
              </a>
              <a href="https://linkedin.com/in/rikoarik" target="_blank" rel="noopener noreferrer" className="hover:text-[#8DC9F4]">
                LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom progress dots */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-4 left-0 right-0 z-50 flex justify-center gap-2 px-4"
      >
        <div className="flex gap-1.5 p-2 rounded-full bg-[#070F36]/80 backdrop-blur-sm border border-white/10">
          {chapters.map((_, index) => (
            <button
              key={index}
              onClick={() => onIslandClick(index)}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                background: activeIsland === index ? '#8DC9F4' : 'rgba(255, 255, 255, 0.2)',
                transform: activeIsland === index ? 'scale(1.3)' : 'scale(1)',
              }}
              aria-label={`Go to section ${index + 1}`}
            />
          ))}
        </div>
      </motion.div>
    </>
  );
}

