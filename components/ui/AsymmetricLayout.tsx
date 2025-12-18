'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AsymmetricLayoutProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function AsymmetricLayout({ 
  children, 
  className = '',
  delay = 0
}: AsymmetricLayoutProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: delay
      }
    }
  };

  const getItemVariants = (index: number) => ({
    hidden: { opacity: 0, x: index % 2 === 0 ? -30 : 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  });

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
          variants={getItemVariants(index)}
          className={`flex flex-col ${index % 2 === 0 ? 'items-start text-left' : 'items-end text-right lg:ml-auto'} sm:max-w-2xl`}
        >
          {child}
        </motion.div>
      )) : (
        <motion.div variants={getItemVariants(0)}>{children}</motion.div>
      )}
    </motion.div>
  );
}

