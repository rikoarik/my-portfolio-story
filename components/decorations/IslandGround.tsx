'use client';

import { motion } from 'framer-motion';

interface IslandGroundProps {
  className?: string;
  color?: string;
  glowColor?: string;
}

export default function IslandGround({ 
  className = '',
  color = '#1a1a2e',
  glowColor = 'var(--accent)'
}: IslandGroundProps) {
  return (
    <motion.div
      className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] ${className}`}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
    >
      <svg viewBox="0 0 800 200" className="w-full h-auto" preserveAspectRatio="none">
        <defs>
          <linearGradient id="groundGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor="#0a0a0f" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Main island shape */}
        <path
          d="M0 200 L0 120 Q100 80 200 100 Q300 60 400 80 Q500 50 600 90 Q700 70 800 110 L800 200 Z"
          fill="url(#groundGradient)"
        />
        
        {/* Top glow line */}
        <path
          d="M0 120 Q100 80 200 100 Q300 60 400 80 Q500 50 600 90 Q700 70 800 110"
          fill="none"
          stroke={glowColor}
          strokeWidth="2"
          filter="url(#glow)"
          opacity="0.6"
        />
        
        {/* Decorative dots on the ground */}
        <circle cx="150" cy="110" r="3" fill={glowColor} opacity="0.4" />
        <circle cx="350" cy="85" r="2" fill={glowColor} opacity="0.3" />
        <circle cx="550" cy="95" r="4" fill={glowColor} opacity="0.5" />
        <circle cx="700" cy="100" r="2" fill={glowColor} opacity="0.3" />
      </svg>
    </motion.div>
  );
}

