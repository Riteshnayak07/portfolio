"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * CameraController Component
 *
 * Concepts explained:
 * 1. useFrame: Animation loop hook providing access to state.pointer (normalized -1 to +1 mouse coordinates) and delta (time elapsed).
 * 2. LERP (Linear Interpolation): THREE.MathUtils.lerp gently glides the camera between current and target position, creating a luxurious, weighted cinematic feel.
 * 3. lookAt: Keeps the camera permanently focused on the workspace center (x: 0, y: 0.05, z: 0.15) as the camera drifts.
 * 4. Responsive adaptation: Detects mobile screen width (state.size.width < 768) and gently dampens parallax so mobile touch scrolling is never disorienting.
 */
export default function CameraController({
  basePosition = [0, 0.42, 2.9],
  targetFocus = [0, 0.05, 0.15],
  intensity = 0.22,
}) {
  const targetVec = useRef(new THREE.Vector3(...targetFocus));

  useFrame((state, delta) => {
    const isMobile = state.size.width < 768;

    // Dampen parallax on mobile to prevent touch disorientation
    const activeIntensity = isMobile ? 0.05 : intensity;

    // Calculate subtle target camera position based on pointer
    const targetX = basePosition[0] + state.pointer.x * activeIntensity;
    const targetY = basePosition[1] + state.pointer.y * (activeIntensity * 0.6);
    const targetZ = isMobile ? basePosition[2] + 0.35 : basePosition[2];

    // Smooth frame-rate independent LERP glide
    const lerpFactor = Math.min(delta * 3.0, 0.1);
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      lerpFactor
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      lerpFactor
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetZ,
      lerpFactor
    );

    // Keep camera smoothly locked onto the focal workspace center
    state.camera.lookAt(targetVec.current);
  });

  return null;
}
