'use client';

import { motion } from 'framer-motion';

interface TimelineNavProps {
  activeIsland: number;
  onIslandClick: (index: number) => void;
  totalIslands?: number;
  scrollProgress?: number;
}

const CHAPTERS = [
  { id: 'home', label: 'ComPsych', position: 5, lineHeight: 24 },
  { id: 'skills', label: 'Brand Strategy', position: 22, lineHeight: 20 },
  { id: 'projects', label: 'Tone of Voice', position: 38, lineHeight: 28 },
  { id: 'journey', label: 'Logo', position: 55, lineHeight: 22 },
  { id: 'testimonials', label: 'Typography', position: 66, lineHeight: 26 },
  { id: 'contact', label: 'Photography', position: 84, lineHeight: 18 },
  { id: 'secret', label: 'Color', position: 93, lineHeight: 24 },
];

export default function TimelineNav({ activeIsland, onIslandClick, totalIslands = 7, scrollProgress = 0 }: TimelineNavProps) {
  const chapters = CHAPTERS.slice(0, totalIslands);
  
  // Map scroll progress (0-1) to nav position (0-100%)
  const spacerPosition = scrollProgress * 100;


  return (
    <motion.nav
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-0 left-0 right-0 z-50"
    >
      <div className="relative h-24">
        {/* Dark gradient background matching theme */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(8, 8, 8, 0.98) 0%, rgba(8, 8, 8, 0.85) 70%, transparent 100%)',
          }}
        />

        {/* Ruler container */}
        <div className="relative h-full flex flex-col justify-end pb-6 px-0">
          {/* Multiple ruler lines with divider overlapping */}
          <div className="relative h-[8px] px-2">
            {/* Single row of vertical ticks */}
            <div className="absolute inset-0 left-2 right-2 flex items-center">
              {[...Array(200)].map((_, i) => (
                <div key={`tick-${i}`} className="flex-1 flex justify-center">
                  <div className="w-px h-[8px]" style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)' }} />
                </div>
              ))}
            </div>

            {/* Scroll indicator divider - horizontal line overlapping the ruler */}
            <div
              className="absolute flex items-center z-10"
              style={{ 
                transform: 'translateX(-50%)',
                left: `${spacerPosition}%`,
                top: '2px',
              }}
            >
              {/* Divider shape - horizontal line */}
              <div 
                className="w-12 h-[8px] bg-emerald-500 rounded-full"
                style={{
                  filter: 'drop-shadow(0 0 4px rgba(16, 185, 129, 0.6))',
                }}
              />
            </div>
          </div>

          {/* Labels positioned below the line with vertical lines */}
          <div className="relative h-12 mt-0">
            {chapters.map((chapter, index) => {
              const isActive = activeIsland === index;
              const isPast = index < activeIsland;

              return (
                <motion.button
                  key={chapter.id}
                  onClick={() => onIslandClick(index)}
                  className="absolute flex flex-col items-center"
                  style={{
                    left: `${chapter.position}%`,
                    transform: 'translateX(-50%)',
                  }}
                >
                  {/* Vertical line from main line to label */}
                  <motion.div
                    className="w-px"
                    style={{ height: chapter.lineHeight }}
                    animate={{
                      backgroundColor: isActive ? '#10B981' : isPast ? 'rgba(16, 185, 129, 0.5)' : 'rgba(255, 255, 255, 0.2)',
                    }}
                  />
                  {/* Label */}
                  <motion.span
                    className="text-[11px] font-medium tracking-wide whitespace-nowrap mt-1"
                    animate={{
                      color: isActive ? '#10B981' : isPast ? 'rgba(16, 185, 129, 0.6)' : 'rgba(255, 255, 255, 0.4)',
                      fontWeight: isActive ? 700 : 500,
                    }}
                    whileHover={{ color: '#10B981' }}
                    transition={{ duration: 0.2 }}
                  >
                    {chapter.label}
                  </motion.span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
