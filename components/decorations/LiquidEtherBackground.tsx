'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';

const LiquidEtherShader = {
    vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
    fragmentShader: `
    uniform float iTime;
    uniform vec2 iResolution;
    uniform vec2 iMouse;
    varying vec2 vUv;

    // Noise functions
    vec3 hash33(vec3 p) { 
        float n = sin(dot(p, vec3(7, 157, 113)));    
        return fract(vec3(2097152, 262144, 32768)*n); 
    }

    float voronoi(vec3 p) {
        vec3 b, r, g = floor(p);
        p = fract(p);
        float d = 1.0; 
        for(int j = -1; j <= 1; j++) {
            for(int i = -1; i <= 1; i++) {
                b = vec3(i, j, -1);
                r = b - p + hash33(g + b);
                d = min(d, dot(r,r));
                b.z = 0.0;
                r = b - p + hash33(g + b);
                d = min(d, dot(r,r));
                b.z = 1.0;
                r = b - p + hash33(g + b);
                d = min(d, dot(r,r));
            }
        }
        return d;
    }

    float noiseLayers(in vec3 p) {
        vec3 t = vec3(0., 0., p.z + iTime * 0.1); // Slow movement
        const int iter = 3; 
        float tot = 0., sum = 0., amp = 1.; 
        for (int i = 0; i < iter; i++) {
            tot += voronoi(p + t) * amp; 
            p *= 2.0; 
            t *= 1.5; 
            sum += amp; 
            amp *= 0.5; 
        }
        return tot / sum; 
    }

    void main() {
        vec2 uv = vUv;
        
        // Mouse interaction
        // Scale UV for aspect ratio awareness if needed, but for background stretch it's okay.
        
        // Calculate interaction vector
        // Flip Y for mouse to match WebGL coords if needed, but usually 0,0 is bottom left in GL.
        // We'll assume iMouse coming in as 0..1 UV coords.
        float dist = distance(uv, iMouse);
        float influence = smoothstep(0.4, 0.0, dist);
        
        // Fluid distortion
        // Speed up basic time
        float t = iTime * 0.3;
        
        // Add mouse influence to time/flow
        t += influence * 2.0; 

        // Add mouse influence to coordinate distortion - a subtle "push"
        vec2 distortedUV = uv + (uv - iMouse) * influence * 0.05;

        float r = noiseLayers(vec3(distortedUV * 2.0, t));
        float g = noiseLayers(vec3(distortedUV * 2.0 + 0.1, t + 1.0));
        float b = noiseLayers(vec3(distortedUV * 2.0 + 0.2, t + 2.0));

        // Color palette - Green tones
        // Soft gradient mix: Dark Green, Medium Green, Light Green
        vec3 col1 = vec3(0.094, 0.137, 0.059); // Dark Green (#18230f)
        vec3 col2 = vec3(0.122, 0.490, 0.325); // Medium Green (#1f7d53)
        vec3 col3 = vec3(0.145, 0.373, 0.220); // Light Green (#255f38)
        
        vec3 finalCol = mix(col1, col2, r);
        finalCol = mix(finalCol, col3, g);
        
        // Add subtle brightness variation
        finalCol += vec3(b * 0.05);
        
        // Highlight mouse area slightly
        finalCol += vec3(0.05, 0.15, 0.1) * influence * 0.5;

        gl_FragColor = vec4(finalCol, 1.0);
    }
  `
};

function EtherMesh() {
    const mesh = useRef<THREE.Mesh>(null);
    // Mouse tracking ref (target)
    const mouseTarget = useRef(new THREE.Vector2(0.5, 0.5));
    // Current interpolated mouse
    const mouseCurrent = useRef(new THREE.Vector2(0.5, 0.5));

    const uniforms = useMemo(
        () => ({
            iTime: { value: 0 },
            iResolution: { value: new THREE.Vector2(1, 1) },
            iMouse: { value: new THREE.Vector2(0.5, 0.5) }
        }),
        []
    );

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseTarget.current.x = e.clientX / window.innerWidth;
            mouseTarget.current.y = 1.0 - (e.clientY / window.innerHeight); // Flip Y for GL
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useFrame((state) => {
        if (mesh.current) {
            const material = mesh.current.material as THREE.ShaderMaterial;
            material.uniforms.iTime.value = state.clock.getElapsedTime();

            // Smooth lerp for mouse
            mouseCurrent.current.lerp(mouseTarget.current, 0.1);
            material.uniforms.iMouse.value.copy(mouseCurrent.current);
        }
    });

    return (
        <mesh ref={mesh} scale={[2, 2, 1]}>
            <planeGeometry args={[1, 1]} />
            <shaderMaterial
                vertexShader={LiquidEtherShader.vertexShader}
                fragmentShader={LiquidEtherShader.fragmentShader}
                uniforms={uniforms}
            />
        </mesh>
    );
}

export default function LiquidEtherBackground() {
    return (
        <div className="fixed inset-0 -z-50 pointer-events-none" style={{ backgroundColor: 'var(--background)' }}>
            <Canvas
                camera={{ position: [0, 0, 1] }}
                dpr={[1, 2]}
                gl={{ antialias: false }}
            >
                <EtherMesh />
            </Canvas>
        </div>
    );
}
