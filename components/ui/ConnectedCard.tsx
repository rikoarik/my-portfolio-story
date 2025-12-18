'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ConnectedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  isLast?: boolean;
  index?: number;
  connectToNextIsland?: boolean;
}

export default function ConnectedCard({
  children,
  className = '',
  delay = 0,
  isLast = false,
  connectToNextIsland = false
}: ConnectedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, margin: '-100px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1] as const
      }}
      whileHover={{
        y: -4,
        scale: 1.01,
        transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
      }}
      className={`
        connected-card
        ${className}
      `}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ delay: delay + 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>

      {/* Connector line to next card with interconnected animation */}
      {!isLast && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          whileInView={{ height: '2.5rem', opacity: 1 }}
          viewport={{ once: false }}
          transition={{ delay: delay + 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px"
          style={{
            background: 'linear-gradient(to bottom, var(--accent), transparent)',
            opacity: 0.25,
          } as React.CSSProperties}
        />
      )}

      {/* Inter-Island Connector: Limited to not exceed timeline nav */}
      {connectToNextIsland && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          whileInView={{ height: 'calc(var(--nav-height-bottom) - 20px)', opacity: 1 }}
          viewport={{ once: false }}
          transition={{ delay: delay + 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px z-0"
          style={{
            background: 'linear-gradient(to bottom, var(--accent), var(--accent), transparent)',
            opacity: 0.25,
          } as React.CSSProperties}
        />
      )}
    </motion.div>
  );
}

