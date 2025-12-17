'use client';

import { motion } from 'framer-motion';

interface FloatingOrbProps {
  className?: string;
  size?: number;
  color?: string;
  delay?: number;
  glowing?: boolean;
}

export default function FloatingOrb({ 
  className = '', 
  size = 40,
  color = 'var(--accent)',
  delay = 0,
  glowing = true
}: FloatingOrbProps) {
  return (
    <motion.div
      className={`absolute rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 30%, ${color}, transparent)`,
        boxShadow: glowing ? `0 0 ${size}px ${color}40, 0 0 ${size * 2}px ${color}20` : 'none',
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0.5, 0.8, 0.5],
        scale: [1, 1.1, 1],
        y: [0, -15, 0],
      }}
      transition={{
        duration: 5,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

