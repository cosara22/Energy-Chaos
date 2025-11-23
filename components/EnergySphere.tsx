import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { chaoticNoise } from '../utils/noise';

export const EnergySphere: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Create geometry once. High detail for smoother spikes.
  // Radius 1, Detail 20
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1, 16), []);
  
  // Store original positions to reference the base sphere shape
  const originalPositions = useMemo(() => {
    return Float32Array.from(geometry.attributes.position.array);
  }, [geometry]);

  // Create a buffer attribute for vertex colors
  const colors = useMemo(() => {
    return new Float32Array(geometry.attributes.position.count * 3);
  }, [geometry]);

  useEffect(() => {
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  }, [geometry, colors]);

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.getElapsedTime();
    const positions = meshRef.current.geometry.attributes.position;
    const colorAttr = meshRef.current.geometry.attributes.color;
    
    // Safety check
    if (!positions || !originalPositions) return;

    const count = positions.count;
    const intensity = 0.4; // How far spikes go out
    const speed = 2.5; // How fast the chaos moves

    for (let i = 0; i < count; i++) {
      // Get original vertex vector
      const ox = originalPositions[i * 3];
      const oy = originalPositions[i * 3 + 1];
      const oz = originalPositions[i * 3 + 2];

      // Calculate vector direction (normalized)
      const vector = new THREE.Vector3(ox, oy, oz).normalize();

      // Generate noise value (-1 to 1)
      // We add offset to coordinates to make the noise spatially coherent
      const noiseVal = chaoticNoise(ox, oy, oz, time * speed);

      // We only want outward spikes mostly, so we map noise roughly 0 to 1
      // or keep it signed for implosion/explosion effect
      const displacement = 1 + (noiseVal * intensity);

      // Apply new position
      positions.setXYZ(
        i,
        vector.x * displacement,
        vector.y * displacement,
        vector.z * displacement
      );

      // Color Calculation based on displacement
      // Base: Red/Orange (low displacement)
      // Spike: Green/White (high displacement)
      
      let r, g, b;
      
      if (noiseVal > 0.5) {
        // High energy (Green/White)
        r = 0.8; 
        g = 1.0; 
        b = 0.8; 
      } else if (noiseVal > 0) {
        // Medium energy (Orange)
        r = 1.0;
        g = 0.6;
        b = 0.0;
      } else {
        // Low energy/Core (Red/Dark Red)
        r = 0.8 + noiseVal * 0.2; // dim it slightly
        g = 0.1;
        b = 0.1;
      }

      colorAttr.setXYZ(i, r, g, b);
    }

    positions.needsUpdate = true;
    colorAttr.needsUpdate = true;

    // Slow rotation of the entire system
    meshRef.current.rotation.y += 0.002;
    meshRef.current.rotation.z += 0.001;
  });

  return (
    <group>
      {/* The main wireframe chaos sphere */}
      <mesh ref={meshRef} geometry={geometry}>
        <meshBasicMaterial 
          wireframe={true} 
          vertexColors={true} 
          toneMapped={false} 
          transparent={true} 
          opacity={0.8}
        />
      </mesh>

      {/* Inner glowing core to make it look solid/dangerous */}
      <mesh>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshBasicMaterial color="#330000" wireframe={false} transparent opacity={0.9} />
      </mesh>
      
      {/* Outer faint glow shell */}
      <mesh scale={[1.2, 1.2, 1.2]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color="#ff0000" wireframe={true} transparent opacity={0.05} />
      </mesh>
    </group>
  );
};