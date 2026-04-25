/**
 * Three.js component exports with next/dynamic lazy loading.
 *
 * Both scene components are loaded client-side only (ssr: false) to avoid
 * SSR issues with WebGL APIs. WebGLFallback is used as the loading state.
 */

import dynamic from "next/dynamic";
import WebGLFallback from "./WebGLFallback";

// Re-export the fallback for direct use
export { default as WebGLFallback } from "./WebGLFallback";
export { WebGLErrorBoundary } from "./ErrorBoundary";

/**
 * Lazy-loaded BlackHoleScene — gravitational lensing shader + star particles.
 * Loaded client-side only; shows WebGLFallback while loading.
 */
export const BlackHoleScene = dynamic(
  () => import("@/components/three/BlackHoleScene"),
  {
    ssr: false,
    loading: () => <WebGLFallback />,
  }
);

/**
 * Lazy-loaded SpaceStationScene — orbiting planets, star field, space station.
 * Loaded client-side only; shows a dark placeholder while loading.
 */
export const SpaceStationScene = dynamic(
  () => import("@/components/three/SpaceStationScene"),
  {
    ssr: false,
    loading: () => <div className="h-full bg-black/50" />,
  }
);
