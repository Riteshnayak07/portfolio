"use client";

import { useState } from "react";

/**
 * Executive Laptop Component
 *
 * Built with precision React Three Fiber 3D primitives:
 * - Slim titanium-finish base chassis with recessed keyboard and trackpad
 * - Illuminated keyboard backlight with subtle gold ambient glow
 * - Ergonomic angled display lid with ultra-slim bezels
 * - Emissive screen display casting soft ambient light onto the desk pad
 * - Interactive hover state (pointer feedback for Phase 14 modal interaction)
 *
 * Transform explanations:
 * - position [x, y, z]:
 *   - x = 0: centered horizontally on the desk pad
 *   - y = -0.086: sits flush on top of the desk's leather pad
 *   - z = 0.46: centered on the desk work surface
 * - rotation [x, y, z]:
 *   - Y-axis rotation (0.28) angles the screen subtly toward the camera
 * - scale [x, y, z]:
 *   - [1, 1, 1] proportional scale
 */
export default function Laptop({
  position = [0, -0.086, 0.46],
  rotation = [0, 0.28, 0],
  scale = [1, 1, 1],
  onClick,
}) {
  const [hovered, setHovered] = useState(false);

  const chassisMaterial = {
    color: hovered ? "#2A2A30" : "#1A1A1E",
    roughness: 0.25,
    metalness: 0.85,
  };

  const goldAccent = {
    color: "#D4AF37",
    roughness: 0.2,
    metalness: 0.95,
  };

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={onClick}
    >
      {/* 1. BASE CHASSIS */}
      <mesh position={[0, 0.006, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.012, 0.26]} />
        <meshStandardMaterial {...chassisMaterial} />
      </mesh>

      {/* Gold chassis perimeter trim */}
      <mesh position={[0, 0.006, 0]}>
        <boxGeometry args={[0.382, 0.003, 0.262]} />
        <meshStandardMaterial {...goldAccent} />
      </mesh>

      {/* Keyboard well */}
      <mesh position={[0, 0.0125, -0.035]}>
        <boxGeometry args={[0.32, 0.002, 0.12]} />
        <meshStandardMaterial
          color="#0F0F12"
          roughness={0.7}
          emissive="#D4AF37"
          emissiveIntensity={hovered ? 0.35 : 0.15}
        />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, 0.0125, 0.075]}>
        <boxGeometry args={[0.11, 0.002, 0.07]} />
        <meshStandardMaterial color="#222226" roughness={0.4} metalness={0.3} />
      </mesh>

      {/* 2. HINGE */}
      <mesh position={[0, 0.013, -0.128]}>
        <cylinderGeometry args={[0.006, 0.006, 0.34, 16]} />
        <meshStandardMaterial {...goldAccent} />
      </mesh>

      {/* 3. DISPLAY LID (Tilted open at ~115 degrees) */}
      <group position={[0, 0.013, -0.128]} rotation={[-1.95, 0, 0]}>
        {/* Screen back lid cover */}
        <mesh position={[0, 0.125, -0.004]} castShadow>
          <boxGeometry args={[0.38, 0.25, 0.008]} />
          <meshStandardMaterial {...chassisMaterial} />
        </mesh>

        {/* Gold royal emblem logo on lid back */}
        <mesh position={[0, 0.125, -0.009]}>
          <circleGeometry args={[0.018, 16]} />
          <meshStandardMaterial {...goldAccent} />
        </mesh>

        {/* Screen bezel */}
        <mesh position={[0, 0.125, 0.001]}>
          <boxGeometry args={[0.37, 0.24, 0.002]} />
          <meshStandardMaterial color="#09090B" roughness={0.5} />
        </mesh>

        {/* Illuminated display panel */}
        <mesh position={[0, 0.125, 0.0025]}>
          <planeGeometry args={[0.34, 0.21]} />
          <meshStandardMaterial
            color="#0A101D"
            emissive="#38BDF8"
            emissiveIntensity={hovered ? 0.55 : 0.3}
            roughness={0.15}
          />
        </mesh>

        {/* Subtle screen light casting onto the desk surface */}
        <pointLight
          position={[0, 0.12, 0.08]}
          intensity={hovered ? 0.6 : 0.35}
          distance={0.7}
          color="#60A5FA"
        />
      </group>
    </group>
  );
}
