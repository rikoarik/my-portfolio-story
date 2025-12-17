'use client';

import { ReactNode } from 'react';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import TimelineNav from './TimelineNav';
import SolarSystem from './decorations/SolarSystem';

interface HorizontalScrollProps {
  children: ReactNode;
}

export default function HorizontalScroll({ children }: HorizontalScrollProps) {
  const { containerRef, scrollProgress, activeIsland, isDragging, isMobile, scrollToIsland, totalIslands } = useHorizontalScroll();

  if (isMobile) {
    return (
      <div className="w-full min-h-screen overflow-y-auto">
        <SolarSystem scrollProgress={0} activeIsland={0} />
        <div className="flex flex-col">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`w-screen h-screen overflow-x-auto bg-[#080808] ${isDragging ? 'cursor-rocket-grabbing' : 'cursor-rocket'}`}
      style={{
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        background: '#080808',
      }}
    >
      <SolarSystem scrollProgress={scrollProgress} activeIsland={activeIsland} />

      <div className="flex h-full w-max relative z-10">
        {children}
      </div>

      <TimelineNav
        activeIsland={activeIsland}
        onIslandClick={scrollToIsland}
        totalIslands={totalIslands}
        scrollProgress={scrollProgress}
      />
    </div>
  );
}
