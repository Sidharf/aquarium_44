"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** 3D lush plant from pebbles; sways with water, click-drag for elastic swing. */
export function Plant() {
  const groupRef = useRef<THREE.Group>(null);
  const time = useRef(0);
  const [dragRelease, setDragRelease] = useState<number | null>(null);
  const swingRef = useRef(0);

  useFrame((_, delta) => {
    time.current += delta;
    if (!groupRef.current) return;
    const naturalSway = Math.sin(time.current * 1.2) * 0.08;
    if (dragRelease !== null && time.current < dragRelease + 2) {
      const t = (time.current - dragRelease) / 2;
      swingRef.current = Math.cos(t * Math.PI) * 0.6;
    } else {
      swingRef.current *= 0.98;
    }
    groupRef.current.rotation.z = naturalSway + swingRef.current;
  });

  return (
    <group
      ref={groupRef}
      position={[2.2, -1.05, 1.5]}
      onClick={(e) => {
        e.stopPropagation();
        setDragRelease(time.current);
      }}
    >
      {/* Stem */}
      <mesh castShadow position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.03, 0.05, 0.8, 8]} />
        <meshStandardMaterial color="#2d5a27" roughness={0.8} />
      </mesh>
      {/* Leaves */}
      {[0.2, 0.4, 0.55, 0.7].map((y, i) => (
        <mesh
          key={i}
          castShadow
          position={[0.1 * (i % 2 ? 1 : -1), y, 0]}
          rotation={[0, 0, (i % 2 ? 1 : -1) * 0.4]}
        >
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshStandardMaterial color="#22c55e" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}
