"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** 3D water surface at top-center: dynamic movement, shimmer, bubbles. */
export function Waterline() {
  const meshRef = useRef<THREE.Mesh>(null);
  const bubblesRef = useRef<THREE.Points>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    time.current += delta;
    if (meshRef.current) {
      const pos = meshRef.current.position;
      pos.y = 1.25 + Math.sin(time.current * 0.8) * 0.03;
    }
    if (bubblesRef.current) {
      const pos = bubblesRef.current.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i) + delta * 0.3;
        pos.setY(i, y > 1.5 ? -0.5 : y);
      }
      pos.needsUpdate = true;
    }
  });

  const bubbleCount = 40;
  const bubblePositions = new Float32Array(bubbleCount * 3);
  for (let i = 0; i < bubbleCount; i++) {
    bubblePositions[i * 3] = (Math.random() - 0.5) * 5;
    bubblePositions[i * 3 + 1] = (Math.random() - 0.5) * 2;
    bubblePositions[i * 3 + 2] = (Math.random() - 0.5) * 3;
  }

  return (
    <group position={[0, 1.25, 0]}>
      {/* Water surface plane with shimmer */}
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6.2, 4.2]} />
        <meshStandardMaterial
          color="#5DA9FF"
          transparent
          opacity={0.65}
          metalness={0.1}
          roughness={0.2}
        />
      </mesh>
      <points ref={bubblesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={bubbleCount}
            array={bubblePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          color="#ffffff"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
