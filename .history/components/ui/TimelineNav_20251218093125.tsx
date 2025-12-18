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
        // Calculate total width: from start of first island to end of last island
        const firstIsland = positions[0];
        const lastIsland = positions[positions.length - 1];
        // Total width = distance from first island start to last island end
        const calculatedWidth = (lastIsland.left + lastIsland.width) - firstIsland.left;
        setTotalWidth(calculatedWidth);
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

  // Calculate indicator position and width based on active island
  // Indicator should cover the full width of the active island
  let indicatorLeft: number;
  let indicatorWidth: number;
  
  if (islandPositions.length > activeIsland && totalWidth > 0 && islandPositions.length > 0) {
    // Use actual island position for precise alignment
    const activePosition = islandPositions[activeIsland];
    const firstIsland = islandPositions[0];
    
    // Calculate relative position: distance from first island start to active island start
    const relativeLeft = activePosition.left - firstIsland.left;
    // Calculate left position as percentage of total width
    const leftPercent = (relativeLeft / totalWidth) * 100;
    // Calculate width as percentage of total width
    const widthPercent = (activePosition.width / totalWidth) * 100;
    
    // Indicator starts from island's left edge and covers full island width
    indicatorLeft = Math.max(0, Math.min(100 - widthPercent, leftPercent));
    indicatorWidth = Math.min(widthPercent, 100 - indicatorLeft);
  } else {
    // Fallback: use equal spacing
    const islandWidthPercent = 100 / totalIslands;
    indicatorLeft = (activeIsland / totalIslands) * 100;
    indicatorWidth = islandWidthPercent;
  }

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
            
            {/* Active indicator bar - synchronized with active island position */}
            <motion.div 
              className="absolute top-0 h-[3px] bg-[#6BA8D4]"
              style={{ 
                width: `${indicatorWidth}%`,
                left: `${indicatorLeft}%`,
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              key={activeIsland} // Force re-animation when activeIsland changes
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

