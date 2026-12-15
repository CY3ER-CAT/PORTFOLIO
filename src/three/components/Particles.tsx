"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { particlesFrag, particlesVert } from "../shaders";
import { seeded } from "@/utils";

const PALETTE = ["#22e6ff", "#9d5cff", "#ff2bd6", "#6fa8ff", "#e8f3ff"].map((c) => new THREE.Color(c));

/** GPU-animated particle field: one draw call, motion computed in the vertex shader. */
export function Particles({ count = 1800, spread = 22, height = 14, size = 26, seed = 7 }: {
  count?: number;
  spread?: number;
  height?: number;
  size?: number;
  seed?: number;
}) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const dpr = useThree((s) => s.viewport.dpr);

  const geometry = useMemo(() => {
    const rand = seeded(seed);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const scale = new Float32Array(count);
    const speed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * spread;
      pos[i * 3 + 1] = (rand() - 0.5) * height;
      pos[i * 3 + 2] = (rand() - 0.5) * spread - 2;
      const c = PALETTE[Math.floor(rand() * PALETTE.length)];
      col.set([c.r, c.g, c.b], i * 3);
      scale[i] = 0.4 + rand() * 1.4;
      speed[i] = 0.05 + rand() * 0.35;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
    g.setAttribute("aScale", new THREE.BufferAttribute(scale, 1));
    g.setAttribute("aSpeed", new THREE.BufferAttribute(speed, 1));
    return g;
  }, [count, spread, height, seed]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uSize: { value: size },
      uHeight: { value: height },
    }),
    [size, height],
  );

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (!material.current) return;
    material.current.uniforms.uTime.value += delta;
    material.current.uniforms.uPixelRatio.value = dpr;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        vertexShader={particlesVert}
        fragmentShader={particlesFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
