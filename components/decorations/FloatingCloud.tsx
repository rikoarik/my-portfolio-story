'use client';

import { motion } from 'framer-motion';

interface FloatingCloudProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  delay?: number;
  duration?: number;
}

export default function FloatingCloud({ 
  className = '', 
  size = 'md',
  delay = 0,
  duration = 8
}: FloatingCloudProps) {
  const sizes = {
    sm: 'w-16 h-8',
    md: 'w-24 h-12',
    lg: 'w-36 h-18',
  };

  return (
    <motion.div
      className={`absolute ${sizes[size]} ${className}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ 
        opacity: [0.3, 0.6, 0.3],
        x: [0, 20, 0],
        y: [0, -10, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg viewBox="0 0 100 50" fill="currentColor" className="w-full h-full text-white/10">
        <ellipse cx="30" cy="35" rx="25" ry="15" />
        <ellipse cx="55" cy="30" rx="30" ry="20" />
        <ellipse cx="75" cy="35" rx="20" ry="12" />
        <ellipse cx="45" cy="25" rx="20" ry="15" />
      </svg>
    </motion.div>
  );
}

