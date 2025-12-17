'use client';

import { motion } from 'framer-motion';

interface OrbitIndicatorProps {
  activeIsland: number;
  onIslandClick: (index: number) => void;
  totalIslands?: number;
}

const ISLANDS = [
  { name: 'Home', year: '2024' },
  { name: 'Skills', year: 'Stack' },
  { name: 'Projects', year: 'Apps' },
  { name: 'Journey', year: 'Story' },
  { name: 'Testimonials', year: 'Voice' },
  { name: 'Contact', year: 'Connect' },
  { name: 'Secret', year: '???' },
];

export default function OrbitIndicator({ activeIsland, onIslandClick, totalIslands = 7 }: OrbitIndicatorProps) {
  return (
    <motion.nav
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2, duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
      className="fixed right-8 top-1/2 -translate-y-1/2 z-50"
    >
      {/* Timeline container */}
      <div className="relative flex flex-col">
        {/* Vertical timeline line */}
        <div 
          className="absolute right-[5px] top-2 bottom-2 w-px bg-white/10"
        />
        
        {/* Progress line */}
        <motion.div 
          className="absolute right-[5px] top-2 w-px bg-emerald-500/50"
          initial={{ height: 0 }}
          animate={{ 
            height: `${(activeIsland / (totalIslands - 1)) * 100}%`,
          }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
        />

        {ISLANDS.slice(0, totalIslands).map((island, index) => {
          const isActive = activeIsland === index;
          const isPast = index < activeIsland;
          
          return (
            <motion.button
              key={island.name}
              onClick={() => onIslandClick(index)}
              className="group relative flex items-center gap-4 py-3 pr-0"
              whileHover={{ x: -5 }}
              aria-label={`Go to ${island.name}`}
            >
              {/* Label */}
              <motion.div 
                className="text-right min-w-[80px]"
                animate={{ opacity: isActive ? 1 : 0.4 }}
              >
                <span 
                  className={`block text-xs font-mono uppercase tracking-wider transition-colors ${
                    isActive ? 'text-emerald-500' : isPast ? 'text-white/50' : 'text-white/30'
                  }`}
                >
                  {island.year}
                </span>
                <span 
                  className={`block text-[10px] transition-colors ${
                    isActive ? 'text-white/80' : 'text-white/20'
                  } group-hover:text-white/60`}
                >
                  {island.name}
                </span>
              </motion.div>

              {/* Timeline node */}
              <div className="relative">
                {/* Pulse effect for active */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-emerald-500"
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{ scale: 2.5, opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
                
                {/* Node */}
                <motion.div
                  className={`w-[11px] h-[11px] rounded-full border-2 transition-all duration-300 ${
                    isActive 
                      ? 'bg-emerald-500 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.6)]' 
                      : isPast 
                        ? 'bg-emerald-500/30 border-emerald-500/50' 
                        : 'bg-transparent border-white/20 group-hover:border-white/40'
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
}
