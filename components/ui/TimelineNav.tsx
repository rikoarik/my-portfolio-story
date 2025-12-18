import { motion, useSpring, useTransform, useMotionValue } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

interface TimelineNavProps {
  activeIsland: number;
  onIslandClick: (index: number) => void;
  totalIslands?: number;
  containerRef?: React.RefObject<HTMLDivElement | null>;
  scrollProgress?: number;
}

const CHAPTERS = [
  { id: 'intro', label: 'Awal Ketertarikan', number: '001', color: 'var(--accent)' },
  { id: 'learning', label: 'Fase Eksperimen', number: '002', color: 'var(--accent-secondary)' },
  { id: 'freelance', label: 'Freelance', number: '003', color: 'var(--accent-warm)' },
  { id: 'production', label: 'Produksi Nyata', number: '004', color: 'var(--accent-green)' },
  { id: 'projects', label: 'Project & Dampak', number: '005', color: 'var(--accent)' },
  { id: 'scaling', label: 'Skala & Kompleksitas', number: '006', color: 'var(--accent-secondary)' },
  { id: 'architecture', label: 'Arsitektur', number: '007', color: 'var(--accent-warm)' },
  { id: 'reliability', label: 'Stabilitas', number: '008', color: 'var(--accent-green)' },
  { id: 'working', label: 'Cara Kerja', number: '009', color: 'var(--accent)' },
  { id: 'future', label: 'Ke Depan', number: '010', color: 'var(--accent-secondary)' },
];

