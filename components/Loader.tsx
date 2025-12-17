'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface LoaderProps {
  onComplete: () => void;
}

// Seeded random for consistent SSR/client rendering
const seededRandom = (seed: number) => {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
};

// Stars for galaxy background - using seeded random for hydration consistency
const generateStars = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: seededRandom(i * 1.1) * 100,
    y: seededRandom(i * 2.2) * 100,
    size: seededRandom(i * 3.3) * 2 + 0.5,
    opacity: seededRandom(i * 4.4) * 0.8 + 0.2,
    delay: seededRandom(i * 5.5) * 2,
  }));
};

const STARS = generateStars(200);

// Galaxy spiral arms
const SPIRAL_ARMS = [0, 72, 144, 216, 288]; // 5 arms

export default function Loader({ onComplete }: LoaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState<'galaxy' | 'zoom' | 'solar'>('galaxy');

  useEffect(() => {
    // Phase 1: Show galaxy (0-1.5s)
    const galaxyTimer = setTimeout(() => {
      setPhase('zoom');
    }, 1500);

    // Phase 2: Zoom in (1.5-3s)
    const zoomTimer = setTimeout(() => {
      setPhase('solar');
    }, 2500);

    // Phase 3: Complete (3.5s)
    const completeTimer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 600);
    }, 3500);

    return () => {
      clearTimeout(galaxyTimer);
      clearTimeout(zoomTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-[#020208] flex items-center justify-center overflow-hidden"
        >
          {/* Stars background */}
          <div className="absolute inset-0">
            {STARS.map((star) => (
              <motion.div
                key={star.id}
                className="absolute rounded-full bg-white"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: star.size,
                  height: star.size,
                }}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: [star.opacity * 0.3, star.opacity, star.opacity * 0.3],
                }}
                transition={{
                  duration: 2 + star.delay,
                  repeat: Infinity,
                  delay: star.delay,
                }}
              />
            ))}
          </div>

          {/* Galaxy container with zoom animation */}
          <motion.div
            className="relative"
            animate={{
              scale: phase === 'galaxy' ? 1 : phase === 'zoom' ? 8 : 15,
              opacity: phase === 'solar' ? 0 : 1,
            }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Milky Way Galaxy */}
            <div className="relative w-[500px] h-[500px]">
              {/* Galaxy core glow */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  width: 60,
                  height: 60,
                  background: 'radial-gradient(circle, #fff8e0 0%, #ffd700 30%, #ff8c00 60%, transparent 100%)',
                  boxShadow: '0 0 80px 40px rgba(255, 200, 100, 0.4), 0 0 150px 80px rgba(255, 150, 50, 0.2)',
                }}
                animate={{
                  boxShadow: [
                    '0 0 80px 40px rgba(255, 200, 100, 0.4), 0 0 150px 80px rgba(255, 150, 50, 0.2)',
                    '0 0 100px 50px rgba(255, 200, 100, 0.5), 0 0 180px 100px rgba(255, 150, 50, 0.3)',
                    '0 0 80px 40px rgba(255, 200, 100, 0.4), 0 0 150px 80px rgba(255, 150, 50, 0.2)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Spiral arms */}
              {SPIRAL_ARMS.map((rotation, armIndex) => (
                <motion.div
                  key={armIndex}
                  className="absolute left-1/2 top-1/2 origin-center"
                  style={{
                    width: 400,
                    height: 400,
                    marginLeft: -200,
                    marginTop: -200,
                  }}
                  initial={{ rotate: rotation }}
                  animate={{ rotate: rotation + 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                >
                  {/* Spiral arm particles */}
                  {Array.from({ length: 30 }).map((_, i) => {
                    const distance = 40 + i * 5;
                    const angle = i * 15;
                    const size = Math.max(1, 4 - i * 0.1);
                    const x = Math.cos((angle * Math.PI) / 180) * distance;
                    const y = Math.sin((angle * Math.PI) / 180) * distance;
                    
                    return (
                      <motion.div
                        key={i}
                        className="absolute rounded-full"
                        style={{
                          left: '50%',
                          top: '50%',
                          width: size,
                          height: size,
                          marginLeft: x - size / 2,
                          marginTop: y - size / 2,
                          background: i < 10 
                            ? 'rgba(255, 220, 150, 0.8)' 
                            : i < 20 
                            ? 'rgba(200, 180, 255, 0.6)' 
                            : 'rgba(150, 200, 255, 0.4)',
                          boxShadow: i < 5 ? '0 0 4px rgba(255, 200, 100, 0.5)' : 'none',
                        }}
                        animate={{
                          opacity: [0.4, 0.8, 0.4],
                        }}
                        transition={{
                          duration: 2 + Math.random(),
                          repeat: Infinity,
                          delay: Math.random() * 2,
                        }}
                      />
                    );
                  })}
                </motion.div>
              ))}

              {/* Nebula clouds */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  width: 300,
                  height: 200,
                  background: 'radial-gradient(ellipse, rgba(138, 43, 226, 0.15) 0%, transparent 70%)',
                  filter: 'blur(20px)',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  width: 250,
                  height: 180,
                  background: 'radial-gradient(ellipse, rgba(65, 105, 225, 0.1) 0%, transparent 70%)',
                  filter: 'blur(15px)',
                }}
                animate={{ rotate: -360 }}
                transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </motion.div>

          {/* Solar System (appears during zoom) */}
          <motion.div
            className="absolute"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: phase === 'solar' ? 1 : 0,
              scale: phase === 'solar' ? 1 : 0.5,
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <SolarSystemPreview />
          </motion.div>

          {/* Loading text */}
          <motion.div
            className="absolute bottom-16 flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.p
              className="text-white/50 text-xs font-light tracking-[0.3em] uppercase"
            >
              {phase === 'galaxy' && 'Exploring the Milky Way'}
              {phase === 'zoom' && 'Approaching Solar System'}
              {phase === 'solar' && 'Welcome Home'}
            </motion.p>
            <motion.div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-white/30"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Mini solar system preview for transition
function SolarSystemPreview() {
  const PLANETS = [
    { name: 'Mercury', color: '#a0a0a0', size: 6, orbit: 35, duration: 2 },
    { name: 'Venus', color: '#e6c87a', size: 8, orbit: 55, duration: 3 },
    { name: 'Earth', color: '#4a90a4', size: 10, orbit: 80, duration: 4 },
    { name: 'Mars', color: '#c1440e', size: 8, orbit: 105, duration: 5 },
    { name: 'Jupiter', color: '#d4a574', size: 18, orbit: 140, duration: 7 },
    { name: 'Saturn', color: '#f4d59e', size: 16, orbit: 175, duration: 9, hasRing: true },
  ];

  return (
    <div className="relative w-[400px] h-[400px]">
      {/* Sun */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 28,
          height: 28,
          background: 'radial-gradient(circle, #fff8e0, #ffd700, #ff8c00)',
          boxShadow: '0 0 40px #ffd700, 0 0 80px #ff8c0080',
        }}
        animate={{
          boxShadow: [
            '0 0 40px #ffd700, 0 0 80px #ff8c0080',
            '0 0 50px #ffd700, 0 0 100px #ff8c0090',
            '0 0 40px #ffd700, 0 0 80px #ff8c0080',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Planets */}
      {PLANETS.map((planet, index) => (
        <motion.div
          key={planet.name}
          className="absolute left-1/2 top-1/2"
          style={{
            width: planet.orbit * 2,
            height: planet.orbit * 2,
            marginLeft: -planet.orbit,
            marginTop: -planet.orbit,
          }}
          initial={{ rotate: index * 60 }}
          animate={{ rotate: index * 60 + 360 }}
          transition={{
            duration: planet.duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {/* Orbit line */}
          <div className="absolute inset-0 rounded-full border border-white/5" />
          
          {/* Planet */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: planet.size,
              height: planet.size,
              background: `radial-gradient(circle at 30% 30%, ${planet.color}, ${planet.color}80)`,
              boxShadow: `0 0 ${planet.size}px ${planet.color}40`,
              top: 0,
              left: '50%',
              marginLeft: -planet.size / 2,
              marginTop: -planet.size / 2,
            }}
            animate={{ rotate: -360 }}
            transition={{
              duration: planet.duration,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {/* Saturn ring */}
            {planet.hasRing && (
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border border-yellow-200/40 rounded-full"
                style={{
                  width: planet.size * 1.8,
                  height: planet.size * 0.5,
                  transform: 'translate(-50%, -50%) rotateX(70deg)',
                }}
              />
            )}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
