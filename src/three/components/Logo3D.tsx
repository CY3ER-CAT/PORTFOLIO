"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { pointer } from "./pointer";

/** Bars [x, y, w, h] on a 3x5 grid — an original angular stencil type for the wordmark. */
const GLYPHS: Record<string, { w: number; bars: [number, number, number, number][] }> = {
  C: { w: 3, bars: [[0, 0, 1, 5], [1, 4, 2, 1], [1, 0, 2, 1]] },
  Y: { w: 3, bars: [[0, 3, 1, 2], [2, 3, 1, 2], [0, 2, 3, 1], [1, 0, 1, 2]] },
  "3": { w: 3, bars: [[0, 4, 3, 1], [0.8, 2, 2.2, 1], [0, 0, 3, 1], [2, 0, 1, 5]] },
  E: { w: 3, bars: [[0, 0, 1, 5], [1, 4, 2, 1], [1, 2, 1.6, 1], [1, 0, 2, 1]] },
  R: { w: 3, bars: [[0, 0, 1, 5], [1, 4, 2, 1], [2, 2.2, 1, 1.8], [1, 2, 2, 1], [1.9, 0, 1.1, 1.6]] },
  "-": { w: 2, bars: [[0, 2, 2, 1]] },
  A: { w: 3, bars: [[0, 0, 1, 5], [2, 0, 1, 5], [1, 4, 1, 1], [1, 2, 1, 1]] },
  T: { w: 3, bars: [[0, 4, 3, 1], [1, 0, 1, 4]] },
};

function glyphGeometry(ch: string) {
  const g = GLYPHS[ch];
  const shapes = g.bars.map(([x, y, w, h]) => {
    const s = new THREE.Shape();
    const c = Math.min(0.28, w * 0.3, h * 0.3); // chamfer
    s.moveTo(x + c, y);
    s.lineTo(x + w, y);
    s.lineTo(x + w, y + h - c);
    s.lineTo(x + w - c, y + h);
    s.lineTo(x, y + h);
    s.lineTo(x, y + c);
    s.closePath();
    return s;
  });
  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth: 0.9,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2,
  });
  // italic shear for a sense of speed
  geo.applyMatrix4(new THREE.Matrix4().makeShear(0, 0, 0.18, 0, 0, 0));
  return { geo, width: g.w };
}

/**
 * Extruded metallic CY3ER-CAT wordmark. Letters lift, tilt and glow as the
 * pointer passes over them — an interactive monument behind the mascot.
 */
export function Logo3D({ text = "CY3ER-CAT", scale = 0.32, ...props }: { text?: string; scale?: number } & React.ComponentProps<"group">) {
  const letters = useRef<THREE.Group[]>([]);
  const edgeMats = useRef<THREE.LineBasicMaterial[]>([]);

  const built = useMemo(() => {
    let cursor = 0;
    const gap = 0.75;
    const items = [...text].map((ch) => {
      const { geo, width } = glyphGeometry(ch);
      const edges = new THREE.EdgesGeometry(geo, 30);
      const item = { ch, geo, edges, x: cursor, width };
      cursor += width + gap;
      return item;
    });
    const total = cursor - gap;
    return { items, total };
  }, [text]);

  const metal = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1d2550", metalness: 1, roughness: 0.22, envMapIntensity: 1.6 }),
    [],
  );

  useEffect(
    () => () => {
      metal.dispose();
      built.items.forEach((i) => {
        i.geo.dispose();
        i.edges.dispose();
      });
    },
    [built, metal],
  );

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    // map screen pointer to wordmark space
    const px = ((pointer.x + 1) / 2) * built.total;
    letters.current.forEach((g, i) => {
      if (!g) return;
      const item = built.items[i];
      const center = item.x + item.width / 2;
      const d = Math.abs(px - center);
      const influence = pointer.active ? Math.max(0, 1 - d / 4) : 0;
      const wave = Math.sin(t * 1.3 + i * 0.6) * 0.15;
      const targetZ = influence * 1.4 + wave;
      const targetRot = (px - center) * 0.05 * influence;
      g.position.z += (targetZ - g.position.z) * Math.min(1, dt * 5);
      g.rotation.y += (targetRot - g.rotation.y) * Math.min(1, dt * 5);
      g.rotation.x = Math.sin(t * 0.8 + i) * 0.04;
      const m = edgeMats.current[i];
      if (m) m.color.setRGB(0.13 * (1 + influence * 3), 0.9 * (1 + influence * 2), 1 * (1 + influence * 2.5));
    });
  });

  return (
    <group scale={scale} {...props}>
      <group position={[-built.total / 2, -2.5, 0]}>
        {built.items.map((item, i) => (
          <group
            key={i}
            position={[item.x, 0, 0]}
            ref={(el) => {
              if (el) letters.current[i] = el;
            }}
          >
            <mesh geometry={item.geo} material={metal} />
            <lineSegments geometry={item.edges}>
              <lineBasicMaterial
                ref={(m) => {
                  if (m) edgeMats.current[i] = m;
                }}
                color="#22e6ff"
                toneMapped={false}
                transparent
                opacity={0.9}
              />
            </lineSegments>
          </group>
        ))}
      </group>
    </group>
  );
}
