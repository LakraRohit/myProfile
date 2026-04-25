"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import { WebGLErrorBoundary } from "./ErrorBoundary";
import WebGLFallback from "./WebGLFallback";

// ─── GLSL Shaders ────────────────────────────────────────────────────────────

const vertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 center = vec2(0.5, 0.5);
    vec2 delta = vUv - center;
    float dist = length(delta);

    // Gravitational lensing distortion
    float lensStrength = 0.15 / (dist + 0.01);
    vec2 lensedUv = vUv + normalize(delta) * lensStrength * 0.05;

    // Accretion disk glow
    float diskRadius = 0.18;
    float diskWidth = 0.06;
    float diskMask = smoothstep(diskRadius - diskWidth, diskRadius, dist)
                   * (1.0 - smoothstep(diskRadius, diskRadius + diskWidth, dist));

    // Animated rotation: rotate the disk mask over time
    float angle = atan(delta.y, delta.x) + uTime * 0.3;
    float rotationVariance = sin(angle * 6.0) * 0.5 + 0.5;
    diskMask *= (0.7 + 0.3 * rotationVariance);

    // Color: cyan inner → magenta outer
    vec3 diskColor = mix(vec3(0.0, 0.96, 1.0), vec3(1.0, 0.0, 1.0), dist / diskRadius);

    // Add amber hot-spot at the inner edge
    vec3 hotColor = mix(vec3(1.0, 0.7, 0.0), diskColor, smoothstep(0.10, 0.16, dist));
    diskColor = hotColor;

    // Event horizon: pure black circle at center
    float horizon = 1.0 - smoothstep(0.08, 0.10, dist);

    // Background: deep space gradient
    vec3 bgColor = mix(vec3(0.02, 0.02, 0.08), vec3(0.0, 0.0, 0.0), dist * 1.5);

    // Lensed background distortion (subtle warping around the black hole)
    float warpStrength = 0.04 / (dist * dist + 0.01);
    vec2 warpedUv = lensedUv + normalize(delta) * warpStrength * 0.01;
    float bgWarp = length(warpedUv - center);
    bgColor = mix(bgColor, vec3(0.0, 0.05, 0.1), smoothstep(0.3, 0.0, bgWarp));

    vec3 finalColor = bgColor + diskColor * diskMask * 2.5;
    finalColor = mix(finalColor, vec3(0.0), horizon);

    // Outer glow halo
    float halo = smoothstep(0.35, 0.10, dist) * 0.15;
    finalColor += vec3(0.0, 0.3, 0.5) * halo;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

// ─── Black Hole Mesh ─────────────────────────────────────────────────────────

function BlackHoleMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      {/* Large plane to fill the canvas */}
      <planeGeometry args={[10, 10, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

// ─── Star Particle System ────────────────────────────────────────────────────

function StarParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, count } = useMemo(() => {
    const count = 1500;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Distribute stars in a sphere around the scene, avoiding the center
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.5 + Math.random() * 4;

      positions[i3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = -1 - Math.random() * 3; // behind the plane
    }

    return { positions, count };
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      // Slow drift rotation
      pointsRef.current.rotation.z = clock.getElapsedTime() * 0.02;
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#00f5ff"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

// ─── Scene Inner ─────────────────────────────────────────────────────────────

function BlackHoleSceneInner() {
  return (
    <>
      <BlackHoleMesh />
      <StarParticles />
    </>
  );
}

// ─── Public Component ────────────────────────────────────────────────────────

export interface BlackHoleSceneProps {
  scrollProgress?: MotionValue<number>;
}

/**
 * BlackHoleScene — full-screen Three.js canvas with a gravitational lensing
 * shader, accretion disk, event horizon, and a star particle system.
 *
 * Wrapped in a WebGLErrorBoundary so any WebGL failure gracefully falls back
 * to the static WebGLFallback component.
 */
export default function BlackHoleScene(_props: BlackHoleSceneProps) {
  return (
    <WebGLErrorBoundary fallback={<WebGLFallback />}>
      <div className="w-full h-full" aria-hidden="true">
        <Canvas
          camera={{ fov: 75, position: [0, 0, 5], near: 0.1, far: 100 }}
          gl={{ antialias: false, alpha: false }}
          dpr={[1, 1.5]}
          style={{ background: "#0a0a0f" }}
        >
          <BlackHoleSceneInner />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
