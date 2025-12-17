'use client';

import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useMemo, useEffect, useRef } from 'react';

interface SpaceBackgroundProps {
  scrollProgress?: number;
  size?: number;
  activeIsland?: number;
}

interface Planet {
  id: number;
  name: string;
  orbitRadius: number;
  size: number;
  color: string;
  glowColor: string;
  orbitDuration: number;
  initialAngle: number;
  hasRing?: boolean;
  ringColor?: string;
}

const PLANETS: Planet[] = [
  { id: 1, name: 'Mercury', orbitRadius: 80, size: 8, color: '#B5B5B5', glowColor: 'rgba(181,181,181,0.3)', orbitDuration: 15, initialAngle: 45 },
  { id: 2, name: 'Venus', orbitRadius: 120, size: 12, color: '#E6C87A', glowColor: 'rgba(230,200,122,0.3)', orbitDuration: 22, initialAngle: 120 },
  { id: 3, name: 'Earth', orbitRadius: 170, size: 14, color: '#4A90D9', glowColor: 'rgba(74,144,217,0.4)', orbitDuration: 30, initialAngle: 200 },
  { id: 4, name: 'Mars', orbitRadius: 220, size: 10, color: '#E07A5F', glowColor: 'rgba(224,122,95,0.3)', orbitDuration: 40, initialAngle: 300 },
  { id: 5, name: 'Jupiter', orbitRadius: 300, size: 28, color: '#D4A574', glowColor: 'rgba(212,165,116,0.3)', orbitDuration: 60, initialAngle: 60 },
  { id: 6, name: 'Saturn', orbitRadius: 380, size: 24, color: '#E8D4A8', glowColor: 'rgba(232,212,168,0.3)', orbitDuration: 80, initialAngle: 150, hasRing: true, ringColor: 'rgba(210,180,140,0.5)' },
  { id: 7, name: 'Uranus', orbitRadius: 450, size: 18, color: '#7EC8E3', glowColor: 'rgba(126,200,227,0.3)', orbitDuration: 100, initialAngle: 240 },
  { id: 8, name: 'Neptune', orbitRadius: 520, size: 17, color: '#5B7FD3', glowColor: 'rgba(91,127,211,0.4)', orbitDuration: 120, initialAngle: 330 },
];

