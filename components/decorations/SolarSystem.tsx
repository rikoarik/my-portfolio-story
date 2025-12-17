'use client';

import { useMemo } from 'react';

interface SolarSystemProps {
  scrollProgress: number;
  activeIsland: number;
}

// Planet data - spread out horizontally across the entire scroll width
const PLANETS = [
  {
    name: 'Sun',
    size: 300,
    color: 'radial-gradient(circle, #FDB813 0%, #F5A623 40%, #E8890C 70%, #D4740C 100%)',
    glowColor: 'rgba(253, 184, 19, 0.4)',
    x: 400,
  },
  {
    name: 'Mercury',
    size: 45,
    color: 'radial-gradient(circle at 30% 30%, #B5B5B5 0%, #8C8C8C 50%, #5C5C5C 100%)',
    glowColor: 'rgba(140, 140, 140, 0.3)',
    x: 1200,
  },
  {
    name: 'Venus',
    size: 70,
    color: 'radial-gradient(circle at 30% 30%, #FFF8E7 0%, #E8D5B5 50%, #C4A574 100%)',
    glowColor: 'rgba(232, 213, 181, 0.3)',
    x: 2000,
  },
  {
    name: 'Earth',
    size: 80,
    color: 'radial-gradient(circle at 30% 30%, #87CEEB 0%, #4A90A4 30%, #2E8B57 60%, #1E5631 100%)',
    glowColor: 'rgba(74, 144, 164, 0.4)',
    x: 2900,
  },
  {
    name: 'Mars',
    size: 55,
    color: 'radial-gradient(circle at 30% 30%, #E27B58 0%, #C1440E 50%, #8B2500 100%)',
    glowColor: 'rgba(193, 68, 14, 0.35)',
    x: 3700,
  },
  {
    name: 'Jupiter',
    size: 180,
    color: 'radial-gradient(circle at 30% 30%, #E8D5B5 0%, #C9A86C 30%, #A67B5B 60%, #8B6914 100%)',
    glowColor: 'rgba(201, 168, 108, 0.35)',
    x: 4700,
  },
  {
    name: 'Saturn',
    size: 150,
    color: 'radial-gradient(circle at 30% 30%, #F4E4BA 0%, #E8D08C 40%, #C9A86C 70%, #A67B5B 100%)',
    glowColor: 'rgba(244, 228, 186, 0.3)',
    x: 5800,
    hasRing: true,
  },
];

// Total width of the solar system
const TOTAL_WIDTH = 6500;

export default function SolarSystem({ scrollProgress }: SolarSystemProps) {
  // Calculate horizontal position based on scroll progress
  const translateX = useMemo(() => {
    return -scrollProgress * (TOTAL_WIDTH - (typeof window !== 'undefined' ? window.innerWidth : 1920));
  }, [scrollProgress]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Space background */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, #0a0a1a 0%, #050510 50%, #000000 100%)',
        }}
      />
      
      {/* Stars - fixed layer */}
      <div className="absolute inset-0">
        {[...Array(150)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        ))}
      </div>

      {/* Solar system - horizontal scrolling layer */}
      <div
        className="absolute top-0 h-full"
        style={{
          width: TOTAL_WIDTH,
          transform: `translateX(${translateX}px)`,
        }}
      >
        {/* Horizontal orbit line */}
        <div 
          className="absolute top-1/2 left-0 h-px w-full"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 10%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.05) 90%, transparent 100%)',
          }}
        />

        {/* Planets */}
        {PLANETS.map((planet, index) => {
          // Slight vertical offset for visual interest
          const yOffset = index % 2 === 0 ? -30 : 30;
          
          return (
            <div
              key={planet.name}
              className="absolute transition-all duration-500"
              style={{
                left: planet.x - planet.size / 2,
                top: `calc(50% - ${planet.size / 2}px + ${yOffset}px)`,
                width: planet.size,
                height: planet.size,
              }}
            >
              {/* Glow effect */}
              <div
                className="absolute inset-0 rounded-full blur-2xl"
                style={{
                  background: planet.glowColor,
                  transform: 'scale(2)',
                }}
              />
              
              {/* Planet body */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: planet.color,
                  boxShadow: `
                    inset -${planet.size * 0.1}px -${planet.size * 0.1}px ${planet.size * 0.3}px rgba(0,0,0,0.5),
                    0 0 ${planet.size * 0.5}px ${planet.glowColor}
                  `,
                }}
              />

              {/* Saturn ring */}
              {planet.hasRing && (
                <div
                  className="absolute"
                  style={{
                    width: planet.size * 2,
                    height: planet.size * 0.5,
                    left: -planet.size * 0.5,
                    top: planet.size * 0.25,
                    borderRadius: '50%',
                    border: '4px solid rgba(244, 228, 186, 0.4)',
                    transform: 'rotateX(70deg)',
                    boxShadow: '0 0 20px rgba(244, 228, 186, 0.2)',
                  }}
                />
              )}

              {/* Planet label */}
              <div
                className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-white/40 text-sm font-medium tracking-widest uppercase"
                style={{
                  top: planet.size + 20,
                }}
              >
                {planet.name}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
