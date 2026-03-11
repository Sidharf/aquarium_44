"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** 3D clownfish (orange and white stripes) staying near bottom-right, close to plant. */
export function OrangeFish() {
  const groupRef = useRef<THREE.Group>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    time.current += delta;
    if (!groupRef.current) return;
    // Stay near bottom-right with gentle motion
    const baseX = 2.2 + Math.sin(time.current * 0.4) * 0.4;
    const baseZ = 1.2 + Math.cos(time.current * 0.35) * 0.3;
    const baseY = -0.9 + Math.sin(time.current * 0.5) * 0.15;
    groupRef.current.position.set(baseX, baseY, baseZ);
    groupRef.current.rotation.y = Math.atan2(
      Math.cos(time.current * 0.35),
      Math.sin(time.current * 0.4)
    );
  });

  return (
    <group ref={groupRef} position={[2.2, -0.9, 1.2]}>
      {/* Body - orange */}
      <mesh castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#f97316" roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0.12, 0, 0]}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color="#f97316" roughness={0.5} />
      </mesh>
      {/* White stripes */}
      <mesh castShadow position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 0.05, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.11, 0.11, 0.04, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>
      {/* Tail */}
      <mesh castShadow position={[0.28, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.08, 0.2, 8]} />
        <meshStandardMaterial color="#f97316" roughness={0.5} />
      </mesh>
      {/* Dorsal fin */}
      <mesh castShadow position={[0, 0.14, 0]} rotation={[0.6, 0, 0]}>
        <boxGeometry args={[0.02, 0.12, 0.18]} />
        <meshStandardMaterial color="#f97316" roughness={0.5} />
      </mesh>
    </group>
  );
}
