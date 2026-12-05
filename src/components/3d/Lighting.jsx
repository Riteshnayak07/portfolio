"use client";

/**
 * Lighting Component for the Complete Royal 3D Workspace
 *
 * Cinematic 3-point luxury lighting:
 * 1. Key Directional Light: Top-front-right studio spotlight casting soft directional shadows.
 * 2. Fill Light: Soft left-side ambient illumination in cool ivory to preserve detail in shadows.
 * 3. Overhead Royal Rim Spotlight: Positioned behind and above the chair to trace the avatar
 *    and chair silhouette with a subtle, warm gold edge highlight (#D4AF37).
 * 4. Ambient Base: Balances dark tones to keep the scene deep onyx without losing geometry.
 */
export default function Lighting() {
  return (
    <>
      {/* Soft ambient base light */}
      <ambientLight intensity={0.45} color="#F1F5F9" />

      {/* Key studio directional light */}
      <directionalLight
        position={[3.5, 5, 3.5]}
        intensity={1.15}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={15}
        shadow-bias={-0.0001}
      />

      {/* Soft fill light from the left to soften shadows */}
      <directionalLight
        position={[-3.5, 2.5, 2]}
        intensity={0.35}
        color="#E2E8F0"
      />

      {/* Royal gold rim spotlight from behind/above */}
      <spotLight
        position={[0, 3.8, -2.2]}
        target-position={[0, 0, 0]}
        angle={0.65}
        penumbra={0.8}
        intensity={1.2}
        color="#D4AF37"
      />
    </>
  );
}
