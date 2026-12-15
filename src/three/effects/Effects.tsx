"use client";

import { Bloom, ChromaticAberration, DepthOfField, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { Vector2 } from "three";
import type { Tier } from "@/lib/experience-store";

const CA_OFFSET = new Vector2(0.0007, 0.0005);

/**
 * Post-processing stack. High tier: bloom + depth of field + chromatic
 * aberration + grain + vignette. Low tier: bloom + vignette only.
 */
export function Effects({ tier, dof = false, bloom = 1.1 }: { tier: Tier; dof?: boolean; bloom?: number }) {
  if (tier === "low") {
    return (
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={bloom * 0.8} luminanceThreshold={0.85} luminanceSmoothing={0.2} />
        <Vignette darkness={0.65} offset={0.25} />
      </EffectComposer>
    );
  }
  if (dof) {
    return (
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={bloom} luminanceThreshold={0.8} luminanceSmoothing={0.25} radius={0.75} />
        <DepthOfField focusDistance={0.012} focalLength={0.06} bokehScale={2.2} />
        <ChromaticAberration offset={CA_OFFSET} radialModulation={false} modulationOffset={0} />
        <Noise opacity={0.035} blendFunction={BlendFunction.OVERLAY} />
        <Vignette darkness={0.7} offset={0.2} />
      </EffectComposer>
    );
  }
  return (
    <EffectComposer multisampling={0}>
      <Bloom mipmapBlur intensity={bloom} luminanceThreshold={0.8} luminanceSmoothing={0.25} radius={0.75} />
      <ChromaticAberration offset={CA_OFFSET} radialModulation={false} modulationOffset={0} />
      <Noise opacity={0.035} blendFunction={BlendFunction.OVERLAY} />
      <Vignette darkness={0.7} offset={0.2} />
    </EffectComposer>
  );
}
