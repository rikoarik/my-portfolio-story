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

  // Scroll to specific island by ID - for navigation only
  const scrollToIsland = useCallback((index: number, smooth = true) => {
    if (!containerRef.current || isScrolling.current) return;

    // Handle infinite loop for navigation
    let targetIndex = index;

    // Loop forward: if index >= totalIslands, go to 0
    if (index >= totalIslands) {
      targetIndex = 0;
    }
    // Loop backward: if index < 0, go to last island
    else if (index < 0) {
      targetIndex = totalIslands - 1;
    }

    // Get all island positions
    const positions = getIslandPositions();

    // Calculate single set width
    let singleSetWidth = 0;
    if (positions.length >= totalIslands) {
      const firstSetEnd = positions[totalIslands - 1];
      singleSetWidth = firstSetEnd.left + firstSetEnd.width;
    } else {
      singleSetWidth = totalIslands * window.innerWidth;
    }

    // Find the island in the middle set (second set: index totalIslands to totalIslands*2)
    // The middle set starts at position totalIslands in the positions array
    const middleSetStartIndex = totalIslands;
    const targetPositionIndex = middleSetStartIndex + targetIndex;

    if (targetPositionIndex >= positions.length) {
      // Fallback: use first set
      const targetIsland = containerRef.current.querySelector(`#island-${targetIndex}`) as HTMLElement;
      if (!targetIsland) return;

      isScrolling.current = true;
      setActiveIsland(targetIndex);

      // Scroll to middle set position
      containerRef.current.scrollTo({
        left: targetIsland.offsetLeft + singleSetWidth,
        behavior: smooth ? 'smooth' : 'auto'
      });
    } else {
      const targetPos = positions[targetPositionIndex];

      isScrolling.current = true;
      setActiveIsland(targetIndex);

      containerRef.current.scrollTo({
        left: targetPos.left,
        behavior: smooth ? 'smooth' : 'auto'
      });
    }

    setTimeout(() => {
      isScrolling.current = false;
    }, smooth ? 800 : 50);
  }, [totalIslands, getIslandPositions]);

  // Handle scroll events - detect active island and update progress, handle infinite loop both directions
  useEffect(() => {
    if (isMobile || !containerRef.current) return;

    const container = containerRef.current;
    let singleSetWidth = 0;

    const handleScroll = () => {
      if (isScrolling.current) return;

      const scrollLeft = container.scrollLeft;
      const viewportCenter = scrollLeft + window.innerWidth / 2;

      // Get positions of all islands (including duplicates)
      const positions = getIslandPositions();

      // Calculate width of one set (original islands)
      // Since we have 3 sets, we can calculate from the gap between sets
      if (positions.length >= totalIslands * 3) {
        // We have all 3 sets, calculate from first set
        const firstSetEnd = positions[totalIslands - 1];
        singleSetWidth = firstSetEnd.left + firstSetEnd.width;
      } else if (positions.length >= totalIslands) {
        // At least one set is visible
        const firstSetEnd = positions[totalIslands - 1];
        singleSetWidth = firstSetEnd.left + firstSetEnd.width;
      } else {
        // Fallback
        singleSetWidth = totalIslands * window.innerWidth;
      }

      // Infinite loop forward: if we're in the end duplicate section, jump to middle section (same visual position)
      if (scrollLeft >= singleSetWidth * 2) {
        // We're in the end duplicate section, jump to middle section
        const newScrollLeft = scrollLeft - singleSetWidth;
        container.scrollLeft = newScrollLeft;
        // Don't return, allow progress calculation to happen with new position
      }

      // Infinite loop backward: if we're in the start duplicate, jump to middle section
      if (scrollLeft < singleSetWidth) {
        // We're in the start duplicate, jump to middle section
        const newScrollLeft = scrollLeft + singleSetWidth;
        container.scrollLeft = newScrollLeft;
        // Don't return, allow progress calculation with new position
      }

      // Calculate progress based on middle set (original islands)
      // Adjust scrollLeft to be relative to middle set
      const adjustedScrollLeft = scrollLeft - singleSetWidth;
      const progress = singleSetWidth > 0 ? adjustedScrollLeft / singleSetWidth : 0;
      setScrollProgress(Math.max(0, Math.min(1, progress)));

      // Find which island is most visible
      // We need to check islands in the middle set (positions from totalIslands to totalIslands*2)
      let closestIndex = 0;
      let closestDistance = Infinity;

      if (positions.length >= totalIslands * 2) {
        // Check middle set (second set of islands)
        positions.slice(totalIslands, totalIslands * 2).forEach((pos, relativeIndex) => {
          const distance = Math.abs(pos.center - viewportCenter);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = relativeIndex; // This is the island index (0-9)
          }
        });
      } else {
        // Fallback: check first set
        positions.slice(0, totalIslands).forEach((pos, index) => {
          const distance = Math.abs(pos.center - viewportCenter);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });
      }

      if (closestIndex !== activeIsland) {
        setActiveIsland(closestIndex);
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });

    // Initialize scroll position to middle set (original islands) after a short delay
    const initializeScroll = () => {
      if (container.scrollLeft === 0) {
        const positions = getIslandPositions();
        if (positions.length >= totalIslands) {
          const firstSetEnd = positions[totalIslands - 1];
          const width = firstSetEnd.left + firstSetEnd.width;
          container.scrollLeft = width; // Start at beginning of middle set
        }
      }
    };

    // Initialize after DOM is ready
    setTimeout(initializeScroll, 200);

    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [isMobile, activeIsland, getIslandPositions, totalIslands]);

  // Wheel scroll - smooth continuous scroll with Lenis
  useEffect(() => {
    if (isMobile || !containerRef.current) return;

    // Dynamically import Lenis to ensure it works on client side
    let lenis: Lenis;

    const initLenis = async () => {
      const LenisModule = await import('lenis');
      const LenisClass = LenisModule.default;

      lenis = new LenisClass({
        wrapper: containerRef.current!,
        content: containerRef.current!.firstElementChild as HTMLElement,
        orientation: 'horizontal',
        gestureOrientation: 'both',
        smoothWheel: true,
        wheelMultiplier: 0.8, // Slightly slower for more control
        touchMultiplier: 2,
        infinite: false, // We handle infinite manually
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
