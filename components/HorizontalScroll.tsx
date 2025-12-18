'use client';

import { ReactNode } from 'react';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import TopNav from './ui/TopNav';
import MobileNav from './MobileNav';
import TimelineNav from './ui/TimelineNav';
import LiquidEtherBackground from './decorations/LiquidEtherBackground';

interface HorizontalScrollProps {
  children: ReactNode;
}

export default function HorizontalScroll({ children }: HorizontalScrollProps) {
  const { containerRef, scrollProgress, activeIsland, isDragging, isMobile, scrollToIsland, totalIslands } = useHorizontalScroll();

  if (isMobile) {
    return (
      <div className="w-full min-h-screen overflow-y-auto">
        <LiquidEtherBackground />
        <MobileNav
          activeIsland={activeIsland}
          onIslandClick={scrollToIsland}
          totalIslands={totalIslands}
        />
        <div className="flex flex-col">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`w-screen h-screen overflow-x-auto ${isDragging ? 'cursor-grabbing' : 'cursor-default'}`}
      style={{
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        background: 'var(--background)',
      }}
    >
      <LiquidEtherBackground />

      <TopNav
        activeIsland={activeIsland}
        onIslandClick={scrollToIsland}
      />

      <TimelineNav
        activeIsland={activeIsland}
        onIslandClick={scrollToIsland}
        totalIslands={totalIslands}
        containerRef={containerRef}
        scrollProgress={scrollProgress}
      />

      <div className="flex h-full w-max relative z-10 gap-0">
        {/* Duplicated content at start for backward infinite scroll */}
        <div className="flex h-full gap-0">
          {children}
        </div>
        {/* Original content */}
        <div className="flex h-full gap-0">
          {children}
        </div>
        {/* Duplicated content at end for forward infinite scroll */}
        <div className="flex h-full gap-0">
          {children}
        </div>
      </div>
    </div>
  );
}
