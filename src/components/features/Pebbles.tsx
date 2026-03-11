"use client";

import { useMemo } from "react";
import * as THREE from "three";

/** 3D tan rocks lining the bottom of the tank, hyper-realistic. */
export function Pebbles() {
  const pebbles = useMemo(() => {
    const list: { position: [number, number, number]; scale: number }[] = [];
    for (let i = 0; i < 24; i++) {
      list.push({
        position: [
          (Math.random() - 0.5) * 5,
          -1.2,
          (Math.random() - 0.5) * 3.2,
        ],
        scale: 0.08 + Math.random() * 0.1,
      });
    }
    return list;
  }, []);

  return (
    <group>
      {pebbles.map((p, i) => (
        <mesh key={i} position={p.position} scale={p.scale} castShadow>
          <sphereGeometry args={[1, 6, 6]} />
          <meshStandardMaterial
            color="#d4a574"
            roughness={0.95}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}
