"use client";

import Image from "next/image";

/**
 * WebGLFallback — drop-in replacement for any Three.js canvas.
 * Renders a static dark space image with a CSS star animation overlay.
 * Used when WebGL is unavailable or as a loading placeholder.
 */
export default function WebGLFallback() {
  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#0a0a0f]"
      aria-hidden="true"
    >
      {/* Static fallback image — use SVG space background.
          NOTE: Replace /images/webgl-fallback.svg with a real dark space JPEG
          (/images/webgl-fallback.jpg) for production use. */}
      <Image
        src="/images/webgl-fallback.svg"
        alt=""
        fill
        className="object-cover opacity-60"
        priority={false}
        unoptimized
      />

      {/* CSS star animation overlay — three layers at different speeds */}
      <div className="absolute inset-0">
        <div className="webgl-fallback-stars webgl-fallback-stars--slow" />
        <div className="webgl-fallback-stars webgl-fallback-stars--medium" />
        <div className="webgl-fallback-stars webgl-fallback-stars--fast" />
      </div>

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-transparent to-black/60 pointer-events-none" />
    </div>
  );
}
