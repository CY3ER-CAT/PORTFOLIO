"use client";

import dynamic from "next/dynamic";

/**
 * Each WebGL scene is its own client-only chunk, fetched only when SceneGate
 * decides to mount it (near viewport + WebGL2 available + 3D enabled).
 */
const Loading = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <span className="label-mono animate-pulse text-faint">rendering…</span>
  </div>
);

export const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: Loading });
export const AvatarScene = dynamic(() => import("./AvatarScene"), { ssr: false, loading: Loading });
export const TechSphereScene = dynamic(() => import("./TechSphereScene"), { ssr: false, loading: Loading });
export const GlobeScene = dynamic(() => import("./GlobeScene"), { ssr: false, loading: Loading });
