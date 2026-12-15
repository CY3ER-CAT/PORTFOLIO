"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CyberCat } from "../models/CyberCat";
import { HoloRings } from "../components/HoloRings";
import { Particles } from "../components/Particles";
import { bindPointer } from "../components/pointer";
import { Effects } from "../effects/Effects";
import type { Tier } from "@/lib/experience-store";

function Projector({ reducedMotion }: { reducedMotion: boolean }) {
  const beam = useRef<THREE.Mesh>(null);
  const spin = useRef<THREE.Group>(null);
  useFrame((s, dt) => {
    if (reducedMotion) return;
    if (spin.current) spin.current.rotation.y += dt * 0.35;
    if (beam.current) (beam.current.material as THREE.MeshBasicMaterial).opacity = 0.1 + Math.sin(s.clock.elapsedTime * 3) * 0.03;
  });
  return (
    <>
      <group ref={spin}>
        <CyberCat variant="hologram" animate={!reducedMotion} />
      </group>
      <mesh ref={beam} position-y={0.95}>
        <cylinderGeometry args={[0.55, 1.15, 1.9, 48, 1, true]} />
        <meshBasicMaterial color="#22e6ff" transparent opacity={0.1} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2}>
        <ringGeometry args={[1.05, 1.2, 64]} />
        <meshBasicMaterial color={new THREE.Color("#22e6ff").multiplyScalar(2)} toneMapped={false} />
      </mesh>
      <group position-y={1}>
        <HoloRings scale={0.62} simple />
      </group>
    </>
  );
}

/** Holographic projection of the mascot for the About profile card. */
export default function AvatarScene({ tier, visible, reducedMotion }: { tier: Tier; visible: boolean; reducedMotion: boolean }) {
  useEffect(bindPointer, []);
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={tier === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ fov: 35, position: [0, 1.5, 5.6] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={!visible ? "never" : reducedMotion ? "demand" : "always"}
      onCreated={({ camera }) => camera.lookAt(0, 0.95, 0)}
      aria-hidden
    >
      <Projector reducedMotion={reducedMotion} />
      <Particles count={tier === "high" ? 400 : 160} spread={6} height={5} size={18} seed={3} />
      {tier === "high" && <Effects tier="low" bloom={0.9} />}
    </Canvas>
  );
}
