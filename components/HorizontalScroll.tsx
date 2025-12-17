'use client';

import { ReactNode } from 'react';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import SidebarNav from './SidebarNav';
import MobileNav from './MobileNav';
import SpaceBackground from './decorations/SpaceBackground';

interface HorizontalScrollProps {
  children: ReactNode;
}

export default function HorizontalScroll({ children }: HorizontalScrollProps) {
  const { containerRef, scrollProgress, activeIsland, isDragging, isMobile, scrollToIsland, totalIslands } = useHorizontalScroll();

  if (isMobile) {
    return (
      <div className="w-full min-h-screen overflow-y-auto">
        <SpaceBackground scrollProgress={0} />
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
      className={`w-screen h-screen overflow-x-auto bg-[#070F36] ${isDragging ? 'cursor-grabbing' : 'cursor-default'}`}
      style={{
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        background: '#070F36',
      }}
    >
      <SpaceBackground scrollProgress={scrollProgress} />

      <SidebarNav
        activeIsland={activeIsland}
        onIslandClick={scrollToIsland}
        totalIslands={totalIslands}
      />

      <div className="flex h-full w-max relative z-10">
        {children}
      </div>
    </div>
  );
}
