"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { catHead } from "./catGeometry";
import * as glsl from "./catShaders";
import { pointer } from "../components/pointer";
import { seeded } from "@/utils";

/**
 * The CY3ER-CAT hologram: the same sculpted cat head, point cloud, eyes and
 * whiskers as the CyberCat AI desktop assistant, adapted for the portfolio.
 */
type Uniforms = Record<
  "uTime" | "uFlow" | "uWide" | "uMouth" | "uEars" | "uEnergy" | "uPower" | "uOpen" | "uPupil" | "uDot",
  { value: number }
> & { uColor: { value: THREE.Color }; uLook: { value: THREE.Vector2 } };

const glow = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending } as const;
const damp = THREE.MathUtils.damp;

function useShader(source: { vertex: string; fragment: string }, u: Uniforms, options: THREE.ShaderMaterialParameters = {}) {
  const material = useMemo(
    () => new THREE.ShaderMaterial({ vertexShader: source.vertex, fragmentShader: source.fragment, uniforms: u, ...options }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [source, u],
  );
  useEffect(() => () => material.dispose(), [material]);
  return material;
}

type Part = { tint: string; light: number; jaw?: boolean; hollow?: boolean; side?: THREE.Side; build: () => THREE.BufferGeometry };
const ball = (x: number, y: number, z: number, sx: number, sy: number, sz: number) => () =>
  new THREE.SphereGeometry(1, 32, 20).scale(sx, sy, sz).translate(x, y, z);
const fang = (x: number, y: number, z: number, r: number, h: number, up = false) => () => {
  const g = new THREE.ConeGeometry(r, h, 10);
  if (!up) g.rotateX(Math.PI);
  return g.translate(x, y, z);
};
const MOUTH: Part[] = [
  { tint: "#1a0410", light: 0.55, hollow: true, side: THREE.BackSide, build: ball(0, -0.42, 0.46, 0.3, 0.19, 0.38) },
  { tint: "#d8436a", light: 0.7, jaw: true, build: ball(0, -0.5, 0.56, 0.12, 0.022, 0.21) },
  ...[-1, 1].map((s): Part => ({ tint: "#ffffff", light: 1.1, build: fang(s * 0.115, -0.5, 0.79, 0.022, 0.1) })),
  ...[-0.06, -0.02, 0.02, 0.06].map((x): Part => ({ tint: "#ffffff", light: 0.8, build: fang(x, -0.47, 0.83, 0.014, 0.035) })),
  ...[-1, 1].map((s): Part => ({ tint: "#ffffff", light: 0.95, jaw: true, build: fang(s * 0.085, -0.475, 0.75, 0.016, 0.06, true) })),
];

function MouthPart({ part, u }: { part: Part; u: Uniforms }) {
  const geometry = useMemo(() => part.build(), [part]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: glsl.mouth.vertex,
        fragmentShader: glsl.mouth.fragment,
        side: part.side ?? THREE.FrontSide,
        uniforms: { ...u, uPart: { value: part.hollow ? 2 : part.jaw ? 1 : 0 }, uTint: { value: new THREE.Color(part.tint) }, uLight: { value: part.light } },
      }),
    [part, u],
  );
  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);
  return <mesh geometry={geometry} material={material} />;
}

