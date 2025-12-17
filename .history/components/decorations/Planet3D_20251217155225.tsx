'use client';

import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Ring, Float, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

type PlanetType = 'earth' | 'mars' | 'jupiter' | 'saturn' | 'venus' | 'mercury' | 'neptune' | 'uranus';

interface Planet3DProps {
  type: PlanetType;
  size?: number;
  className?: string;
}

// Realistic planet configurations based on actual solar system
const planetConfigs: Record<PlanetType, {
  baseColor: string;
  secondaryColor: string;
  tertiaryColor?: string;
  atmosphereColor: string;
  hasRings?: boolean;
  ringColors?: string[];
  rotationSpeed: number;
  scale: number;
  noiseScale: number;
  bands?: number;
  hasIceCaps?: boolean;
  hasClouds?: boolean;
  hasStorm?: boolean;
}> = {
  mercury: {
    baseColor: '#8c8c8c',
    secondaryColor: '#5a5a5a',
    tertiaryColor: '#3d3d3d',
    atmosphereColor: '#a0a0a0',
    rotationSpeed: 0.15,
    scale: 0.6,
    noiseScale: 4.0, // Cratered surface
  },
  venus: {
    baseColor: '#e6c35c',
    secondaryColor: '#d4a84b',
    tertiaryColor: '#c99a3a',
    atmosphereColor: '#f5e6b3',
    rotationSpeed: 0.08,
    scale: 0.9,
    noiseScale: 1.5,
    hasClouds: true,
  },
  earth: {
    baseColor: '#1e5c8a',
    secondaryColor: '#2d8f4e',
    tertiaryColor: '#f5f5f5',
    atmosphereColor: '#87ceeb',
    rotationSpeed: 0.12,
    scale: 1.0,
    noiseScale: 2.0,
    hasClouds: true,
    hasIceCaps: true,
  },
  mars: {
    baseColor: '#c1440e',
    secondaryColor: '#8b3a0e',
    tertiaryColor: '#e8d5c4',
    atmosphereColor: '#d4a574',
    rotationSpeed: 0.11,
    scale: 0.75,
    noiseScale: 3.0,
    hasIceCaps: true,
  },
  jupiter: {
    baseColor: '#d4a574',
    secondaryColor: '#8b6914',
    tertiaryColor: '#c9a227',
    atmosphereColor: '#e8c88a',
    rotationSpeed: 0.25,
    scale: 1.5,
    noiseScale: 0.8,
    bands: 8,
    hasStorm: true,
  },
  saturn: {
    baseColor: '#e4d4a0',
    secondaryColor: '#c9b896',
    tertiaryColor: '#b8a87a',
    atmosphereColor: '#f5e6c8',
    hasRings: true,
    ringColors: ['#c9b896', '#e4d4a0', '#a89878', '#d4c4a0'],
    rotationSpeed: 0.22,
    scale: 1.35,
    noiseScale: 0.6,
    bands: 6,
  },
  neptune: {
    baseColor: '#3d5a99',
    secondaryColor: '#1a3366',
    tertiaryColor: '#5577bb',
    atmosphereColor: '#4169e1',
    rotationSpeed: 0.18,
    scale: 1.1,
    noiseScale: 1.2,
    hasStorm: true,
  },
  uranus: {
    baseColor: '#7EC8E3',
    secondaryColor: '#4A90D9',
    tertiaryColor: '#5B7FD3',
    atmosphereColor: '#87CEEB',
    rotationSpeed: 0.16,
    scale: 1.0,
    noiseScale: 1.0,
    bands: 3,
  },
};

