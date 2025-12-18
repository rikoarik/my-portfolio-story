'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface TextLayoutProps {
  children: ReactNode;
  variant?: 'grid' | 'asymmetric' | 'side-by-side' | 'split' | 'overlay' | 'zigzag' | 'vertical';
  columns?: 2 | 3;
  className?: string;
  delay?: number;
}

export default function TextLayout({ 
  children, 
  variant = 'vertical',
  columns = 2,
  className = '',
  delay = 0
}: TextLayoutProps) {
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

  // Grid Layout
  if (variant === 'grid') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
        className={`grid grid-cols-1 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''} gap-6 sm:gap-8 ${className}`}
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

  // Asymmetric Layout (alternating left-right)
  if (variant === 'asymmetric') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
        className={`space-y-8 sm:space-y-12 ${className}`}
      >
        {Array.isArray(children) ? children.map((child, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className={`flex flex-col ${index % 2 === 0 ? 'items-start text-left' : 'items-end text-right'} sm:max-w-2xl ${index % 2 === 0 ? 'sm:ml-0' : 'sm:ml-auto'}`}
          >
            {child}
          </motion.div>
        )) : (
          <motion.div variants={itemVariants}>{children}</motion.div>
        )}
      </motion.div>
    );
  }

  // Side-by-Side Layout
  if (variant === 'side-by-side') {
    const childrenArray = Array.isArray(children) ? children : [children];
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
        className={`flex flex-col lg:flex-row gap-8 lg:gap-12 items-start ${className}`}
      >
        {childrenArray.map((child, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className={`flex-1 ${index === 0 ? 'lg:max-w-lg' : 'lg:max-w-md'}`}
          >
            {child}
          </motion.div>
        ))}
      </motion.div>
    );
  }

  // Split Layout
  if (variant === 'split') {
    const childrenArray = Array.isArray(children) ? children : [children];
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
        className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start ${className}`}
      >
        {childrenArray.map((child, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className={index === 0 ? 'lg:pr-8 lg:border-r border-white/10' : 'lg:pl-8'}
          >
            {child}
          </motion.div>
        ))}
      </motion.div>
    );
  }

  // Zigzag Layout (alternating with visual elements)
  if (variant === 'zigzag') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
        className={`space-y-12 ${className}`}
      >
        {Array.isArray(children) ? children.map((child, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-center`}
          >
            <div className={`flex-1 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
              {child}
            </div>
          </motion.div>
        )) : (
          <motion.div variants={itemVariants}>{children}</motion.div>
        )}
      </motion.div>
    );
  }

  // Default: Vertical Layout
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: '-100px' }}
      className={`space-y-6 ${className}`}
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


