'use client';

import { motion } from 'framer-motion';

interface GeometricShapesProps {
  className?: string;
}

export default function GeometricShapes({ className = '' }: GeometricShapesProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Hexagon */}
      <motion.div
        className="absolute top-[10%] right-[15%]"
        animate={{ rotate: 360, y: [0, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60">
          <polygon
            points="30,5 55,17.5 55,42.5 30,55 5,42.5 5,17.5"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </motion.div>

      {/* Circle */}
      <motion.div
        className="absolute bottom-[20%] left-[10%]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle
            cx="40"
            cy="40"
            r="35"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1"
            strokeDasharray="5 5"
          />
        </svg>
      </motion.div>

      {/* Triangle */}
      <motion.div
        className="absolute top-[40%] left-[5%]"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        <svg width="50" height="50" viewBox="0 0 50 50">
          <polygon
            points="25,5 45,40 5,40"
            fill="none"
            stroke="#a855f7"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </motion.div>

      {/* Plus */}
      <motion.div
        className="absolute top-[60%] right-[20%]"
        animate={{ rotate: 180, scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30">
          <path
            d="M15 5 L15 25 M5 15 L25 15"
            stroke="#10b981"
            strokeWidth="2"
            opacity="0.4"
          />
        </svg>
      </motion.div>

      {/* Dots pattern */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-accent"
          style={{
            top: `${20 + i * 12}%`,
            right: `${5 + i * 3}%`,
            opacity: 0.2,
          }}
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
        />
      ))}
    </div>
  );
}

