"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WebGLErrorBoundary } from "./ErrorBoundary";
import WebGLFallback from "./WebGLFallback";

// ─── Star Field ──────────────────────────────────────────────────────────────

function StarField() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 2000;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] = (Math.random() - 0.5) * 40;
      arr[i3 + 1] = (Math.random() - 0.5) * 40;
      arr[i3 + 2] = (Math.random() - 0.5) * 40;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={2000}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#00f5ff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// ─── Planet ──────────────────────────────────────────────────────────────────

interface PlanetProps {
  orbitRadius: number;
  orbitSpeed: number;
  orbitOffset: number; // initial angle offset in radians
  size: number;
  color: string;
  emissiveColor: string;
  emissiveIntensity: number;
}

function Planet({
  orbitRadius,
  orbitSpeed,
  orbitOffset,
  size,
  color,
  emissiveColor,
  emissiveIntensity,
}: PlanetProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime() * orbitSpeed + orbitOffset;
      meshRef.current.position.x = Math.cos(t) * orbitRadius;
      meshRef.current.position.z = Math.sin(t) * orbitRadius;
      // Slow self-rotation
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={emissiveColor}
        emissiveIntensity={emissiveIntensity}
        roughness={0.7}
        metalness={0.1}
      />
    </mesh>
  );
}

// ─── Space Station ───────────────────────────────────────────────────────────

function SpaceStation() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.15;
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.1) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central hub — box */}
      <mesh>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial
          color="#1a1a3e"
          emissive="#00f5ff"
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Solar panel arm — left */}
      <mesh position={[-0.7, 0, 0]}>
        <boxGeometry args={[0.6, 0.05, 0.3]} />
        <meshStandardMaterial
          color="#0a0a2e"
          emissive="#00f5ff"
          emissiveIntensity={0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Solar panel arm — right */}
      <mesh position={[0.7, 0, 0]}>
        <boxGeometry args={[0.6, 0.05, 0.3]} />
        <meshStandardMaterial
          color="#0a0a2e"
          emissive="#00f5ff"
          emissiveIntensity={0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Rotating ring — cylinder (torus-like) */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.55, 0.04, 8, 32]} />
        <meshStandardMaterial
          color="#2a2a5e"
          emissive="#ff00ff"
          emissiveIntensity={0.4}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Antenna — cylinder */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.3, 8]} />
        <meshStandardMaterial
          color="#00f5ff"
          emissive="#00f5ff"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

// ─── Scene Inner ─────────────────────────────────────────────────────────────

function SpaceStationSceneInner() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.2} color="#0a0a2e" />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#00f5ff" />
      <pointLight position={[-5, -3, -5]} intensity={0.8} color="#ff00ff" />
      <pointLight position={[0, 0, 8]} intensity={0.5} color="#ffffff" />

      {/* Star field */}
      <StarField />

      {/* Space station at center */}
      <SpaceStation />

      {/* Orbiting planets */}
      <Planet
        orbitRadius={2.5}
        orbitSpeed={0.12}
        orbitOffset={0}
        size={0.25}
        color="#1a3a5e"
        emissiveColor="#00f5ff"
        emissiveIntensity={0.4}
      />
      <Planet
        orbitRadius={3.8}
        orbitSpeed={0.07}
        orbitOffset={Math.PI / 3}
        size={0.4}
        color="#3a1a5e"
        emissiveColor="#ff00ff"
        emissiveIntensity={0.35}
      />
      <Planet
        orbitRadius={5.2}
        orbitSpeed={0.04}
        orbitOffset={Math.PI}
        size={0.55}
        color="#2a3a1e"
        emissiveColor="#ffb300"
        emissiveIntensity={0.3}
      />
      <Planet
        orbitRadius={1.5}
        orbitSpeed={0.25}
        orbitOffset={Math.PI / 2}
        size={0.12}
        color="#5e3a1a"
        emissiveColor="#ff6600"
        emissiveIntensity={0.5}
      />
    </>
  );
}

// ─── Public Component ────────────────────────────────────────────────────────

/**
 * SpaceStationScene — Three.js canvas with a geometric space station,
 * 4 orbiting planets with emissive glow, and a 2000-point star field.
 *
 * Wrapped in a WebGLErrorBoundary so any WebGL failure gracefully falls back
 * to the static WebGLFallback component.
 */
export default function SpaceStationScene() {
  return (
    <WebGLErrorBoundary fallback={<WebGLFallback />}>
      <div className="w-full h-full" aria-hidden="true">
        <Canvas
          camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 100 }}
          gl={{ antialias: true, alpha: false }}
          dpr={[1, 1.5]}
          style={{ background: "#0a0a0f" }}
        >
          <SpaceStationSceneInner />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
