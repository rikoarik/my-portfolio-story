'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export function useHorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIsland, setActiveIsland] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const isScrolling = useRef(false);
  const totalIslands = 10;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Scroll to specific island by index
  const scrollToIsland = useCallback((index: number) => {
    if (!containerRef.current) return;

    // Clamp index to valid range
    const targetIndex = Math.max(0, Math.min(index, totalIslands - 1));

    const island = containerRef.current.querySelector(`#island-${targetIndex}`) as HTMLElement;
    if (!island) {
      console.log('Island not found:', targetIndex);
      return;
    }

    isScrolling.current = true;
    setActiveIsland(targetIndex);

    // Scroll to the island
    containerRef.current.scrollTo({
      left: island.offsetLeft,
      behavior: 'smooth'
    });

    setTimeout(() => {
      isScrolling.current = false;
    }, 1000);
  }, [totalIslands]);

  // Handle scroll events - detect active island and update progress
  useEffect(() => {
    if (isMobile || !containerRef.current) return;

    const container = containerRef.current;

    const handleScroll = () => {
      if (isScrolling.current) return;

      const scrollLeft = container.scrollLeft;
      const viewportCenter = scrollLeft + window.innerWidth / 2;
      const totalScrollWidth = container.scrollWidth - window.innerWidth;

      // Update progress
      const progress = totalScrollWidth > 0 ? scrollLeft / totalScrollWidth : 0;
      setScrollProgress(progress);

      // Find which island is most visible
      const islands = container.querySelectorAll('[id^="island-"]');
      let closestIndex = 0;
      let closestDistance = Infinity;

      islands.forEach((island, index) => {
        const el = island as HTMLElement;
        const center = el.offsetLeft + el.offsetWidth / 2;
        const distance = Math.abs(center - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      if (closestIndex !== activeIsland) {
        setActiveIsland(closestIndex);
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [isMobile, activeIsland]);

  // Keyboard navigation
  useEffect(() => {
    if (isMobile) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isScrolling.current) return;

      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        scrollToIsland(activeIsland + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        scrollToIsland(activeIsland - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobile, scrollToIsland, activeIsland]);

  // Drag functionality
  useEffect(() => {
    if (isMobile || !containerRef.current) return;

    const container = containerRef.current;
    let isDown = false;
    let startX: number;
    let scrollLeft: number;
    let dragDistance = 0;

    const handleMouseDown = (e: MouseEvent) => {
      // Don't start drag if clicking on sidebar nav
      const target = e.target as HTMLElement;
      if (target.closest('nav')) return;
      
      isDown = true;
      setIsDragging(true);
      startX = e.pageX;
      scrollLeft = container.scrollLeft;
      dragDistance = 0;
    };

    const handleMouseUp = () => {
      if (!isDown) return;
      isDown = false;
      setIsDragging(false);

      // Snap to nearest island
      if (Math.abs(dragDistance) > 100) {
        if (dragDistance > 0) {
          scrollToIsland(activeIsland + 1);
        } else {
          scrollToIsland(activeIsland - 1);
        }
      } else {
        scrollToIsland(activeIsland);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX;
      dragDistance = startX - x;
      container.scrollLeft = scrollLeft + dragDistance;
    };

    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile, scrollToIsland, activeIsland]);

  return {
    containerRef,
    scrollProgress,
    activeIsland,
    isDragging,
    isMobile,
    scrollToIsland,
    totalIslands,
  };
}
