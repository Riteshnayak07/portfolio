"use client";

/**
 * Executive Victorian-Style Desk Component
 *
 * Built with precision React Three Fiber 3D primitives:
 * - Solid executive dark ebony/mahogany tabletop with beveled gold edge trim
 * - Integrated leather writing pad inlay on the work surface
 * - Dual classic side pedestals with gold drawer pull accents
 * - Recessed front modesty panel
 * - Heavy gold base trim and pedestal footings
 *
 * Transform explanations:
 * - position [x, y, z]:
 *   - x = 0: centered horizontally with the chair
 *   - y = -0.5: places the desk legs precisely on the floor plane (y = -0.9)
 *   - z = 0.45: positioned in front of the chair, leaving natural legroom
 * - rotation [x, y, z]:
 *   - subtle Y-axis rotation (0.15) to match the chair's cinematic angle
 * - scale [x, y, z]:
 *   - proportional multiplier ([1, 1, 1])
 */
export default function Desk({
  position = [0, -0.5, 0.45],
  rotation = [0, 0.15, 0],
  scale = [1, 1, 1],
}) {
  const woodMaterial = {
    color: "#161618",
    roughness: 0.35,
    metalness: 0.12,
  };

  const goldMaterial = {
    color: "#D4AF37",
    roughness: 0.2,
    metalness: 0.9,
  };

  const padMaterial = {
    color: "#0F0F11",
    roughness: 0.6,
    metalness: 0.05,
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* 1. DESK TABLETOP */}
      {/* Main heavy top surface */}
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 0.06, 0.72]} />
        <meshStandardMaterial {...woodMaterial} />
      </mesh>

      {/* Gold perimeter edge trim */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[1.42, 0.02, 0.74]} />
        <meshStandardMaterial {...goldMaterial} />
      </mesh>

      {/* Executive dark leather desk pad (where laptop will rest) */}
      <mesh position={[0, 0.412, 0.02]} receiveShadow>
        <boxGeometry args={[0.85, 0.005, 0.48]} />
        <meshStandardMaterial {...padMaterial} />
      </mesh>

      {/* Gold embossed edge around desk pad */}
      <mesh position={[0, 0.413, 0.02]}>
        <boxGeometry args={[0.86, 0.002, 0.49]} />
        <meshStandardMaterial {...goldMaterial} />
      </mesh>

      {/* 2. LEFT DRAWER PEDESTAL */}
      <group position={[-0.48, -0.02, 0]}>
        {/* Main pedestal block */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.34, 0.72, 0.64]} />
          <meshStandardMaterial {...woodMaterial} />
        </mesh>

        {/* Gold base footing trim at floor */}
        <mesh position={[0, -0.37, 0]} castShadow>
          <boxGeometry args={[0.36, 0.04, 0.66]} />
          <meshStandardMaterial {...goldMaterial} />
        </mesh>

        {/* 3 Drawer front seam lines & gold handles */}
        {[0.18, 0.0, -0.18].map((yOffset, i) => (
          <group key={i} position={[0, yOffset, -0.322]}>
            {/* Drawer line */}
            <mesh>
              <boxGeometry args={[0.3, 0.16, 0.005]} />
              <meshStandardMaterial color="#1C1C1F" roughness={0.4} />
            </mesh>
            {/* Gold drawer pull handle */}
            <mesh position={[0, 0, -0.015]} castShadow>
              <boxGeometry args={[0.08, 0.018, 0.012]} />
              <meshStandardMaterial {...goldMaterial} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 3. RIGHT DRAWER PEDESTAL */}
      <group position={[0.48, -0.02, 0]}>
        {/* Main pedestal block */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.34, 0.72, 0.64]} />
          <meshStandardMaterial {...woodMaterial} />
        </mesh>

        {/* Gold base footing trim at floor */}
        <mesh position={[0, -0.37, 0]} castShadow>
          <boxGeometry args={[0.36, 0.04, 0.66]} />
          <meshStandardMaterial {...goldMaterial} />
        </mesh>

        {/* 3 Drawer front seam lines & gold handles */}
        {[0.18, 0.0, -0.18].map((yOffset, i) => (
          <group key={i} position={[0, yOffset, -0.322]}>
            <mesh>
              <boxGeometry args={[0.3, 0.16, 0.005]} />
              <meshStandardMaterial color="#1C1C1F" roughness={0.4} />
            </mesh>
            <mesh position={[0, 0, -0.015]} castShadow>
              <boxGeometry args={[0.08, 0.018, 0.012]} />
              <meshStandardMaterial {...goldMaterial} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 4. FRONT MODESTY PANEL */}
      {/* Connects the two pedestals along the front of the desk */}
      <mesh position={[0, 0.08, 0.22]} castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.52, 0.03]} />
        <meshStandardMaterial {...woodMaterial} />
      </mesh>
    </group>
  );
}
