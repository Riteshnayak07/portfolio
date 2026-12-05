"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Sparkles } from "@react-three/drei";
import Lighting from "./Lighting";
import Chair from "./Chair";
import Desk from "./Desk";
import Laptop from "./Laptop";
import Man from "./Man";
import CameraController from "./CameraController";

export default function Scene({ onAvatarHover, onAvatarClick, onLaptopClick }) {
  return (
    <div className="w-full h-full min-h-[350px] relative">
      <Canvas
        shadows
        camera={{ position: [0, 0.42, 2.9], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          {/* Smooth Mouse Parallax Camera Controller */}
          <CameraController />

          {/* Studio & Royal Rim Lighting */}
          <Lighting />

          {/* 1. ROYAL EXECUTIVE CHAIR */}
          <Chair
            position={[0, -0.48, -0.15]}
            rotation={[0, 0.15, 0]}
            scale={[1, 1, 1]}
          />

          {/* 2. SITTING AVATAR / PERSON */}
          <Man
            position={[0, -0.5, -0.12]}
            rotation={[0, 0.15, 0]}
            scale={[1, 1, 1]}
            onHoverChange={onAvatarHover}
            onClick={onAvatarClick}
          />

          {/* 3. EXECUTIVE VICTORIAN DESK */}
          <Desk
            position={[0, -0.5, 0.45]}
            rotation={[0, 0.15, 0]}
            scale={[1, 1, 1]}
          />

          {/* 4. EXECUTIVE LAPTOP */}
          <Laptop
            position={[0, -0.086, 0.46]}
            rotation={[0, 0.28, 0]}
            scale={[1, 1, 1]}
            onClick={onLaptopClick}
          />

          {/* EXECUTIVE FLOOR DAIS */}
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.895, 0.15]}
            receiveShadow
          >
            <circleGeometry args={[1.55, 48]} />
            <meshStandardMaterial
              color="#101014"
              roughness={0.4}
              metalness={0.2}
            />
          </mesh>

          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.894, 0.15]}
          >
            <ringGeometry args={[1.54, 1.555, 48]} />
            <meshStandardMaterial
              color="#D4AF37"
              roughness={0.25}
              metalness={0.8}
            />
          </mesh>

          {/* Soft contact shadows under furniture */}
          <ContactShadows
            position={[0, -0.89, 0.15]}
            opacity={0.65}
            scale={4.2}
            blur={2.0}
            far={1.8}
            color="#000000"
          />

          {/* Atmospheric gold particles */}
          <Sparkles
            count={24}
            scale={[3.5, 2.5, 3]}
            size={1.4}
            speed={0.15}
            opacity={0.22}
            color="#D4AF37"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
