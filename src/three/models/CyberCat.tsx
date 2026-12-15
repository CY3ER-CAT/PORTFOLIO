"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { holoFrag, holoVert } from "../shaders";
import { pointer } from "../components/pointer";

type Variant = "solid" | "hologram";

/** Emissive color pushed above 1.0 so it blooms (tone mapping disabled on the material). */
function glow(hex: string, k: number) {
  return new THREE.Color(hex).multiplyScalar(k);
}

/**
 * Procedural cybernetic cat mascot — built entirely from primitives, no model
 * download. Head tracks the pointer, eyes blink, tail sways, body breathes.
 */
export function CyberCat({ variant = "solid", animate = true }: { variant?: Variant; animate?: boolean }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const tail = useRef<THREE.Group[]>([]);
  const ears = useRef<THREE.Group[]>([]);

  const mats = useMemo(() => {
    if (variant === "hologram") {
      const holo = (c: string, r: string) =>
        new THREE.ShaderMaterial({
          vertexShader: holoVert,
          fragmentShader: holoFrag,
          uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(c) }, uRim: { value: new THREE.Color(r) } },
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          toneMapped: false,
        });
      const body = holo("#1aa9ff", "#22e6ff");
      const accent = holo("#9d5cff", "#ff2bd6");
      return {
        metal: body,
        panel: body,
        visor: accent,
        eye: new THREE.MeshBasicMaterial({ color: glow("#e8fdff", 3), toneMapped: false }),
        pupil: new THREE.MeshBasicMaterial({ color: "#031029", transparent: true, opacity: 0.85 }),
        cyan: new THREE.MeshBasicMaterial({ color: glow("#22e6ff", 3), toneMapped: false }),
        magenta: new THREE.MeshBasicMaterial({ color: glow("#ff2bd6", 2.5), toneMapped: false }),
        purple: new THREE.MeshBasicMaterial({ color: glow("#9d5cff", 3), toneMapped: false }),
        red: new THREE.MeshBasicMaterial({ color: glow("#ff3b5c", 3), toneMapped: false }),
        white: new THREE.MeshBasicMaterial({ color: glow("#ffffff", 2), toneMapped: false }),
        holo: [body, accent],
      };
    }
    return {
      metal: new THREE.MeshStandardMaterial({ color: "#161c3c", metalness: 0.92, roughness: 0.28, envMapIntensity: 1.4 }),
      panel: new THREE.MeshStandardMaterial({ color: "#2b3770", metalness: 0.8, roughness: 0.32, envMapIntensity: 1.2 }),
      visor: new THREE.MeshPhysicalMaterial({
        color: "#0b0f2a",
        metalness: 0.4,
        roughness: 0.08,
        clearcoat: 1,
        transparent: true,
        opacity: 0.78,
        emissive: new THREE.Color("#5a2bd6"),
        emissiveIntensity: 0.35,
      }),
      eye: new THREE.MeshBasicMaterial({ color: glow("#22e6ff", 4), toneMapped: false }),
      pupil: new THREE.MeshBasicMaterial({ color: "#020617" }),
      cyan: new THREE.MeshBasicMaterial({ color: glow("#22e6ff", 3.2), toneMapped: false }),
      magenta: new THREE.MeshBasicMaterial({ color: glow("#ff2bd6", 2.6), toneMapped: false }),
      purple: new THREE.MeshBasicMaterial({ color: glow("#9d5cff", 3), toneMapped: false }),
      red: new THREE.MeshBasicMaterial({ color: glow("#ff3b5c", 3), toneMapped: false }),
      white: new THREE.MeshBasicMaterial({ color: glow("#ffffff", 3), toneMapped: false }),
      holo: [] as THREE.ShaderMaterial[],
    };
  }, [variant]);

  useEffect(
    () => () => {
      for (const m of Object.values(mats)) if (m instanceof THREE.Material) m.dispose();
    },
    [mats],
  );

  const blink = useRef({ next: 2.5, t: 0 });

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    for (const m of mats.holo) m.uniforms.uTime.value = t;
    if (!animate) return;
    if (root.current) {
      root.current.position.y = Math.sin(t * 1.2) * 0.05;
      root.current.scale.y = 1 + Math.sin(t * 1.6) * 0.008;
    }
    if (head.current) {
      const tx = pointer.y * 0.25;
      const ty = pointer.x * 0.55;
      head.current.rotation.x += (-tx - head.current.rotation.x) * Math.min(1, dt * 3.5);
      head.current.rotation.y += (ty - head.current.rotation.y) * Math.min(1, dt * 3.5);
      head.current.rotation.z = Math.sin(t * 0.7) * 0.04;
    }
    // blink
    const b = blink.current;
    b.t += dt;
    let s = 1;
    if (b.t > b.next) {
      const p = (b.t - b.next) / 0.16;
      s = p < 1 ? Math.abs(1 - 2 * p) * 0.9 + 0.1 : 1;
      if (p >= 1) {
        b.t = 0;
        b.next = 2 + ((t * 9301) % 3);
      }
    }
    if (eyes.current) eyes.current.scale.y = s;
    // tail sway (nested chain)
    tail.current.forEach((seg, i) => {
      if (seg) seg.rotation.y = Math.sin(t * 1.4 - i * 0.45) * 0.16;
    });
    // ear twitch
    ears.current.forEach((ear, i) => {
      if (ear) ear.rotation.x = Math.max(0, Math.sin(t * 0.9 + i * 2.1) - 0.92) * 3;
    });
  });

  const TAIL_SEGMENTS = 11;
  const tailChain = (i: number): React.ReactNode => {
    if (i >= TAIL_SEGMENTS) return null;
    const last = i === TAIL_SEGMENTS - 1;
    const r = 0.085 - i * 0.004;
    return (
      <group
        ref={(el) => {
          if (el) tail.current[i] = el;
        }}
        position={i === 0 ? [0, 0, 0] : [0, 0.03, -0.16]}
        rotation={[i === 0 ? 0.5 : 0.13, 0, 0]}
      >
        <mesh material={last ? mats.magenta : i % 3 === 1 ? mats.cyan : mats.metal} position={[0, 0, -0.08]} rotation-x={Math.PI / 2}>
          <capsuleGeometry args={[last ? r * 1.2 : r, 0.1, 4, 10]} />
        </mesh>
        {tailChain(i + 1)}
      </group>
    );
  };

  return (
    <group ref={root}>
      {/* --- body --- */}
      <mesh material={mats.metal} position={[0, 0.62, -0.12]} rotation-x={-0.38} scale={[1, 1, 0.92]}>
        <capsuleGeometry args={[0.44, 0.62, 8, 24]} />
      </mesh>
      {/* chest plate */}
      <mesh material={mats.panel} position={[0, 0.72, 0.24]} rotation-x={-0.38}>
        <sphereGeometry args={[0.3, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2.6]} />
      </mesh>
      <mesh material={mats.cyan} position={[0, 0.66, 0.34]} rotation-x={-0.38 + Math.PI / 2}>
        <torusGeometry args={[0.17, 0.008, 6, 40, Math.PI]} />
      </mesh>
      {/* circuit bands */}
      {[0.38, 0.55].map((y, i) => (
        <mesh key={y} material={i ? mats.purple : mats.cyan} position={[0, y, -0.2 - i * 0.05]} rotation={[Math.PI / 2 - 0.38, 0, 0]}>
          <torusGeometry args={[0.455 - i * 0.01, 0.007, 6, 64, Math.PI * 1.3]} />
        </mesh>
      ))}
      {/* haunches */}
      {[-1, 1].map((sx) => (
        <group key={sx}>
          <mesh material={mats.metal} position={[sx * 0.33, 0.3, -0.34]} scale={[0.78, 0.95, 1.15]}>
            <sphereGeometry args={[0.38, 24, 18]} />
          </mesh>
          <mesh material={mats.cyan} position={[sx * 0.43, 0.32, -0.3]} rotation={[0, sx * 1.2, 0]}>
            <torusGeometry args={[0.2, 0.006, 6, 40, Math.PI]} />
          </mesh>
          {/* back paws */}
          <mesh material={mats.panel} position={[sx * 0.36, 0.05, -0.05]} scale={[0.9, 0.5, 1.5]}>
            <sphereGeometry args={[0.13, 16, 12]} />
          </mesh>
          {/* front legs */}
          <mesh material={mats.metal} position={[sx * 0.19, 0.32, 0.24]} rotation-z={sx * 0.04}>
            <capsuleGeometry args={[0.105, 0.5, 6, 16]} />
          </mesh>
          <mesh material={mats.panel} position={[sx * 0.19, 0.05, 0.3]} scale={[1, 0.6, 1.3]}>
            <sphereGeometry args={[0.14, 16, 12]} />
          </mesh>
          <mesh material={mats.cyan} position={[sx * 0.19, 0.2, 0.24]} rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.11, 0.008, 6, 32]} />
          </mesh>
        </group>
      ))}
      {/* collar + tag */}
      <mesh material={mats.purple} position={[0, 1.04, 0.05]} rotation-x={Math.PI / 2 - 0.25}>
        <torusGeometry args={[0.3, 0.035, 10, 48]} />
      </mesh>
      <mesh material={mats.red} position={[0, 0.93, 0.35]}>
        <octahedronGeometry args={[0.07, 0]} />
      </mesh>

      {/* tail */}
      <group position={[0, 0.16, -0.62]}>{tailChain(0)}</group>

      {/* --- head --- */}
      <group ref={head} position={[0, 1.42, 0.1]}>
        <mesh material={mats.metal} scale={[1.1, 0.92, 0.95]}>
          <sphereGeometry args={[0.52, 40, 32]} />
        </mesh>
        {/* cheeks + muzzle */}
        {[-1, 1].map((sx) => (
          <mesh key={sx} material={mats.metal} position={[sx * 0.27, -0.17, 0.22]} scale={[1, 0.78, 0.85]}>
            <sphereGeometry args={[0.28, 24, 18]} />
          </mesh>
        ))}
        <mesh material={mats.panel} position={[0, -0.21, 0.4]} scale={[1.25, 0.8, 0.85]}>
          <sphereGeometry args={[0.15, 20, 16]} />
        </mesh>
        <mesh material={mats.magenta} position={[0, -0.13, 0.535]} rotation-x={Math.PI}>
          <coneGeometry args={[0.04, 0.05, 3]} />
        </mesh>
        {/* visor band across the eyes */}
        <mesh material={mats.visor} scale={[1.13, 0.95, 0.99]}>
          <sphereGeometry args={[0.535, 48, 16, Math.PI / 2 - 1.15, 2.3, Math.PI / 2 - 0.36, 0.46]} />
        </mesh>
        {/* anime eyes */}
        <group ref={eyes} position={[0, 0.03, 0]}>
          {[-1, 1].map((sx) => (
            <group key={sx} position={[sx * 0.21, 0, 0.455]} rotation={[0, sx * 0.42, sx * -0.12]}>
              <mesh material={mats.eye} scale={[0.105, 0.125, 0.03]}>
                <sphereGeometry args={[1, 24, 16]} />
              </mesh>
              <mesh material={mats.pupil} position={[0, -0.005, 0.022]} scale={[0.028, 0.085, 0.012]}>
                <sphereGeometry args={[1, 16, 12]} />
              </mesh>
              <mesh material={mats.white} position={[-sx * 0.03, 0.045, 0.035]}>
                <sphereGeometry args={[0.018, 10, 8]} />
              </mesh>
            </group>
          ))}
        </group>
        {/* ears */}
        {[-1, 1].map((sx, i) => (
          <group
            key={sx}
            ref={(el) => {
              if (el) ears.current[i] = el;
            }}
            position={[sx * 0.31, 0.42, -0.04]}
            rotation={[0, 0, sx * -0.38]}
          >
            <group rotation-y={Math.PI / 4}>
              <mesh material={mats.panel}>
                <coneGeometry args={[0.21, 0.48, 4]} />
              </mesh>
            </group>
            <mesh material={mats.magenta} position={[0, -0.04, 0.07]} scale={[0.55, 0.62, 0.3]} rotation-y={Math.PI / 4}>
              <coneGeometry args={[0.21, 0.48, 4]} />
            </mesh>
            <mesh material={mats.cyan} position={[0, 0.27, 0]}>
              <sphereGeometry args={[0.025, 10, 8]} />
            </mesh>
          </group>
        ))}
        {/* forehead circuit */}
        <mesh material={mats.cyan} position={[0, 0.3, 0.37]} rotation-x={-0.7}>
          <boxGeometry args={[0.012, 0.22, 0.012]} />
        </mesh>
        <mesh material={mats.purple} position={[0, 0.36, 0.32]}>
          <sphereGeometry args={[0.03, 12, 10]} />
        </mesh>
        {/* whiskers */}
        {[-1, 1].map((sx) =>
          [0, 1, 2].map((k) => (
            <mesh
              key={`${sx}-${k}`}
              material={mats.cyan}
              position={[sx * 0.52, -0.16 - k * 0.05, 0.3]}
              rotation={[0, 0, Math.PI / 2 + sx * (0.12 - k * 0.12)]}
            >
              <cylinderGeometry args={[0.004, 0.004, 0.42, 4]} />
            </mesh>
          )),
        )}
        {/* cheek stripes */}
        {[-1, 1].map((sx) => (
          <mesh key={sx} material={mats.red} position={[sx * 0.44, -0.08, 0.27]} rotation={[0, sx * 0.9, sx * 0.4]}>
            <boxGeometry args={[0.1, 0.014, 0.01]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
