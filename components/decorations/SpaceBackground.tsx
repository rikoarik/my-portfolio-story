'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

interface SpaceBackgroundProps {
  scrollProgress?: number;
}

export default function SpaceBackground({ scrollProgress = 0 }: SpaceBackgroundProps) {
  const [mounted, setMounted] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 30 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 30 });

  const glowX = useTransform(smoothX, v => v * 0.2);
  const glowY = useTransform(smoothY, v => v * 0.2);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x * 30);
      mouseY.set(y * 30);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden" style={{ backgroundColor: 'var(--background)' }}>
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 20%, rgba(31, 125, 83, 0.04) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(37, 95, 56, 0.02) 0%, transparent 45%),
            linear-gradient(180deg, var(--background) 0%, transparent 100%)
          `
        }}
      />

      {/* Subtle mouse-following glow */}
      {mounted && (
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full"
          style={{
            left: '50%',
            top: '50%',
            x: glowX,
            y: glowY,
            marginLeft: '-400px',
            marginTop: '-400px',
            background: 'radial-gradient(circle, rgba(31,125,83,0.02) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      )}

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(24,35,15,0.6) 100%)',
        }}
      />

      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />
    </div>
  );
}