export function HoloCat({
  animate = true,
  color = "#22e6ff",
  power = 1.6,
  detail = 56,
  dot = 1,
}: {
  animate?: boolean;
  color?: string;
  /** Brightness multiplier; above 1 feeds the bloom pass. */
  power?: number;
  /** Icosahedron subdivision of the solid head (lower is cheaper). */
  detail?: number;
  /** Point-cloud sprite size multiplier (use < 1 when the head is drawn small). */
  dot?: number;
}) {
  const group = useRef<THREE.Group>(null);
  const whisker = useRef<THREE.LineBasicMaterial>(null);
  const u = useMemo<Uniforms>(
    () => ({
      uTime: { value: 1 }, uFlow: { value: 1 }, uMouth: { value: 0 }, uWide: { value: 0 }, uEars: { value: 0 },
      uEnergy: { value: 0.15 }, uPower: { value: power }, uOpen: { value: 1 }, uPupil: { value: 0.3 }, uDot: { value: dot },
      uColor: { value: new THREE.Color(color) }, uLook: { value: new THREE.Vector2() },
    }),
    [color, power, dot],
  );

  const solid = useMemo(() => catHead(detail), [detail]);
  const cloud = useMemo(() => {
    const geometry = catHead(Math.min(22, detail));
    const count = geometry.getAttribute("position").count;
    const rand = seeded(7);
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(Float32Array.from({ length: count }, rand), 1));
    return geometry;
  }, [detail]);
  const whiskers = useMemo(() => {
    const points: number[] = [];
    for (const side of [-1, 1])
      for (const [y, rise] of [[-0.24, 0.16], [-0.31, 0.0], [-0.38, -0.16]]) {
        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(side * 0.3, y, 0.93),
          new THREE.Vector3(side * 0.85, y + rise * 0.8, 1.05),
          new THREE.Vector3(side * 1.42, y + rise - 0.07, 0.72),
        );
        const line = curve.getPoints(14);
        for (let i = 1; i < line.length; i++) points.push(...line[i - 1].toArray(), ...line[i].toArray());
      }
    return new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  }, []);
  useEffect(() => () => [solid, cloud, whiskers].forEach((g) => g.dispose()), [solid, cloud, whiskers]);

  const skin = useShader(glsl.head, u);
  const sparks = useShader(glsl.dots, u, glow);
  const iris = useShader(glsl.eye, u, { transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const nose = useShader(glsl.nose, u);

  const blink = useRef({ next: 3, t: -1 });

  useFrame((_, raw) => {
    const g = group.current;
    if (!g) return;
    whisker.current?.color.copy(u.uColor.value).multiplyScalar(power);
    if (!animate) return;
    const dt = Math.min(raw, 0.05);
    u.uTime.value += dt;
    u.uFlow.value += dt * 0.25;
    const t = u.uTime.value;

    // Follow the pointer with head and eyes.
    g.rotation.y = damp(g.rotation.y, pointer.x * 0.5 + Math.sin(t * 0.35) * 0.07, 4, dt);
    g.rotation.x = damp(g.rotation.x, -pointer.y * 0.22, 4, dt);
    g.rotation.z = damp(g.rotation.z, Math.sin(t * 0.5) * 0.025, 3, dt);
    g.position.y = Math.sin(t * 0.9) * 0.05;
    u.uLook.value.set(pointer.x, pointer.y);

    // Ears twitch and pupils widen a little when the pointer is close to the centre.
    const near = 1 - Math.min(1, Math.hypot(pointer.x, pointer.y));
    u.uPupil.value = damp(u.uPupil.value, 0.2 + near * 0.12, 4, dt);
    u.uEars.value = damp(u.uEars.value, Math.sin(t * 0.7) > 0.97 ? -0.5 : 0, 6, dt);

    // Natural blinking.
    const b = blink.current;
    if (b.t < 0 && t > b.next) b.t = 0;
    if (b.t >= 0) {
      b.t += dt;
      u.uOpen.value = b.t < 0.09 ? 1 - b.t / 0.09 : Math.min(1, (b.t - 0.09) / 0.12);
      if (b.t > 0.21) { b.t = -1; u.uOpen.value = 1; b.next = t + 2.5 + ((t * 7.3) % 3.5); }
    }
  });

  return (
    <group ref={group}>
      <mesh geometry={solid} material={skin} />
      {MOUTH.map((part, i) => <MouthPart key={i} part={part} u={u} />)}
      <points geometry={cloud} material={sparks} />
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.385, 0.1, 0.83]} rotation={[-0.06, side * 0.36, side * 0.2]} material={iris}>
          <planeGeometry args={[0.56, 0.56]} />
        </mesh>
      ))}
      <mesh position={[0, -0.16, 1.07]} rotation={[Math.PI * 0.9, 0, 0]} scale={[1.25, 0.8, 0.6]} material={nose}>
        <coneGeometry args={[0.07, 0.1, 3, 1]} />
      </mesh>
      <lineSegments geometry={whiskers}>
        <lineBasicMaterial ref={whisker} transparent opacity={0.55} depthWrite={false} toneMapped={false} />
      </lineSegments>
    </group>
  );
}
