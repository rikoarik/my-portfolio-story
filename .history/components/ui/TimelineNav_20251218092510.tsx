'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface TimelineNavProps {
  activeIsland: number;
  onIslandClick: (index: number) => void;
  totalIslands?: number;
  containerRef?: React.RefObject<HTMLDivElement>;
  scrollProgress?: number;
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

export default function TimelineNav({ activeIsland, onIslandClick, totalIslands = 10, containerRef, scrollProgress = 0 }: TimelineNavProps) {
  const chapters = CHAPTERS.slice(0, totalIslands);
  const [islandPositions, setIslandPositions] = useState<Array<{ left: number; width: number; center: number }>>([]);
  const [totalWidth, setTotalWidth] = useState(0);

  // Get actual island positions from container
  useEffect(() => {
    if (!containerRef?.current) return;

    const updatePositions = () => {
      const container = containerRef.current;
      if (!container) return;

      const islands = container.querySelectorAll('[id^="island-"]');
      const positions: Array<{ left: number; width: number; center: number }> = [];
      
      // Get positions from middle set (original islands)
      const middleSetStart = totalIslands;
      const middleSetEnd = totalIslands * 2;
      
      Array.from(islands).slice(middleSetStart, middleSetEnd).forEach((island) => {
        const el = island as HTMLElement;
        positions.push({
          left: el.offsetLeft,
          width: el.offsetWidth,
          center: el.offsetLeft + el.offsetWidth / 2,
        });
      });

      if (positions.length > 0) {
        const lastIsland = positions[positions.length - 1];
        setTotalWidth(lastIsland.left + lastIsland.width);
        setIslandPositions(positions);
      }
    };

    updatePositions();
    window.addEventListener('resize', updatePositions);
    const interval = setInterval(updatePositions, 100); // Update periodically

    return () => {
      window.removeEventListener('resize', updatePositions);
      clearInterval(interval);
    };
  }, [containerRef, totalIslands]);

  // Calculate positions as percentages based on actual island positions
  const getIslandPositionPercent = (index: number): number => {
    if (islandPositions.length === 0 || totalWidth === 0) {
      // Fallback to equal spacing
      return totalIslands > 1 ? (index / (totalIslands - 1)) * 100 : 0;
    }
    
    if (index >= islandPositions.length) {
      // Use last position
      const lastPos = islandPositions[islandPositions.length - 1];
      return (lastPos.center / totalWidth) * 100;
    }
    
    const position = islandPositions[index];
    return (position.center / totalWidth) * 100;
  };

  // Calculate indicator width based on active island
  const activeIslandWidth = islandPositions.length > activeIsland && totalWidth > 0
    ? (islandPositions[activeIsland].width / totalWidth) * 100
    : 100 / totalIslands;
  
  // Calculate smooth scroll position for infinite loop indicator
  // Use scrollProgress (0-1) to create smooth infinite scrolling indicator
  // This ensures the indicator never "stops" at 0% or 100%, it loops smoothly
  const smoothScrollPosition = scrollProgress * 100;
  
  // For infinite loop: the indicator position is based on scrollProgress for smooth continuous movement
  // When scrollProgress loops from 1 to 0 or 0 to 1, the indicator moves smoothly without stopping
  const indicatorPosition = smoothScrollPosition;
  const indicatorWidth = activeIslandWidth;
  
  // Adjust position to center the indicator on the current scroll position
  // Clamp to ensure it stays within bounds but allows smooth transitions
  const indicatorLeft = Math.max(0, Math.min(100 - indicatorWidth, indicatorPosition - (indicatorWidth / 2)));

  // Generate tick marks (dividers) - many small vertical lines like ComPsych
  const tickMarks = Array.from({ length: 100 }, (_, i) => i);

  return (
    <motion.nav
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-0 left-0 right-0 z-50 hidden lg:block"
    >
      {/* Background gradient */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(7, 15, 54, 0.98) 0%, rgba(7, 15, 54, 0.95) 100%)',
        }}
      />

      {/* Timeline container */}
      <div className="relative px-6 py-4">
        <div className="max-w-[98vw] mx-auto">
          {/* Horizontal timeline line - ComPsych style */}
          <div className="relative">
            {/* Main horizontal line */}
            <div 
              className="absolute top-0 left-0 right-0 h-[1px] bg-white/10"
            />

            {/* Many small vertical tick marks - background grid */}
            <div className="absolute top-0 left-0 right-0">
              {tickMarks.map((tick) => {
                const tickPosition = (tick / (tickMarks.length - 1)) * 100;
                return (
                  <div
                    key={tick}
                    className="absolute top-0 w-px h-2 bg-white/5"
                    style={{ left: `${tickPosition}%` }}
                  />
                );
              })}
            </div>

            {/* Divider lines for each chapter - larger vertical lines within tick marks */}
            <div className="absolute top-0 left-0 right-0">
              {chapters.map((chapter, index) => {
                const positionPercent = getIslandPositionPercent(index);
                const isActive = activeIsland === index;
                return (
                  <div
                    key={`divider-${chapter.id}`}
                    className={`absolute top-0 w-px transition-all duration-300 ${
                      isActive 
                        ? 'h-5 bg-[#6BA8D4]/40' 
                        : 'h-4 bg-white/12'
                    }`}
                    style={{ left: `${positionPercent}%` }}
                  />
                );
              })}
            </div>
            
            {/* Active indicator bar - synchronized with scroll position, infinite loop support */}
            <motion.div 
              className="absolute top-0 h-[3px] bg-[#6BA8D4]"
              style={{ 
                width: `${indicatorWidth}%`,
                left: `${indicatorLeft}%`,
              }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            />

            {/* Timeline items - positioned based on actual content positions */}
            <div className="relative pt-6" style={{ height: '80px' }}>
              {chapters.map((chapter, index) => {
                const isActive = activeIsland === index;
                const isPast = index < activeIsland;
                const positionPercent = getIslandPositionPercent(index);

                return (
                  <motion.button
                    key={chapter.id}
                    onClick={() => onIslandClick(index)}
                    type="button"
                    className="flex flex-col items-center gap-0 group absolute"
                    style={{ 
                      left: `${positionPercent}%`,
                      transform: 'translateX(-50%)'
                    }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Vertical line from timeline to label - ComPsych style */}
                    <div className="relative flex flex-col items-center">
                      {/* Vertical line connector */}
                      <div 
                        className={`
                          w-px transition-all duration-300
                          ${isActive 
                            ? 'h-6 bg-[#6BA8D4]' 
                            : isPast
                              ? 'h-5 bg-[#6BA8D4]/20' 
                              : 'h-4 bg-white/10'
                          }
                        `}
                      />
                      
                      {/* Dot on timeline */}
                      <motion.div
                        className={`
                          w-1.5 h-1.5 rounded-full transition-all duration-300 relative z-10
                          ${isActive 
                            ? 'bg-[#6BA8D4] scale-150' 
                            : isPast 
                              ? 'bg-[#6BA8D4]/40' 
                              : 'bg-white/20'
                          }
                        `}
                        style={{ marginTop: '4px' }}
                        whileHover={{ scale: 1.5 }}
                      />
                    </div>

                    {/* Label below timeline */}
                    <div className="flex flex-col items-center gap-0.5 mt-3">
                      {/* Number */}
                      <motion.span
                        className={`
                          text-[9px] font-mono transition-colors duration-300
                          ${isActive 
                            ? 'text-[#6BA8D4]' 
                            : isPast 
                              ? 'text-[#6BA8D4]/50' 
                              : 'text-white/25'
                          }
                        `}
                      >
                        {chapter.number}
                      </motion.span>

                      {/* Label */}
                      <motion.span
                        className={`
                          text-[10px] font-medium transition-colors duration-300 whitespace-nowrap text-center leading-tight
                          ${isActive 
                            ? 'text-white/90' 
                            : isPast 
                              ? 'text-white/50' 
                              : 'text-white/35'
                          }
                        `}
                      >
                        {chapter.label}
                      </motion.span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

