'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export function useHorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIsland, setActiveIsland] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const isScrolling = useRef(false);
  const isLooping = useRef(false);
  const totalIslands = 7;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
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
  }, []);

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

  // Wheel scroll - ultra smooth scrolling for all mouse types
  useEffect(() => {
    if (isMobile || !containerRef.current) return;

    const container = containerRef.current;
    let velocity = 0;
    let animationId: number;
    let isRunning = false;
    let lastWheelTime = 0;
    let lastFrameTime = 0;
    let wheelDeltaHistory: number[] = [];
    
    const animate = (currentTime: number) => {
      if (!lastFrameTime) lastFrameTime = currentTime;
      const deltaTime = Math.min((currentTime - lastFrameTime) / 16.67, 2); // Normalize to ~60fps
      lastFrameTime = currentTime;
      
      // Frame-rate independent smooth scrolling
      const currentScroll = container.scrollLeft;
      
      // Apply velocity first
      const newScroll = currentScroll + velocity * deltaTime;
      
      // Much slower velocity decay for strong inertia effect
      velocity *= Math.pow(0.99, deltaTime); // Very slow decay = strong inertia
      
      container.scrollLeft = newScroll;
      
      // Clamp to bounds
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (newScroll <= 0) {
        container.scrollLeft = 0;
        velocity = 0;
      } else if (newScroll >= maxScroll) {
        container.scrollLeft = maxScroll;
        velocity = 0;
      }
      
      // Update scrollProgress in sync with scroll position
      const progress = maxScroll > 0 ? container.scrollLeft / maxScroll : 0;
      setScrollProgress(progress);
      
      // Keep animating while there's velocity - very low threshold
      if (Math.abs(velocity) > 0.01) {
        animationId = requestAnimationFrame(animate);
      } else {
        isRunning = false;
        velocity = 0;
        lastFrameTime = 0;
      }
    };
    
    const startAnimation = () => {
      if (!isRunning) {
        isRunning = true;
        lastFrameTime = 0;
        animationId = requestAnimationFrame(animate);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      const now = performance.now();
      const timeSinceLastWheel = now - lastWheelTime;
      lastWheelTime = now;
      
      // Normalize delta for different mouse types
      let delta = e.deltaY || e.deltaX;
      
      // Track delta history to detect mouse type
      wheelDeltaHistory.push(Math.abs(delta));
      if (wheelDeltaHistory.length > 5) {
        wheelDeltaHistory.shift();
      }
      
      // Detect mouse type: trackpad has smaller, more frequent deltas
      const avgDelta = wheelDeltaHistory.reduce((a, b) => a + b, 0) / wheelDeltaHistory.length;
      const isTrackpad = avgDelta < 30 && timeSinceLastWheel < 50;
      
      if (isTrackpad) {
        // Trackpad - direct scroll with multiplier
        delta *= 2.5;
        container.scrollLeft += delta;
        const maxScroll = container.scrollWidth - container.clientWidth;
        container.scrollLeft = Math.max(0, Math.min(container.scrollLeft, maxScroll));
      } else {
        // Regular mouse - smooth gradual scrolling with strong inertia
        // Use deltaMode to detect line scrolling (deltaMode 1 = line, 0 = pixel)
        const lineHeight = 40; // Line height in pixels
        const scrollAmount = e.deltaMode === 1 ? delta * lineHeight : delta;
        
        // Accumulate velocity for strong inertia effect
        // Much higher multiplier for noticeable momentum
        velocity += scrollAmount * 4.0;
        
        // Always start/continue animation for inertia
        if (!isRunning) {
          startAnimation();
        }
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', handleWheel);
      cancelAnimationFrame(animationId);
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
