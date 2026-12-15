"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { Skill, SkillCategory } from "@/types";
import type { Tier } from "@/lib/experience-store";
import { Particles } from "../components/Particles";
import { CATEGORY_COLORS } from "./categoryColors";


type Props = {
  skills: Skill[];
  filter: "All" | SkillCategory;
  selected: string | null;
  onSelect: (name: string) => void;
  tier: Tier;
  visible: boolean;
  reducedMotion: boolean;
};

const R = 2.45;

function fibonacciSphere(n: number, r: number) {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    pts.push(new THREE.Vector3(Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r));
  }
  return pts;
}

function Sphere({ skills, filter, selected, onSelect, reducedMotion }: Omit<Props, "tier" | "visible">) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const labels = useRef<(HTMLButtonElement | null)[]>([]);
  const nodes = useRef<(THREE.Mesh | null)[]>([]);
  const points = useMemo(() => fibonacciSphere(skills.length, R), [skills.length]);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  // connect each node to its two nearest same-category neighbours
  const lines = useMemo(() => {
    const pos: number[] = [];
    const col: number[] = [];
    skills.forEach((s, i) => {
      const same = skills
        .map((o, j) => ({ j, d: o.category === s.category && j !== i ? points[i].distanceTo(points[j]) : Infinity }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 2)
        .filter((x) => x.d < Infinity);
      const c = new THREE.Color(CATEGORY_COLORS[s.category]);
      for (const { j } of same) {
        pos.push(...points[i].toArray(), ...points[j].toArray());
        col.push(c.r, c.g, c.b, c.r, c.g, c.b);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    return g;
  }, [skills, points]);
  useEffect(() => () => lines.dispose(), [lines]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (core.current && !reducedMotion) {
      core.current.rotation.x += dt * 0.2;
      core.current.rotation.y -= dt * 0.3;
      const s = 1 + Math.sin(t * 2) * 0.04;
      core.current.scale.setScalar(s);
    }
    // depth-fade labels and scale active nodes
    skills.forEach((skill, i) => {
      const node = nodes.current[i];
      const label = labels.current[i];
      if (!node) return;
      node.getWorldPosition(tmp);
      const depth = THREE.MathUtils.clamp((tmp.z + R) / (2 * R), 0, 1);
      const inFilter = filter === "All" || skill.category === filter;
      const isSel = selected === skill.name;
      const target = (isSel ? 2.2 : inFilter ? 1.2 : 0.55) * (0.7 + depth * 0.4);
      node.scale.lerp(tmp.set(target, target, target), Math.min(1, dt * 6));
      if (label) {
        label.style.opacity = String((inFilter ? 0.25 + depth * 0.75 : 0.08 + depth * 0.12) * (isSel ? 1.4 : 1));
        label.style.zIndex = String(Math.round(depth * 100));
      }
    });
  });

  return (
    <group ref={group}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color={new THREE.Color("#9d5cff").multiplyScalar(1.6)} wireframe toneMapped={false} transparent opacity={0.55} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.55, 32, 24]} />
        <meshBasicMaterial color={new THREE.Color("#22e6ff").multiplyScalar(1.5)} toneMapped={false} transparent opacity={0.25} />
      </mesh>
      <mesh>
        <sphereGeometry args={[R, 32, 24]} />
        <meshBasicMaterial color="#1c2752" wireframe transparent opacity={0.12} />
      </mesh>
      <lineSegments geometry={lines}>
        <lineBasicMaterial vertexColors transparent opacity={0.45} toneMapped={false} />
      </lineSegments>
      {skills.map((skill, i) => {
        const color = CATEGORY_COLORS[skill.category];
        return (
          <group key={skill.name} position={points[i]}>
            <mesh
              ref={(el) => {
                nodes.current[i] = el;
              }}
            >
              <octahedronGeometry args={[0.07, 0]} />
              <meshBasicMaterial color={new THREE.Color(color).multiplyScalar(2.5)} toneMapped={false} />
            </mesh>
            <Html center distanceFactor={4.2} zIndexRange={[20, 0]}>
              <button
                ref={(el) => {
                  labels.current[i] = el;
                }}
                type="button"
                onClick={() => onSelect(skill.name)}
                data-cursor-label="Inspect"
                aria-label={`${skill.name} (${skill.category})`}
                className="flex select-none items-center gap-1.5 whitespace-nowrap rounded-md border bg-void/70 px-2 py-1 font-mono text-[11px] text-ink backdrop-blur-sm transition-colors hover:bg-void"
                style={{ borderColor: `${color}66`, boxShadow: selected === skill.name ? `0 0 16px ${color}` : undefined }}
              >
                <span className="font-bold" style={{ color }}>
                  {skill.short}
                </span>
                <span>{skill.name}</span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

/** Interactive rotating technology universe: drag to orbit, click a node to inspect. */
export default function TechSphereScene(props: Props) {
  const { tier, visible, reducedMotion } = props;
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={tier === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ fov: 42, position: [0, 0, 7.2] }}
      gl={{ antialias: true, alpha: true }}
      frameloop={!visible ? "never" : reducedMotion ? "demand" : "always"}
    >
      <Sphere {...props} />
      <Particles count={tier === "high" ? 500 : 200} spread={12} height={9} size={16} seed={11} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.7}
        rotateSpeed={0.6}
        enableDamping
      />
    </Canvas>
  );
}
