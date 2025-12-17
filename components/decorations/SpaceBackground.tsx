'use client';

import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useMemo, useEffect, useState } from 'react';

interface SpaceBackgroundProps {
  scrollProgress?: number;
}

export default function SpaceBackground({ scrollProgress = 0 }: SpaceBackgroundProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 30 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 30 });

  const glowX = useTransform(smoothX, v => v * 0.3);
  const glowY = useTransform(smoothY, v => v * 0.3);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x * 40);
      mouseY.set(y * 40);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Simple stars
  const stars = useMemo(() =>
    [...Array(100)].map((_, i) => ({
      id: i,
      x: Math.random() * 500,
      y: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.3 + 0.1,
      delay: Math.random() * 5,
    })),
    []);

  const farOffset = prefersReducedMotion ? 0 : -scrollProgress * 200;

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden bg-[#080808]">
      {/* Subtle gradient with emerald tint */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 30% 30%, rgba(16, 185, 129, 0.03) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 70%, rgba(16, 185, 129, 0.02) 0%, transparent 45%),
            linear-gradient(180deg, #080808 0%, #050505 100%)
          `
        }}
      />

      {/* Mouse-following glow */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          left: '50%',
          top: '50%',
          x: glowX,
          y: glowY,
          marginLeft: '-300px',
          marginTop: '-300px',
          background: 'radial-gradient(circle, rgba(16,185,129,0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Stars */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateX(${farOffset}px)` }}
      >
        {stars.map(star => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
            animate={!prefersReducedMotion ? {
              opacity: [star.opacity, star.opacity * 0.4, star.opacity],
            } : {}}
            transition={{
              duration: 4 + Math.random() * 3,
              delay: star.delay,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)',
        }}
      />

      {/* Subtle noise */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />
    </div>
  );
}
