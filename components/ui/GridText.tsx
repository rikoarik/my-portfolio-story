'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GridTextProps {
  children: ReactNode;
  columns?: 2 | 3;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
  delay?: number;
}

export default function GridText({ 
  children, 
  columns = 2,
  gap = 'md',
  className = '',
  delay = 0
}: GridTextProps) {
  const gapClasses = {
    sm: 'gap-4',
    md: 'gap-6 sm:gap-8',
    lg: 'gap-8 sm:gap-12'
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: '-100px' }}
      className={`grid grid-cols-1 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''} ${gapClasses[gap]} ${className}`}
    >
      {Array.isArray(children) ? children.map((child, index) => (
        <motion.div key={index} variants={itemVariants}>
          {child}
        </motion.div>
      )) : (
        <motion.div variants={itemVariants}>{children}</motion.div>
      )}
    </motion.div>
  );
}


