"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Waterline } from "./features/Waterline";
import { TankFilter } from "./features/TankFilter";
import { Shipwreck } from "./features/Shipwreck";
import { BlueFish } from "./features/BlueFish";
import { OrangeFish } from "./features/OrangeFish";
import { Plant } from "./features/Plant";
import { Pebbles } from "./features/Pebbles";

function TankContent() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
      <pointLight position={[-3, 3, 2]} intensity={0.4} />
      <Waterline />
      <TankFilter />
      <Shipwreck />
      <BlueFish />
      <OrangeFish />
      <Plant />
      <Pebbles />
      {/* Tank glass walls - transparent */}
      <mesh position={[0, 0, -2.1]} receiveShadow>
        <planeGeometry args={[6, 2.6]} />
        <meshPhysicalMaterial
          color="#5DA9FF"
          transparent
          opacity={0.15}
          roughness={0}
          transmission={1}
          thickness={0.5}
        />
      </mesh>
      <mesh position={[0, 0, 2.1]} receiveShadow>
        <planeGeometry args={[6, 2.6]} />
        <meshPhysicalMaterial
          color="#5DA9FF"
          transparent
          opacity={0.15}
          roughness={0}
          transmission={1}
          thickness={0.5}
        />
      </mesh>
      <mesh position={[-3.1, 0, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[4.2, 2.6]} />
        <meshPhysicalMaterial
          color="#5DA9FF"
          transparent
          opacity={0.15}
          roughness={0}
          transmission={1}
          thickness={0.5}
        />
      </mesh>
      <mesh position={[3.1, 0, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[4.2, 2.6]} />
        <meshPhysicalMaterial
          color="#5DA9FF"
          transparent
          opacity={0.15}
          roughness={0}
          transmission={1}
          thickness={0.5}
        />
      </mesh>
      <mesh position={[0, -1.3, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6.2, 4.2]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.9} />
      </mesh>
      <OrbitControls
        enablePan
        enableZoom
        minDistance={3}
        maxDistance={12}
        maxPolarAngle={Math.PI / 2 - 0.1}
      />
    </>
  );
}

export function AquariumScene() {
  return (
    <div className="fixed inset-0 w-full h-full min-h-screen bg-[#F7F9FB]">
      <Canvas
        style={{ width: "100%", height: "100%", display: "block" }}
        shadows
        camera={{ position: [4, 0, 4], fov: 50 }}
        gl={{ antialias: true, alpha: false }}
      >
        <TankContent />
      </Canvas>
      <div className="absolute bottom-4 left-4 text-sm text-[#6B7280] font-sans pointer-events-none">
        Drag to rotate • Scroll to zoom • Click fish/filter/plant
      </div>
    </div>
  );
}
