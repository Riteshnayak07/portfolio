"use client";

import { useState } from "react";

/**
 * Sitting Person / Avatar Component
 *
 * Built with precision React Three Fiber 3D primitives:
 * - Naturally seated posture on the royal executive chair
 * - Modern tailored executive suit with royal gold pin accent
 * - Stylized sleek neutral avatar head (no fake face generated, complying with rules)
 * - Arms extending forward resting naturally on the desk beside the laptop
 * - Real-time hover detection and subtle gold rim highlight (ready for Phase 12 hologram)
 *
 * Transform explanations:
 * - position [x, y, z]:
 *   - x = 0: centered horizontally on the chair
 *   - y = -0.5: aligns seated hips with the chair cushion (y = -0.41)
 *   - z = -0.12: natural back-depth resting against the chair backrest
 * - rotation [x, y, z]:
 *   - Y-axis rotation (0.15) to match the chair and desk orientation
 * - scale [x, y, z]:
 *   - [1, 1, 1] proportional scale
 */
export default function Man({
  position = [0, -0.5, -0.12],
  rotation = [0, 0.15, 0],
  scale = [1, 1, 1],
  onHoverChange,
  onClick,
}) {
  const [hovered, setHovered] = useState(false);

  const handlePointerOver = (e) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
    if (onHoverChange) onHoverChange(true);
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = "auto";
    if (onHoverChange) onHoverChange(false);
  };

  // Executive dark suit material
  const suitMaterial = {
    color: hovered ? "#22222B" : "#181820",
    roughness: 0.45,
    metalness: 0.15,
  };

  // Stylized modern avatar skin tone
  const skinMaterial = {
    color: "#D9C3B0",
    roughness: 0.5,
    metalness: 0.05,
  };

  // Hair material
  const hairMaterial = {
    color: "#0F0F13",
    roughness: 0.7,
    metalness: 0.1,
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
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={onClick}
    >
      {/* 1. TORSO & SUIT JACKET */}
      <group position={[0, 0.38, 0]}>
        {/* Main upper chest / jacket */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.38, 0.46, 0.22]} />
          <meshStandardMaterial {...suitMaterial} />
        </mesh>

        {/* White collared shirt peek */}
        <mesh position={[0, 0.16, 0.105]}>
          <boxGeometry args={[0.1, 0.12, 0.02]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
        </mesh>

        {/* Gold royal tie clip / lapel pin */}
        <mesh position={[-0.08, 0.12, 0.115]}>
          <boxGeometry args={[0.015, 0.04, 0.01]} />
          <meshStandardMaterial {...goldAccent} />
        </mesh>
      </group>

      {/* 2. HEAD & NECK (Stylized silhouette, no fake face) */}
      <group position={[0, 0.68, 0.02]}>
        {/* Neck */}
        <mesh position={[0, -0.04, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.055, 0.08, 16]} />
          <meshStandardMaterial {...skinMaterial} />
        </mesh>

        {/* Head */}
        <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.11, 24, 24]} />
          <meshStandardMaterial {...skinMaterial} />
        </mesh>

        {/* Sleek stylized hair */}
        <mesh position={[0, 0.13, -0.02]} castShadow>
          <sphereGeometry args={[0.112, 24, 24]} />
          <meshStandardMaterial {...hairMaterial} />
        </mesh>
      </group>

      {/* 3. LEFT ARM (Reaches forward to desk) */}
      <group position={[-0.22, 0.36, 0]}>
        {/* Upper arm */}
        <mesh
          position={[-0.04, -0.14, 0.12]}
          rotation={[0.55, 0.1, -0.15]}
          castShadow
        >
          <capsuleGeometry args={[0.048, 0.26, 8, 16]} />
          <meshStandardMaterial {...suitMaterial} />
        </mesh>
        {/* Forearm extending forward onto desk */}
        <mesh
          position={[-0.02, -0.28, 0.36]}
          rotation={[1.4, 0.15, 0.2]}
          castShadow
        >
          <capsuleGeometry args={[0.042, 0.28, 8, 16]} />
          <meshStandardMaterial {...suitMaterial} />
        </mesh>
        {/* Left hand near keyboard */}
        <mesh position={[0.06, -0.32, 0.52]} castShadow>
          <boxGeometry args={[0.06, 0.025, 0.08]} />
          <meshStandardMaterial {...skinMaterial} />
        </mesh>
      </group>

      {/* 4. RIGHT ARM (Reaches forward to desk/trackpad) */}
      <group position={[0.22, 0.36, 0]}>
        {/* Upper arm */}
        <mesh
          position={[0.04, -0.14, 0.12]}
          rotation={[0.55, -0.1, 0.15]}
          castShadow
        >
          <capsuleGeometry args={[0.048, 0.26, 8, 16]} />
          <meshStandardMaterial {...suitMaterial} />
        </mesh>
        {/* Forearm extending forward onto desk */}
        <mesh
          position={[0.02, -0.28, 0.36]}
          rotation={[1.4, -0.15, -0.2]}
          castShadow
        >
          <capsuleGeometry args={[0.042, 0.28, 8, 16]} />
          <meshStandardMaterial {...suitMaterial} />
        </mesh>
        {/* Right hand near trackpad */}
        <mesh position={[-0.06, -0.32, 0.52]} castShadow>
          <boxGeometry args={[0.06, 0.025, 0.08]} />
          <meshStandardMaterial {...skinMaterial} />
        </mesh>
      </group>

      {/* 5. LEGS & SHOES (Seated under desk) */}
      {/* Left thigh */}
      <mesh
        position={[-0.12, 0.1, 0.22]}
        rotation={[1.45, 0, 0]}
        castShadow
        receiveShadow
      >
        <capsuleGeometry args={[0.065, 0.36, 8, 16]} />
        <meshStandardMaterial {...suitMaterial} />
      </mesh>
      {/* Right thigh */}
      <mesh
        position={[0.12, 0.1, 0.22]}
        rotation={[1.45, 0, 0]}
        castShadow
        receiveShadow
      >
        <capsuleGeometry args={[0.065, 0.36, 8, 16]} />
        <meshStandardMaterial {...suitMaterial} />
      </mesh>

      {/* Left lower leg */}
      <mesh position={[-0.12, -0.18, 0.42]} castShadow>
        <cylinderGeometry args={[0.05, 0.045, 0.44, 16]} />
        <meshStandardMaterial {...suitMaterial} />
      </mesh>
      {/* Right lower leg */}
      <mesh position={[0.12, -0.18, 0.42]} castShadow>
        <cylinderGeometry args={[0.05, 0.045, 0.44, 16]} />
        <meshStandardMaterial {...suitMaterial} />
      </mesh>

      {/* Left shoe */}
      <mesh position={[-0.12, -0.38, 0.47]} castShadow>
        <boxGeometry args={[0.08, 0.05, 0.18]} />
        <meshStandardMaterial color="#09090B" roughness={0.3} metalness={0.2} />
      </mesh>
      {/* Right shoe */}
      <mesh position={[0.12, -0.38, 0.47]} castShadow>
        <boxGeometry args={[0.08, 0.05, 0.18]} />
        <meshStandardMaterial color="#09090B" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Soft interactive rim light when user hovers over the avatar */}
      {hovered && (
        <pointLight
          position={[0, 0.8, -0.2]}
          intensity={1.8}
          distance={1.5}
          color="#D4AF37"
        />
      )}
    </group>
  );
}