// Procedural planet with realistic textures
function RealisticPlanet({ config, type }: { config: typeof planetConfigs.earth; type: PlanetType }) {
  const groupRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  // Generate procedural sphere points for surface detail
  const surfaceGeometry = useMemo(() => {
    const geometry = new THREE.IcosahedronGeometry(1.8 * config.scale, 64);
    const positions = geometry.attributes.position;
    const colors = new Float32Array(positions.count * 3);
    
    const baseColor = new THREE.Color(config.baseColor);
    const secondaryColor = new THREE.Color(config.secondaryColor);
    const tertiaryColor = new THREE.Color(config.tertiaryColor || config.baseColor);

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);
      
      // Procedural noise-like variation
      const noise = Math.sin(x * config.noiseScale) * Math.cos(y * config.noiseScale) * Math.sin(z * config.noiseScale);
      const noise2 = Math.sin(x * config.noiseScale * 2.3) * Math.cos(z * config.noiseScale * 1.7);
      
      let color: THREE.Color;
      
      if (config.bands) {
        // Jupiter/Saturn style bands
        const bandValue = Math.sin(y * config.bands * Math.PI);
        if (bandValue > 0.3) {
          color = baseColor.clone();
        } else if (bandValue < -0.3) {
          color = secondaryColor.clone();
        } else {
          color = tertiaryColor.clone();
        }
        // Add variation
        color.lerp(new THREE.Color(config.atmosphereColor), Math.abs(noise) * 0.2);
      } else if (config.hasIceCaps && Math.abs(y) > 1.5 * config.scale) {
        // Ice caps for Earth/Mars
        color = tertiaryColor.clone();
      } else {
        // Regular surface mixing
        const mixFactor = (noise + 1) / 2;
        color = baseColor.clone().lerp(secondaryColor, mixFactor);
        if (noise2 > 0.5) {
          color.lerp(tertiaryColor, 0.3);
        }
      }

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geometry;
  }, [config]);

  // Storm spot for Jupiter/Neptune
  const stormPosition = useMemo(() => {
    if (!config.hasStorm) return null;
    return new THREE.Vector3(1.2 * config.scale, -0.3 * config.scale, 0.8 * config.scale);
  }, [config]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * config.rotationSpeed;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = state.clock.elapsedTime * config.rotationSpeed * 1.1;
    }
  });

  return (
    <Float speed={1.0} rotationIntensity={0.1} floatIntensity={0.2}>
      <group ref={groupRef}>
        {/* Main planet body */}
        <mesh ref={planetRef} geometry={surfaceGeometry}>
          <meshStandardMaterial
            vertexColors
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>

        {/* Cloud layer for Venus/Earth */}
        {config.hasClouds && (
          <Sphere ref={cloudsRef} args={[1.85 * config.scale, 48, 48]}>
            <meshStandardMaterial
              color={config.atmosphereColor}
              transparent
              opacity={0.25}
              roughness={1}
            />
          </Sphere>
        )}

        {/* Storm spot */}
        {stormPosition && (
          <mesh position={stormPosition}>
            <sphereGeometry args={[0.25 * config.scale, 16, 16]} />
            <meshBasicMaterial
              color={type === 'jupiter' ? '#c45c3e' : '#5577bb'}
              transparent
              opacity={0.8}
            />
          </mesh>
        )}

        {/* Atmosphere glow */}
        <Sphere args={[2.0 * config.scale, 32, 32]}>
          <meshBasicMaterial
            color={config.atmosphereColor}
            transparent
            opacity={0.08}
            side={THREE.BackSide}
          />
        </Sphere>

        {/* Outer glow */}
        <Sphere args={[2.2 * config.scale, 32, 32]}>
          <meshBasicMaterial
            color={config.atmosphereColor}
            transparent
            opacity={0.04}
            side={THREE.BackSide}
          />
        </Sphere>

        {/* Saturn's rings */}
        {config.hasRings && config.ringColors && (
          <group rotation={[Math.PI / 4, 0, Math.PI / 12]}>
            {config.ringColors.map((ringColor, i) => (
              <Ring
                key={i}
                args={[
                  (2.3 + i * 0.25) * config.scale,
                  (2.5 + i * 0.25) * config.scale,
                  64
                ]}
              >
                <meshBasicMaterial
                  color={ringColor}
                  transparent
                  opacity={0.6 - i * 0.1}
                  side={THREE.DoubleSide}
                />
              </Ring>
            ))}
          </group>
        )}
      </group>
    </Float>
  );
}

export default function Planet3D({ 
  type, 
  size = 500, 
  className = '',
}: Planet3DProps) {
  const config = planetConfigs[type];

  return (
    <motion.div
      className={`pointer-events-none ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, margin: '100px' }}
      transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
      style={{ width: size, height: size }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight 
            position={[5, 3, 5]} 
            intensity={1.2} 
            color="#ffffff"
          />
          <pointLight 
            position={[-3, -2, -3]} 
            intensity={0.3} 
            color={config.atmosphereColor} 
          />
          
          {/* Planet */}
          <RealisticPlanet config={config} type={type} />
          
          {/* Stars background */}
          <Stars 
            radius={50} 
            depth={50} 
            count={300} 
            factor={2} 
            saturation={0} 
            fade 
            speed={0.2}
          />
        </Suspense>
      </Canvas>
    </motion.div>
  );
}
