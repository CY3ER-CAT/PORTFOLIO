"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ringFrag, ringVert } from "../shaders";

type RingSpec = {
  radius: number;
  tube?: number;
  color: string;
  dash: number;
  speed: number;
  tilt: [number, number, number];
  spin: number;
  opacity?: number;
};

function Ring({ radius, tube = 0.012, color, dash, speed, tilt, spin, opacity = 1 }: RingSpec) {
  const mesh = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uDash: { value: dash },
      uSpeed: { value: speed },
      uOpacity: { value: opacity },
    }),
    [color, dash, speed, opacity],
  );
  useFrame((_, dt) => {
    uniforms.uTime.value += dt;
    if (mesh.current) mesh.current.rotation.z += dt * spin;
  });
  return (
    <group rotation={tilt}>
      <mesh ref={mesh}>
        <torusGeometry args={[radius, tube, 8, 220]} />
        <shaderMaterial
          vertexShader={ringVert}
          fragmentShader={ringFrag}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/** Animated holographic orbit rings with scanning dashes (custom shader). */
export function HoloRings({ scale = 1, simple = false }: { scale?: number; simple?: boolean }) {
  const rings: RingSpec[] = [
    { radius: 1.9, color: "#22e6ff", dash: 48, speed: 0.4, tilt: [Math.PI / 2.15, 0, 0], spin: 0.15 },
    { radius: 2.35, color: "#9d5cff", dash: 24, speed: -0.25, tilt: [Math.PI / 2.6, 0.3, 0.2], spin: -0.1 },
    { radius: 2.8, tube: 0.008, color: "#ff2bd6", dash: 90, speed: 0.3, tilt: [Math.PI / 1.8, -0.35, 0], spin: 0.06, opacity: 0.8 },
  ];
  return (
    <group scale={scale}>
      {(simple ? rings.slice(0, 2) : rings).map((r, i) => (
        <Ring key={i} {...r} />
      ))}
    </group>
  );
}
