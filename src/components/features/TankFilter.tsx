"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Interactive 3D metal water filter, top-left. Click switch toggles on/off. */
export function TankFilter() {
  const groupRef = useRef<THREE.Group>(null);
  const [on, setOn] = useState(false);
  const scumRef = useRef(0);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
    }
    if (!on) {
      scumRef.current = Math.min(1, scumRef.current + delta / 10);
    } else {
      scumRef.current = Math.max(0, scumRef.current - delta * 0.2);
    }
  });

  return (
    <group
      position={[-2.4, 0.9, -1.6]}
      onClick={(e) => {
        e.stopPropagation();
        setOn((o) => !o);
      }}
    >
      {/* Metal canister */}
      <mesh castShadow>
        <cylinderGeometry args={[0.25, 0.3, 0.8, 16]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Top switch cap (clickable area) */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.22, 0.15, 16]} />
        <meshStandardMaterial
          color={on ? "#4CD3A1" : "#6B7280"}
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>
      {/* Intake pipe */}
      <mesh position={[0, -0.2, 0.2]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.4, 8]} />
        <meshStandardMaterial color="#a0a0a0" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}
