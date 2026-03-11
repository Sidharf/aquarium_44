"use client";

import { useRef } from "react";
import * as THREE from "three";

/** 3D broken ship "seabench" at bottom-left, hyper-realistic style. */
export function Shipwreck() {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={[-2, -1, -1.5]} rotation={[0, 0.3, 0]} scale={0.5}>
      {/* Hull - broken boat shape */}
      <mesh castShadow position={[0, 0.3, 0]}>
        <boxGeometry args={[1.8, 0.4, 0.6]} />
        <meshStandardMaterial color="#5c4033" roughness={0.9} metalness={0.1} />
      </mesh>
      <mesh castShadow position={[0.2, 0.5, 0]}>
        <boxGeometry args={[1.2, 0.3, 0.4]} />
        <meshStandardMaterial color="#4a3728" roughness={0.85} metalness={0.1} />
      </mesh>
      {/* Mast stub */}
      <mesh castShadow position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.04, 0.06, 0.5, 8]} />
        <meshStandardMaterial color="#3d2e22" roughness={0.9} />
      </mesh>
      {/* Text area: "seabench" - simplified as dark stripe */}
      <mesh position={[0, 0.35, 0.32]} rotation={[0, 0, 0]}>
        <planeGeometry args={[1, 0.15]} />
        <meshBasicMaterial color="#1a1a1a" />
      </mesh>
    </group>
  );
}
