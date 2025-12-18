'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { ColorPalette } from '@/lib/colorPalettes';

export default function ThemeSwitcher() {
  const { currentPalette, palettes, setPalette } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  // Close panel on outside click
  useEffect(() => {
    if (isOpen) {
      const handleClickOutside = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (!target.closest('[data-theme-switcher]')) {
          setIsOpen(false);
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (isOpen) {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setIsOpen(false);
        }
      };
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen]);

  const handlePaletteSelect = (palette: ColorPalette) => {
    setPalette(palette.id);
    // Optionally close panel after selection
    // setIsOpen(false);
  };

  return (
    <>
      {/* Floating Settings Button */}
      <motion.button
        data-theme-switcher
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10 bg-white/5 hover:bg-white/10 transition-all shadow-lg hover:shadow-xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.3 }}
        aria-label="Theme Settings"
      >
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white/80"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" />
        </motion.svg>
      </motion.button>

      {/* Theme Selection Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Panel */}
            <motion.div
              data-theme-switcher
              initial={{ opacity: 0, x: 100, y: 0 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: 100, y: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] max-h-[80vh] overflow-y-auto rounded-2xl backdrop-blur-xl border border-white/10 bg-white/5 shadow-2xl p-6 md:bottom-6 md:right-6 sm:bottom-4 sm:right-4 sm:w-[calc(100vw-2rem)]"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white/90" style={{ fontFamily: 'var(--font-heading)' }}>
                  Choose Theme
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors text-white/60 hover:text-white/90"
                  aria-label="Close"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Palette Grid */}
              <div className="grid grid-cols-2 gap-3">
                {palettes.map((palette) => {
                  const isActive = currentPalette.id === palette.id;
                  return (
                    <motion.button
                      key={palette.id}
                      onClick={() => handlePaletteSelect(palette)}
                      className={`relative p-3 rounded-xl border-2 transition-all text-left ${
                        isActive
                          ? 'border-white/30 bg-white/10'
                          : 'border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/5'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Color Swatches */}
                      <div className="flex gap-1 mb-2">
                        {palette.preview.map((color, idx) => (
                          <div
                            key={idx}
                            className="flex-1 h-8 rounded-md"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>

                      {/* Palette Name */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-white/80">{palette.name}</span>
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-5 h-5 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: 'var(--accent)' }}
                          >
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="white"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </motion.div>
                        )}
                      </div>

                      {/* Category Badge */}
                      <span className="text-[10px] text-white/40 uppercase tracking-wider mt-1 block">
                        {palette.category}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Footer Info */}
              <div className="mt-6 pt-4 border-t border-white/5">
                <p className="text-xs text-white/40 text-center">
                  Theme preference saved automatically
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

