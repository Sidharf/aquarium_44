"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Interactive dark blue fish with yellow fins; click causes eyes to widen and wriggle for 3s. */
export function BlueFish() {
  const groupRef = useRef<THREE.Group>(null);
  const [wriggleUntil, setWriggleUntil] = useState(0);
  const time = useRef(0);

  useFrame((state, delta) => {
    time.current += delta;
    if (!groupRef.current) return;
    if (time.current < wriggleUntil) {
      groupRef.current.rotation.z = Math.sin(time.current * 25) * 0.4;
      groupRef.current.scale.setScalar(1 + Math.sin(time.current * 20) * 0.08);
    } else {
      groupRef.current.rotation.z *= 0.95;
      groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.05);
    }
    groupRef.current.position.x = Math.sin(time.current * 0.3) * 0.5;
    groupRef.current.position.z = Math.cos(time.current * 0.25) * 0.4;
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        setWriggleUntil(time.current + 3);
      }}
    >
      {/* Body - dark blue */}
      <mesh castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh castShadow position={[0.15, 0, 0]}>
        <sphereGeometry args={[0.15, 12, 12]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.4} metalness={0.1} />
      </mesh>
      {/* Tail - yellow */}
      <mesh castShadow position={[0.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.12, 0.25, 8]} />
        <meshStandardMaterial color="#facc15" roughness={0.5} />
      </mesh>
      {/* Fins - yellow */}
      <mesh castShadow position={[0.05, 0.18, 0]} rotation={[0.8, 0, 0]}>
        <boxGeometry args={[0.02, 0.15, 0.2]} />
        <meshStandardMaterial color="#facc15" roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0.05, -0.18, 0]} rotation={[-0.8, 0, 0]}>
        <boxGeometry args={[0.02, 0.15, 0.2]} />
        <meshStandardMaterial color="#facc15" roughness={0.5} />
      </mesh>
      {/* Eyes */}
      <mesh castShadow position={[-0.12, 0.08, 0.16]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh castShadow position={[-0.12, 0.08, 0.16]}>
        <sphereGeometry args={[0.02, 6, 6]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh castShadow position={[-0.12, -0.08, 0.16]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh castShadow position={[-0.12, -0.08, 0.16]}>
        <sphereGeometry args={[0.02, 6, 6]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
    </group>
  );
}