export default function SpaceBackground({ scrollProgress = 0, size = 1000, activeIsland = 0 }: SpaceBackgroundProps) {
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 30 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 30 });

  const glowX = useTransform(smoothX, v => v * 0.3);
  const glowY = useTransform(smoothY, v => v * 0.3);
  
  // Motion values for each planet's rotation (for camera tracking)
  // Must be created at top level (hooks rule)
  const planetRotationValues = [
    useMotionValue(PLANETS[0].initialAngle),
    useMotionValue(PLANETS[1].initialAngle),
    useMotionValue(PLANETS[2].initialAngle),
    useMotionValue(PLANETS[3].initialAngle),
    useMotionValue(PLANETS[4].initialAngle),
    useMotionValue(PLANETS[5].initialAngle),
    useMotionValue(PLANETS[6].initialAngle),
    useMotionValue(PLANETS[7].initialAngle),
  ];
  
  // Fallback motion value for when no planet is focused
  const fallbackRotation = useMotionValue(0);
  
  // Store in ref for useEffect (to avoid dependency issues)
  const planetRotationValuesRef = useRef(planetRotationValues);
  planetRotationValuesRef.current = planetRotationValues;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x * 40);
      mouseY.set(y * 40);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Update planet rotation values based on time for camera tracking
  useEffect(() => {
    if (prefersReducedMotion) return;
    
    const startTime = Date.now();
    const updateRotations = () => {
      const elapsed = (Date.now() - startTime) / 1000; // seconds
      
      PLANETS.forEach((planet, index) => {
        // Calculate current rotation based on orbit duration
        const progress = (elapsed % planet.orbitDuration) / planet.orbitDuration;
        const currentRotation = planet.initialAngle + progress * 360;
        planetRotationValuesRef.current[index].set(currentRotation);
      });
      
      requestAnimationFrame(updateRotations);
    };
    
    const frameId = requestAnimationFrame(updateRotations);
    return () => cancelAnimationFrame(frameId);
  }, [prefersReducedMotion]);

  // Stars
  const stars = useMemo(() =>
    [...Array(150)].map((_, i) => ({
      id: i,
      x: Math.random() * 200,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.2,
      delay: Math.random() * 5,
    })),
    []);

  // Planet focus per island - camera follows planet while it orbits
  // Island 0: Sun, Island 1: Mercury, Island 2: Venus, etc.
  const focusPlanetIndex = activeIsland; // 0 = Sun, 1-8 = planets
  
  const scale = size / 1000;
  
  // Calculate zoom for focused planet
  const getFocusZoom = () => {
    if (focusPlanetIndex === 0) return 2.5; // Sun centered
    const planet = PLANETS[focusPlanetIndex - 1];
    if (!planet) return 0.4;
    return Math.min(3, 400 / planet.orbitRadius);
  };
  
  const focusZoom = getFocusZoom();
  const focusedPlanet = focusPlanetIndex > 0 ? PLANETS[focusPlanetIndex - 1] : null;
  const focusedPlanetRotation = focusedPlanet ? planetRotationValues[focusPlanetIndex - 1] : fallbackRotation;
  
  // Transform rotation to camera position (follow planet)
  const cameraX = useTransform(
    focusedPlanetRotation,
    (rot) => {
      if (!focusedPlanet) return 0;
      const angle = (rot * Math.PI) / 180;
      return -Math.cos(angle) * focusedPlanet.orbitRadius * scale * focusZoom;
    }
  );
  
  const cameraY = useTransform(
    focusedPlanetRotation,
    (rot) => {
      if (!focusedPlanet) return 0;
      const angle = (rot * Math.PI) / 180;
      return -Math.sin(angle) * focusedPlanet.orbitRadius * scale * focusZoom;
    }
  );
  const farOffset = prefersReducedMotion ? 0 : -scrollProgress * 300;

  return (
    <div className="fixed inset-0 z-[-100] overflow-hidden" style={{ backgroundColor: '#050508' }}>
      {/* Deep space gradient */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 50%, rgba(16, 185, 129, 0.02) 0%, transparent 40%),
            radial-gradient(ellipse at 20% 20%, rgba(59, 130, 246, 0.015) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(139, 92, 246, 0.015) 0%, transparent 50%),
            linear-gradient(180deg, #050508 0%, #0a0a0f 100%)
          `
        }}
      />

      {/* Mouse-following glow */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          left: '50%',
          top: '50%',
          x: glowX,
          y: glowY,
          marginLeft: '-400px',
          marginTop: '-400px',
          background: 'radial-gradient(circle, rgba(16,185,129,0.03) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Stars with parallax */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateX(${farOffset}px)` }}
      >
        {stars.map(star => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
            animate={!prefersReducedMotion ? {
              opacity: [star.opacity, star.opacity * 0.3, star.opacity],
            } : {}}
            transition={{
              duration: 3 + Math.random() * 4,
              delay: star.delay,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Solar System Container */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          width: size,
          height: size,
          left: '50%',
          top: '50%',
          marginLeft: -size / 2,
          marginTop: -size / 2,
          x: cameraX,
          y: cameraY,
        }}
        animate={{ scale: focusZoom }}
        transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Sun */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 60 * scale,
            height: 60 * scale,
            left: '50%',
            top: '50%',
            marginLeft: -30 * scale,
            marginTop: -30 * scale,
            background: 'radial-gradient(circle at 30% 30%, #FFF7E0 0%, #FFD93D 30%, #FF9500 70%, #FF6B00 100%)',
            boxShadow: `
              0 0 ${60 * scale}px rgba(255,200,50,0.6),
              0 0 ${120 * scale}px rgba(255,150,50,0.4),
              0 0 ${200 * scale}px rgba(255,100,50,0.2)
            `,
          }}
          animate={!prefersReducedMotion ? {
            boxShadow: [
              `0 0 ${60 * scale}px rgba(255,200,50,0.6), 0 0 ${120 * scale}px rgba(255,150,50,0.4), 0 0 ${200 * scale}px rgba(255,100,50,0.2)`,
              `0 0 ${80 * scale}px rgba(255,200,50,0.7), 0 0 ${150 * scale}px rgba(255,150,50,0.5), 0 0 ${250 * scale}px rgba(255,100,50,0.3)`,
              `0 0 ${60 * scale}px rgba(255,200,50,0.6), 0 0 ${120 * scale}px rgba(255,150,50,0.4), 0 0 ${200 * scale}px rgba(255,100,50,0.2)`,
            ]
          } : {}}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Orbit paths */}
        {PLANETS.map(planet => (
          <div
            key={`orbit-${planet.id}`}
            className="absolute rounded-full border border-white/5"
            style={{
              width: planet.orbitRadius * 2 * scale,
              height: planet.orbitRadius * 2 * scale,
              left: '50%',
              top: '50%',
              marginLeft: -planet.orbitRadius * scale,
              marginTop: -planet.orbitRadius * scale,
            }}
          />
        ))}

        {/* Planets with orbit and rotation */}
        {PLANETS.map((planet, index) => {
          const isFocused = focusPlanetIndex === index + 1;
          const rotationValue = planetRotationValues[index];
          
          return (
            <motion.div
              key={planet.id}
              className="absolute"
              style={{
                width: planet.orbitRadius * 2 * scale,
                height: planet.orbitRadius * 2 * scale,
                left: '50%',
                top: '50%',
                marginLeft: -planet.orbitRadius * scale,
                marginTop: -planet.orbitRadius * scale,
                rotate: rotationValue,
              }}
              animate={!prefersReducedMotion ? { rotate: 360 } : {}}
              transition={{
                duration: planet.orbitDuration,
                repeat: Infinity,
                ease: 'linear',
              }}
              initial={{ rotate: planet.initialAngle }}
              onUpdate={(latest) => {
                // Sync rotation value for camera tracking
                if (typeof latest.rotate === 'number') {
                  rotationValue.set(latest.rotate);
                }
              }}
            >
              {/* Planet body with rotation */}
              <motion.div
                className="absolute rounded-full"
                style={{
                  width: planet.size * scale,
                  height: planet.size * scale,
                  top: 0,
                  left: '50%',
                  marginLeft: (-planet.size * scale) / 2,
                  marginTop: (-planet.size * scale) / 2,
                  background: `radial-gradient(circle at 30% 30%, ${planet.color} 0%, ${planet.color}88 100%)`,
                  boxShadow: isFocused 
                    ? `0 0 ${planet.size * scale * 2}px ${planet.glowColor}, 0 0 ${planet.size * scale * 4}px ${planet.glowColor}`
                    : `0 0 ${planet.size * scale}px ${planet.glowColor}`,
                }}
                animate={!prefersReducedMotion ? { 
                  rotate: -360,
                  scale: isFocused ? [1, 1.1, 1] : 1,
                } : isFocused ? { scale: [1, 1.1, 1] } : {}}
                transition={!prefersReducedMotion ? {
                  rotate: {
                    duration: planet.orbitDuration,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                  scale: isFocused ? {
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  } : {},
                } : isFocused ? {
                  scale: {
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                } : {}}
              >
                {/* Saturn's ring */}
                {planet.hasRing && (
                  <div
                    className="absolute rounded-full border-2"
                    style={{
                      width: planet.size * 2 * scale,
                      height: planet.size * 0.6 * scale,
                      left: '50%',
                      top: '50%',
                      marginLeft: -planet.size * scale,
                      marginTop: -planet.size * 0.3 * scale,
                      borderColor: planet.ringColor,
                      transform: 'rotateX(70deg)',
                    }}
                  />
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />
    </div>
  );
}
