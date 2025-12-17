'use client';

import { motion } from 'framer-motion';

interface FloatingStarProps {
  className?: string;
  size?: number;
  delay?: number;
  color?: string;
}

export default function FloatingStar({ 
  className = '', 
  size = 20,
  delay = 0,
  color = 'var(--accent)'
}: FloatingStarProps) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0.4, 1, 0.4],
        scale: [0.8, 1.2, 0.8],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 0L14.59 8.41L24 12L14.59 15.59L12 24L9.41 15.59L0 12L9.41 8.41L12 0Z" />
      </svg>
    </motion.div>
  );
}

