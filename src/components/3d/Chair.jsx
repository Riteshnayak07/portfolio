"use client";

import { useMemo } from "react";

/**
 * Royal Executive Chair Component
 *
 * Built with precision React Three Fiber 3D primitives:
 * - High-back tufted executive backrest with gold crest
 * - Deep royal leather cushion with gold perimeter trim
 * - Ergonomic curved gold armrest brackets with padded leather rests
 * - Heavy gold central pedestal and 4-star executive base legs
 *
 * Transform explanations:
 * - position [x, y, z]:
 *   - x = 0: centered horizontally
 *   - y = -0.5: perfectly rests legs on the floor (y = -0.9)
 *   - z = -0.25: positioned slightly back so desk fits in front
 * - rotation [x, y, z]:
 *   - Y-axis rotation angles the chair toward camera
 * - scale [x, y, z]:
 *   - proportional multiplier ([1, 1, 1])
 */
export default function Chair({
  position = [0, -0.5, -0.25],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
}) {
  // Shared materials for luxury aesthetic
  const leatherMaterial = {
    color: "#18181B",
    roughness: 0.35,
    metalness: 0.1,
  };

  const goldMaterial = {
    color: "#D4AF37",
    roughness: 0.2,
    metalness: 0.9,
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* 1. SEAT CUSHION */}
      {/* Plush main cushion */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.14, 0.85]} />
        <meshStandardMaterial {...leatherMaterial} />
      </mesh>

      {/* Gold seat base rim / piping */}
      <mesh position={[0, -0.08, 0]} castShadow>
        <boxGeometry args={[0.92, 0.03, 0.87]} />
        <meshStandardMaterial {...goldMaterial} />
      </mesh>

      {/* 2. HIGH ROYAL BACKREST */}
      <group position={[0, 0.58, -0.38]} rotation={[-0.08, 0, 0]}>
        {/* Main backrest panel */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.84, 1.05, 0.1]} />
          <meshStandardMaterial {...leatherMaterial} />
        </mesh>

        {/* Gold royal crown accent on top edge */}
        <mesh position={[0, 0.54, 0]} castShadow>
          <boxGeometry args={[0.88, 0.05, 0.12]} />
          <meshStandardMaterial {...goldMaterial} />
        </mesh>

        {/* Vertical tufting seams for executive texture */}
        {[-0.25, 0, 0.25].map((xOffset, i) => (
          <mesh key={i} position={[xOffset, 0, 0.052]}>
            <boxGeometry args={[0.015, 0.95, 0.01]} />
            <meshStandardMaterial color="#27272A" roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* 3. LEFT ARMREST */}
      <group position={[-0.48, 0.22, 0]}>
        {/* Gold vertical supports */}
        <mesh position={[0, 0, 0.18]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.32, 16]} />
          <meshStandardMaterial {...goldMaterial} />
        </mesh>
        <mesh position={[0, 0, -0.18]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.32, 16]} />
          <meshStandardMaterial {...goldMaterial} />
        </mesh>
        {/* Padded leather arm pad */}
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 0.05, 0.58]} />
          <meshStandardMaterial {...leatherMaterial} />
        </mesh>
      </group>

      {/* 4. RIGHT ARMREST */}
      <group position={[0.48, 0.22, 0]}>
        {/* Gold vertical supports */}
        <mesh position={[0, 0, 0.18]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.32, 16]} />
          <meshStandardMaterial {...goldMaterial} />
        </mesh>
        <mesh position={[0, 0, -0.18]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.32, 16]} />
          <meshStandardMaterial {...goldMaterial} />
        </mesh>
        {/* Padded leather arm pad */}
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 0.05, 0.58]} />
          <meshStandardMaterial {...leatherMaterial} />
        </mesh>
      </group>

      {/* 5. EXECUTIVE PEDESTAL & 4-STAR LEGS */}
      {/* Central gold hydraulic column */}
      <mesh position={[0, -0.22, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 0.26, 16]} />
        <meshStandardMaterial {...goldMaterial} />
      </mesh>

      {/* 4-Star royal gold legs reaching down to floor */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, idx) => (
        <group key={idx} rotation={[0, angle, 0]} position={[0, -0.36, 0]}>
          <mesh
            position={[0.22, -0.02, 0]}
            rotation={[0, 0, -0.12]}
            castShadow
          >
            <boxGeometry args={[0.46, 0.03, 0.05]} />
            <meshStandardMaterial {...goldMaterial} />
          </mesh>
          {/* Caster foot at leg end */}
          <mesh position={[0.44, -0.04, 0]} castShadow>
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshStandardMaterial color="#09090B" roughness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
