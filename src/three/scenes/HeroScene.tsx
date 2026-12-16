"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { HoloCat } from "../models/HoloCat";
import { HoloRings } from "../components/HoloRings";
import { Particles } from "../components/Particles";
import { GridFloor } from "../components/GridFloor";
import { Logo3D } from "../components/Logo3D";
import { StudioEnvironment } from "../components/StudioEnvironment";
import { Effects } from "../effects/Effects";
import { bindPointer, pointer } from "../components/pointer";
import type { Tier } from "@/lib/experience-store";

type Props = { tier: Tier; visible: boolean; reducedMotion: boolean; introDone: boolean };

/**
 * Cinematic camera: flies in after the boot sequence, follows the pointer,
 * and dollies forward + rises as the hero scrolls away.
 */
function CameraRig({ introDone, wide, reducedMotion }: { introDone: boolean; wide: boolean; reducedMotion: boolean }) {
  const { camera } = useThree();
  const intro = useRef(reducedMotion ? 1 : 0);
  const look = useRef(new THREE.Vector3(0, 1.2, 0));

  useFrame((_, dt) => {
    if (introDone && intro.current < 1) intro.current = Math.min(1, intro.current + dt * 0.45);
    const e = 1 - Math.pow(1 - intro.current, 3);
    const scroll = Math.min(1, window.scrollY / window.innerHeight);
    const baseZ = wide ? 7.2 : 8.6;
    const px = reducedMotion ? 0 : pointer.x;
    const py = reducedMotion ? 0 : pointer.y;
    const target = new THREE.Vector3(
      px * 0.7,
      1.5 + py * 0.35 + scroll * 1.6,
      THREE.MathUtils.lerp(17, baseZ, e) - scroll * 3.2,
    );
    target.y += (1 - e) * 3.5;
    camera.position.lerp(target, reducedMotion ? 1 : Math.min(1, dt * 2.4));
    look.current.set(wide ? 0.9 : 0, 1.15 - scroll * 0.6, 0);
    camera.lookAt(look.current);
  });
  return null;
}

function Stage({ tier, reducedMotion, introDone }: Omit<Props, "visible">) {
  const { size } = useThree();
  const wide = size.width >= 1024;
  const group = useRef<THREE.Group>(null);
  const pad = useRef<THREE.Mesh>(null);

  useFrame((state, dt) => {
    if (reducedMotion) return;
    if (pad.current) pad.current.rotation.z += dt * 0.3;
    if (group.current) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
  });

  const catX = wide ? 2.1 : 0;
  const catY = wide ? 0 : 1.75;
  const catScale = wide ? 1.25 : 0.8;

  return (
    <>
      <CameraRig introDone={introDone} wide={wide} reducedMotion={reducedMotion} />
      <fog attach="fog" args={["#03040a", 9, 26]} />
      <ambientLight intensity={0.25} />
      <pointLight position={[-3, 4, 3]} intensity={30} color="#22e6ff" distance={14} />
      <pointLight position={[4, 2, -1]} intensity={28} color="#9d5cff" distance={14} />
      <pointLight position={[catX, 0.6, 2.5]} intensity={8} color="#ff2bd6" distance={6} />

      <group ref={group} position={[catX, catY, 0]}>
        <group position-y={1.25 * catScale} scale={catScale * (wide ? 0.7 : 0.55)} rotation-y={wide ? -0.25 : 0}>
          <HoloCat animate={!reducedMotion} detail={tier === "high" ? 56 : 32} dot={0.75} power={1.4} />
        </group>
        <group position-y={1.1} scale={catScale}>
          <HoloRings simple={tier === "low"} />
        </group>
        {/* holo pad */}
        <mesh ref={pad} rotation-x={-Math.PI / 2} position-y={0.01}>
          <ringGeometry args={[0.95, 1.05, 6, 1]} />
          <meshBasicMaterial color={new THREE.Color("#22e6ff").multiplyScalar(2.5)} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} position-y={0.005}>
          <circleGeometry args={[0.95, 6]} />
          <meshBasicMaterial color="#0a1a40" transparent opacity={0.65} />
        </mesh>
      </group>

      <Logo3D position={[0, 0.85, -6.5]} scale={wide ? 0.42 : 0.26} />
      <GridFloor />
      <Particles count={tier === "high" ? 2200 : 700} />
      <StudioEnvironment />
      {tier === "high" ? <Effects tier="high" dof={wide} /> : <Effects tier="low" />}
    </>
  );
}

export default function HeroScene({ tier, visible, reducedMotion, introDone }: Props) {
  useEffect(bindPointer, []);
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={tier === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ fov: 38, position: [0, 4, 17], near: 0.1, far: 60 }}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
      frameloop={!visible ? "never" : reducedMotion ? "demand" : "always"}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.setClearColor("#03040a");
      }}
      aria-hidden
    >
      <Suspense fallback={null}>
        <Stage tier={tier} reducedMotion={reducedMotion} introDone={introDone} />
      </Suspense>
    </Canvas>
  );
}