export default function TimelineNav({ activeIsland, onIslandClick, totalIslands = 10, containerRef, scrollProgress = 0 }: TimelineNavProps) {
  const chapters = CHAPTERS.slice(0, totalIslands);
  const [islandPositions, setIslandPositions] = useState<Array<{ left: number; width: number; center: number }>>([]);
  const [totalWidth, setTotalWidth] = useState(0);

  // Get actual island positions from container for clickable areas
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

      const islandArray = Array.from(islands);
      if (islandArray.length < middleSetEnd) return;

      islandArray.slice(middleSetStart, middleSetEnd).forEach((island) => {
        const el = island as HTMLElement;
        positions.push({
          left: el.offsetLeft,
          width: el.offsetWidth,
          center: el.offsetLeft + el.offsetWidth / 2,
        });
      });

      if (positions.length > 0) {
        const firstIsland = positions[0];
        const lastIsland = positions[positions.length - 1];
        const calculatedWidth = (lastIsland.left + lastIsland.width) - firstIsland.left;
        setTotalWidth(calculatedWidth);
        setIslandPositions(positions);
      }
    };

    updatePositions();
    window.addEventListener('resize', updatePositions);
    const interval = setInterval(updatePositions, 500);

    return () => {
      window.removeEventListener('resize', updatePositions);
      clearInterval(interval);
    };
  }, [containerRef, totalIslands]);

  const getIslandPositionPercent = (index: number): number => {
    if (islandPositions.length === 0 || totalWidth === 0) {
      // Fallback to evenly distributed
      // Adjust to center of segments: (index + 0.5) / total * 100
      return ((index + 0.5) / totalIslands) * 100;
    }

    // Position based on actual center of island relative to total set width
    if (index < islandPositions.length) {
      const position = islandPositions[index];
      const firstIslandLeft = islandPositions[0].left;
      return ((position.center - firstIslandLeft) / totalWidth) * 100;
    }
    return 0;
  };

  // Virtual Progress Logic for Seamless Loop
  const loopCount = useRef(0);
  const prevProgress = useRef(scrollProgress);
  const virtualProgress = useMotionValue(scrollProgress * 100);

  // Update virtual progress with loop detection
  useEffect(() => {
    const curr = scrollProgress;
    const prev = prevProgress.current;

    // Detect wrap around
    if (curr - prev < -0.5) {
      loopCount.current++;
    } else if (curr - prev > 0.5) {
      loopCount.current--;
    }

    // Update motion value
    const totalVal = (loopCount.current + curr) * 100;
    virtualProgress.set(totalVal);

    prevProgress.current = curr;
  }, [scrollProgress, virtualProgress]);

  // Smooth spring for the indicator
  const springProgress = useSpring(virtualProgress, {
    stiffness: 300,
    damping: 30,
    mass: 1
  });

  // Calculate indicator width
  // Use a fixed percentage based on total islands for stability during loop
  const indicatorWidthPercent = 100 / totalIslands;

  // Helper for positive modulo
  const mod = (n: number, m: number) => ((n % m) + m) % m;

  // Transforms for Ghosting (Main, Left, Right)
  // We want the rendering to be continuous.
  // We map the sprung value back to 0-100% range for display
  const mainLeft = useTransform(springProgress, (v) => `${mod(v, 100)}%`);
  const ghostLeft = useTransform(springProgress, (v) => `${mod(v, 100) - 100}%`);
  const ghostRight = useTransform(springProgress, (v) => `${mod(v, 100) + 100}%`);

  // Generate ticks
  const tickMarks = Array.from({ length: 60 }, (_, i) => i);

  return (
    <motion.nav
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="fixed bottom-0 left-0 right-0 z-50 hidden lg:block pb-6"
    >
      <div className="relative w-full max-w-[95vw] mx-auto">
        {/* Main Line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />

        {/* Ticks */}
        <div className="absolute top-0 left-0 right-0 pointer-events-none">
          {tickMarks.map((tick) => {
            const percent = (tick / (tickMarks.length - 1)) * 100;
            const isMajor = tick % 5 === 0;
            return (
              <div
                key={tick}
                className={`absolute top-0 w-px ${isMajor ? 'h-3 bg-white/10' : 'h-1.5 bg-white/5'}`}
                style={{ left: `${percent}%` }}
              />
            );
          })}
        </div>

        {/* Indicators - Main + Ghosts for seamless loop */}
        {/* Render 3 indicators to ensure smooth entry/exit from edges */}
        {[mainLeft, ghostLeft, ghostRight].map((leftPos, idx) => (
          <motion.div
            key={idx}
            className="absolute top-[1px] h-[3px] rounded-full shadow-[0_0_15px_rgba(255,255,255,0.3)]"
            style={{
              left: leftPos,
              width: `${indicatorWidthPercent}%`,
              backgroundColor: chapters[activeIsland]?.color || 'var(--accent)',
              x: '-50%' // Center the indicator on the point? No, left is start. 
              // Actually if scrollProgress 0 means start of island 1, and width is 1 island...
              // Then left=0, width=10% covers 0-10%. Perfect.
              // Taking out x: -50%
            }}
            animate={{
              backgroundColor: chapters[activeIsland]?.color || 'var(--accent)'
            }}
          />
        ))}

        {/* Chapter Markers & Labels */}
        <div className="relative pt-6 h-20">
          {chapters.map((chapter, index) => {
            const positionPercent = getIslandPositionPercent(index);
            const isActive = activeIsland === index;
            // Improved "Past" logic for loop: 
            // If active is 0, is 9 past? In a loop, yes? 
            // Let's stick to linear "past" visually for now, or just highlight active.
            const isPast = index < activeIsland;

            return (
              <button
                key={chapter.id}
                onClick={() => onIslandClick(index)}
                className="absolute top-0 flex flex-col items-center group"
                // Center the button on the calculated center point
                style={{
                  left: `${positionPercent}%`,
                  transform: 'translateX(-50%)'
                }}
              >
                {/* Connector Line */}
                <div
                  className={`w-px mb-2 transition-all duration-300 ${isActive ? 'h-6' : 'h-3 group-hover:h-5'}`}
                  style={{ backgroundColor: isActive || isPast ? chapter.color : 'rgba(255,255,255,0.1)' }}
                />

                {/* Text Content */}
                <div className="flex flex-col items-center gap-0.5">
                  <span
                    className="text-[10px] font-mono tracking-wider transition-colors duration-300"
                    style={{ color: isActive ? chapter.color : 'rgba(255,255,255,0.3)' }}
                  >
                    {chapter.number}
                  </span>
                  <span
                    className={`text-xs font-medium whitespace-nowrap transition-all duration-300 ${isActive ? 'opacity-100 scale-105' : 'opacity-40 group-hover:opacity-70'}`}
                    style={{ color: isActive ? '#fff' : '#fff' }}
                  >
                    {chapter.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}

