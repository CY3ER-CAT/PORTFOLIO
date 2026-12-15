"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { gridFrag, gridVert } from "../shaders";

/** Infinite-feeling synthwave grid with radial pulses (custom shader). */
export function GridFloor({ y = -0.02 }: { y?: number }) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#22e6ff") },
      uColorB: { value: new THREE.Color("#9d5cff") },
    }),
    [],
  );
  useFrame((_, dt) => (uniforms.uTime.value += dt));
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={y}>
      <planeGeometry args={[40, 40, 1, 1]} />
      <shaderMaterial
        vertexShader={gridVert}
        fragmentShader={gridFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}
