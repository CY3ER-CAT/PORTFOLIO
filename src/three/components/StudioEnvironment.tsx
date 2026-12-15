"use client";

import { Environment, Lightformer } from "@react-three/drei";

/**
 * Procedural environment map built from light-formers — gives metals real
 * reflections without downloading an HDRI. Rendered once (frames=1).
 */
export function StudioEnvironment() {
  return (
    <Environment resolution={128} frames={1}>
      <color attach="background" args={["#03040a"]} />
      <Lightformer form="rect" intensity={3} color="#22e6ff" position={[-5, 2, 2]} scale={[2, 8, 1]} rotation-y={Math.PI / 2} />
      <Lightformer form="rect" intensity={3} color="#9d5cff" position={[5, 2, 1]} scale={[2, 8, 1]} rotation-y={-Math.PI / 2} />
      <Lightformer form="rect" intensity={1.5} color="#ffffff" position={[0, 5, -3]} scale={[10, 2, 1]} rotation-x={Math.PI / 2} />
      <Lightformer form="ring" intensity={2} color="#ff2bd6" position={[0, 1, 6]} scale={3} />
    </Environment>
  );
}
