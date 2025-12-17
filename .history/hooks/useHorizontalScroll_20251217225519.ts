'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import type Lenis from 'lenis'; // Type-only import

export function useHorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIsland, setActiveIsland] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const isScrolling = useRef(false);
  const isLooping = useRef(false);
  const totalIslands = 10;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Get island element positions
  const getIslandPositions = useCallback(() => {
    if (!containerRef.current) return [];
    const islands = containerRef.current.querySelectorAll('[id^="island-"]');
    return Array.from(islands).map((island) => {
      const el = island as HTMLElement;
      return {
        left: el.offsetLeft,
        width: el.offsetWidth,
        center: el.offsetLeft + el.offsetWidth / 2,
      };
    });
  }, []);

  // Scroll to specific island by ID with infinite loop support
  const scrollToIsland = useCallback((index: number, smooth = true) => {
    if (!containerRef.current || isScrolling.current) return;

    // Handle infinite loop
    let targetIndex = index;

    // Going forward past last island -> loop to first
    if (index >= totalIslands) {
      targetIndex = 0;
      isLooping.current = true;
    }
    // Going backward past first island -> loop to last
    else if (index < 0) {
      targetIndex = totalIslands - 1;
      isLooping.current = true;
    }

    const island = containerRef.current.querySelector(`#island-${targetIndex}`) as HTMLElement;
    if (!island) return;

    isScrolling.current = true;
    setActiveIsland(targetIndex);

    // If looping, do instant jump then smooth scroll for seamless effect
    if (isLooping.current) {
      // For loop transitions, use smooth scroll directly
      containerRef.current.scrollTo({
        left: island.offsetLeft,
        behavior: smooth ? 'smooth' : 'auto'
      });
      isLooping.current = false;
    } else {
      containerRef.current.scrollTo({
        left: island.offsetLeft,
        behavior: smooth ? 'smooth' : 'auto'
      });
    }

    setTimeout(() => {
      isScrolling.current = false;
    }, smooth ? 1000 : 50);
  }, [totalIslands]);

  // Handle scroll events - detect active island and update progress in sync
  useEffect(() => {
    if (isMobile || !containerRef.current) return;

    const container = containerRef.current;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const viewportCenter = scrollLeft + window.innerWidth / 2;
      const totalScrollWidth = container.scrollWidth - window.innerWidth;

      // Direct progress update - no lerp, sync with scroll position
      const progress = totalScrollWidth > 0 ? scrollLeft / totalScrollWidth : 0;
      setScrollProgress(progress);

      // Find which island is most visible
      const positions = getIslandPositions();
      let closestIndex = 0;
      let closestDistance = Infinity;

      positions.forEach((pos, index) => {
        const distance = Math.abs(pos.center - viewportCenter);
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
    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [isMobile, activeIsland, getIslandPositions]);

  // Wheel scroll - handled by Lenis for unified smooth feeling
  useEffect(() => {
    if (isMobile || !containerRef.current) return;

    // Dynamically import Lenis to ensure it works on client side
    let lenis: Lenis;

    const initLenis = async () => {
      const LenisModule = await import('lenis');
      const LenisClass = LenisModule.default;

      lenis = new LenisClass({
        wrapper: containerRef.current!,
        content: containerRef.current!.firstElementChild as HTMLElement, // inner wrapper
        orientation: 'horizontal',
        gestureOrientation: 'both', // allows vertical scroll to control horizontal
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);
    };

    initLenis();

    return () => {
      if (lenis) {
        lenis.destroy();
      }
    };
  }, [isMobile]);

  // Keyboard navigation with infinite loop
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

  // Drag functionality with infinite loop
  useEffect(() => {
    if (isMobile || !containerRef.current) return;

    const container = containerRef.current;
    let isDown = false;
    let startX: number;
    let scrollLeft: number;
    let dragDistance = 0;

    const handleMouseDown = (e: MouseEvent) => {
      // Don't start drag if clicking on nav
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

      // Snap with infinite loop support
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
