'use client';

import { motion } from 'framer-motion';

interface CodeBracketsProps {
  className?: string;
  size?: number;
  color?: string;
}

export default function CodeBrackets({ 
  className = '',
  size = 60,
  color = 'var(--accent)'
}: CodeBracketsProps) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg width={size} height={size} viewBox="0 0 60 60">
        {/* Left bracket */}
        <motion.path
          d="M20 15 L10 30 L20 45"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        />
        
        {/* Right bracket */}
        <motion.path
          d="M40 15 L50 30 L40 45"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        />
        
        {/* Slash */}
        <motion.path
          d="M35 15 L25 45"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />
      </svg>
    </motion.div>
  );
}

