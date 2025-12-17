'use client';

import { motion } from 'framer-motion';

type ObjectType = 'moon' | 'satellite' | 'asteroid' | 'ring';

interface OrbitingObjectProps {
  type: ObjectType;
  orbitRadius?: number;
  orbitDuration?: number;
  size?: number;
  color?: string;
  className?: string;
  startAngle?: number;
  clockwise?: boolean;
}

export default function OrbitingObject({
  type,
  orbitRadius = 200,
  orbitDuration = 20,
  size = 20,
  color = 'rgba(16, 185, 129, 0.6)',
  className = '',
  startAngle = 0,
  clockwise = true,
}: OrbitingObjectProps) {
  const direction = clockwise ? 1 : -1;

  return (
    <motion.div
      className={`absolute ${className}`}
      style={{
        width: orbitRadius * 2,
        height: orbitRadius * 2,
      }}
      animate={{ rotate: direction * 360 }}
      transition={{
        duration: orbitDuration,
        repeat: Infinity,
        ease: 'linear',
      }}
      initial={{ rotate: startAngle }}
    >
      {/* Orbit path (optional visual) */}
      <div 
        className="absolute inset-0 rounded-full border border-emerald-500/10"
        style={{ 
          width: orbitRadius * 2,
          height: orbitRadius * 2,
        }}
      />
      
      {/* Orbiting object */}
      <motion.div
        className="absolute"
        style={{
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
        }}
        animate={{ rotate: -direction * 360 }}
        transition={{
          duration: orbitDuration,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {renderObject(type, size, color)}
      </motion.div>
    </motion.div>
  );
}

function renderObject(type: ObjectType, size: number, color: string) {
  switch (type) {
    case 'moon':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          <defs>
            <radialGradient id="moonGradient" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#c0c0c0" />
              <stop offset="50%" stopColor="#808080" />
              <stop offset="100%" stopColor="#404040" />
            </radialGradient>
          </defs>
          <circle cx="20" cy="20" r="18" fill="url(#moonGradient)" />
          {/* Craters */}
          <circle cx="14" cy="14" r="4" fill="#505050" opacity="0.3" />
          <circle cx="24" cy="22" r="3" fill="#505050" opacity="0.25" />
          <circle cx="16" cy="26" r="2" fill="#505050" opacity="0.2" />
        </svg>
      );
    
    case 'satellite':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40">
          {/* Solar panels - emerald */}
          <rect x="2" y="16" width="12" height="8" fill="#10B981" opacity="0.8" rx="1" />
          <rect x="26" y="16" width="12" height="8" fill="#10B981" opacity="0.8" rx="1" />
          {/* Body */}
          <rect x="14" y="12" width="12" height="16" fill="#999" rx="2" />
          {/* Antenna */}
          <line x1="20" y1="12" x2="20" y2="4" stroke="#666" strokeWidth="1" />
          <circle cx="20" cy="4" r="2" fill="#10B981" />
          {/* Panel lines */}
          <line x1="5" y1="20" x2="11" y2="20" stroke="#059669" strokeWidth="0.5" />
          <line x1="29" y1="20" x2="35" y2="20" stroke="#059669" strokeWidth="0.5" />
        </svg>
      );
    
    case 'asteroid':
      return (
        <motion.svg 
          width={size} 
          height={size} 
          viewBox="0 0 40 40"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          <polygon 
            points="20,2 32,10 38,22 30,36 14,38 4,28 6,14 14,6" 
            fill="#3a3a3a"
          />
          <polygon 
            points="20,5 30,12 35,22 28,33 16,35 7,26 9,15 16,8" 
            fill="#4a4a4a"
          />
          {/* Craters */}
          <circle cx="18" cy="18" r="4" fill="#2a2a2a" />
          <circle cx="26" cy="24" r="3" fill="#2a2a2a" />
        </motion.svg>
      );
    
    case 'ring':
      return (
        <div
          className="rounded-full"
          style={{
            width: size,
            height: size,
            background: `radial-gradient(circle, ${color}, transparent)`,
            boxShadow: `0 0 ${size/2}px rgba(16, 185, 129, 0.4)`,
          }}
        />
      );
    
    default:
      return null;
  }
}
