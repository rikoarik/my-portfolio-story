'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export default function MagneticButton({ 
  children, 
  className = '', 
  onClick,
  variant = 'primary' 
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 20, stiffness: 200 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    x.set(distX * 0.2);
    y.set(distY * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const getVariantStyles = (variant: 'primary' | 'secondary' | 'ghost') => {
    switch (variant) {
      case 'primary':
        return {
          className: 'text-[var(--background)] font-medium hover:opacity-90',
          style: { backgroundColor: 'var(--accent)' }
        };
      case 'secondary':
        return {
          className: 'bg-transparent hover:opacity-80',
          style: { 
            borderColor: 'var(--accent)',
            color: 'var(--accent)',
            borderWidth: '1px',
            borderStyle: 'solid'
          }
        };
      case 'ghost':
        return {
          className: 'hover:opacity-80',
          style: { color: 'var(--foreground)' }
        };
    }
  };

  const variantStyles = getVariantStyles(variant);

  return (
    <motion.button
      ref={ref}
      style={{ ...variantStyles.style, x: xSpring, y: ySpring }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className={`
        px-6 py-3 rounded-lg text-sm transition-all duration-300
        ${variantStyles.className}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
