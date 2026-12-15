"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { arcFrag, atmosphereFrag, globeFrag, globeVert, ringVert } from "../shaders";
import { simulatedLinks, simulatedNodes } from "@/data/security";
import { latLonToVec3 } from "@/utils";
import { Effects } from "../effects/Effects";
import type { Tier } from "@/lib/experience-store";

const R = 2;
const ARC_COLORS = ["#22e6ff", "#ff2bd6", "#9d5cff", "#ff3b5c"];

function Arcs() {
  const arcs = useMemo(
    () =>
      simulatedLinks.map(([a, b], i) => {
        const va = new THREE.Vector3(...latLonToVec3(simulatedNodes[a].lat, simulatedNodes[a].lon, R));
        const vb = new THREE.Vector3(...latLonToVec3(simulatedNodes[b].lat, simulatedNodes[b].lon, R));
        const mid = va.clone().add(vb).multiplyScalar(0.5);
        const lift = R + va.distanceTo(vb) * 0.45;
        mid.normalize().multiplyScalar(lift);
        const curve = new THREE.QuadraticBezierCurve3(va, mid, vb);
        const geo = new THREE.TubeGeometry(curve, 64, 0.008, 5, false);
        const mat = new THREE.ShaderMaterial({
          vertexShader: ringVert,
          fragmentShader: arcFrag,
          uniforms: {
            uTime: { value: 0 },
            uOffset: { value: (i * 0.137) % 1 },
            uColor: { value: new THREE.Color(ARC_COLORS[i % ARC_COLORS.length]) },
          },
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          toneMapped: false,
        });
        return { geo, mat };
      }),
    [],
  );
  useEffect(
    () => () =>
      arcs.forEach(({ geo, mat }) => {
        geo.dispose();
        mat.dispose();
      }),
    [arcs],
  );
  useFrame((s) => arcs.forEach(({ mat }) => (mat.uniforms.uTime.value = s.clock.elapsedTime)));
  return (
    <>
      {arcs.map(({ geo, mat }, i) => (
        <mesh key={i} geometry={geo} material={mat} />
      ))}
    </>
  );
}

function Nodes() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const nodes = useMemo(
    () =>
      simulatedNodes.map((n) => {
        const p = new THREE.Vector3(...latLonToVec3(n.lat, n.lon, R));
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize());
        return { p, q };
      }),
    [],
  );
  useFrame((s) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const k = ((s.clock.elapsedTime * 0.8 + i * 0.27) % 1) * 1;
      m.scale.setScalar(0.5 + k * 2.2);
      (m.material as THREE.MeshBasicMaterial).opacity = 1 - k;
    });
  });
  return (
    <>
      {nodes.map(({ p, q }, i) => (
        <group key={i} position={p} quaternion={q}>
          <mesh position-y={0.09}>
            <cylinderGeometry args={[0.012, 0.012, 0.18, 6]} />
            <meshBasicMaterial color={new THREE.Color("#22e6ff").multiplyScalar(3)} toneMapped={false} />
          </mesh>
          <mesh
            rotation-x={-Math.PI / 2}
            ref={(el) => {
              refs.current[i] = el;
            }}
          >
            <ringGeometry args={[0.03, 0.045, 24]} />
            <meshBasicMaterial color={new THREE.Color("#ff3b5c").multiplyScalar(2.5)} toneMapped={false} transparent side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function Satellites() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => g.current && (g.current.rotation.y += dt * 0.4));
  return (
    <group rotation={[0.5, 0, 0.3]}>
      <mesh rotation-x={Math.PI / 2}>
        <torusGeometry args={[2.9, 0.004, 4, 200]} />
        <meshBasicMaterial color="#9d5cff" transparent opacity={0.5} />
      </mesh>
      <group ref={g}>
        {[0, 2.1, 4.2].map((a) => (
          <mesh key={a} position={[Math.cos(a) * 2.9, 0, Math.sin(a) * 2.9]}>
            <boxGeometry args={[0.08, 0.04, 0.04]} />
            <meshBasicMaterial color={new THREE.Color("#ff2bd6").multiplyScalar(3)} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Globe({ reducedMotion }: { reducedMotion: boolean }) {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame((s) => (uniforms.uTime.value = s.clock.elapsedTime));
  return (
    <group rotation={[0.35, 0, -0.15]}>
      <mesh>
        <sphereGeometry args={[R, 96, 64]} />
        <shaderMaterial vertexShader={globeVert} fragmentShader={globeFrag} uniforms={uniforms} toneMapped={false} />
      </mesh>
      <mesh scale={1.12}>
        <sphereGeometry args={[R, 64, 48]} />
        <shaderMaterial
          vertexShader={globeVert}
          fragmentShader={atmosphereFrag}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      <Arcs />
      <Nodes />
      {!reducedMotion && <Satellites />}
    </group>
  );
}

/** Rotating digital globe with simulated threat arcs. Decorative only. */
export default function GlobeScene({ tier, visible, reducedMotion }: { tier: Tier; visible: boolean; reducedMotion: boolean }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={tier === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ fov: 40, position: [0, 0.4, 7.4] }}
      gl={{ antialias: true, alpha: true }}
      frameloop={!visible ? "never" : reducedMotion ? "demand" : "always"}
      aria-hidden
    >
      <Globe reducedMotion={reducedMotion} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reducedMotion} autoRotateSpeed={0.5} enableDamping />
      {tier === "high" && <Effects tier="low" bloom={1.2} />}
    </Canvas>
  );
}
