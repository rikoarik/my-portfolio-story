'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface TopNavProps {
  activeIsland?: number;
  onIslandClick?: (index: number) => void;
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

export default function TopNav({ activeIsland, onIslandClick }: TopNavProps) {
  const [bgGradient, setBgGradient] = useState('');

  useEffect(() => {
    const updateGradient = () => {
      const color1 = getBackgroundRgba(0.98);
      const color2 = getBackgroundRgba(0.9);
      setBgGradient(`linear-gradient(to bottom, ${color1} 0%, ${color2} 80%, transparent 100%)`);
    };

    updateGradient();
    // Update on theme change
    const interval = setInterval(updateGradient, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 hidden lg:block"
    >
      {/* Background gradient */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: bgGradient || 'linear-gradient(to bottom, var(--background) 0%, var(--background) 80%, transparent 100%)',
        } as React.CSSProperties}
      />

      <div className="relative z-10 px-16 py-8">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Left: Brand */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h4 
              className="text-base text-white/90 tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              My Portfolio
            </h4>
          </motion.div>

          {/* Right: Links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center gap-6"
          >
            <a 
              href="https://github.com/rikoarik" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-sm text-white/60 transition-colors hover:opacity-100"
              style={{ 
                color: 'rgba(255, 255, 255, 0.6)',
              } as React.CSSProperties}
              onMouseEnter={(e) => {
                const root = getComputedStyle(document.documentElement);
                e.currentTarget.style.color = root.getPropertyValue('--accent').trim();
              }}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'}
            >
              GitHub
            </a>
            <a 
              href="https://linkedin.com/in/rikoarik" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-sm text-white/60 transition-colors hover:opacity-100"
              style={{ 
                color: 'rgba(255, 255, 255, 0.6)',
              } as React.CSSProperties}
              onMouseEnter={(e) => {
                const root = getComputedStyle(document.documentElement);
                e.currentTarget.style.color = root.getPropertyValue('--accent').trim();
              }}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'}
            >
              LinkedIn
            </a>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}

