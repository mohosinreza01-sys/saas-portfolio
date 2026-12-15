
"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  ContactShadows,
  RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";

function GlassObjects() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ pointer }, delta) => {
    if (!group.current) return;

    const targetX = pointer.y * 0.16;
    const targetY = pointer.x * 0.25;

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      3,
      delta
    );

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      3,
      delta
    );
  });

  return (
    <group ref={group}>
      {/* Main glass object */}
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.2}>
        <mesh position={[0, 0, 0]} rotation={[0.3, 0.4, -0.15]}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshPhysicalMaterial
            color="#DCE5F0"
            metalness={0.05}
            roughness={0.06}
            transmission={1}
            thickness={1.5}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.05}
            envMapIntensity={1.5}
          />
        </mesh>
      </Float>

      {/* Glass cube */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.35}>
        <RoundedBox
          args={[0.72, 0.72, 0.72]}
          radius={0.12}
          smoothness={8}
          position={[1.25, 0.85, 0.1]}
          rotation={[0.4, 0.6, 0.2]}
        >
          <meshPhysicalMaterial
            color="#E5E9F0"
            metalness={0.08}
            roughness={0.08}
            transmission={1}
            thickness={0.9}
            ior={1.4}
            clearcoat={1}
          />
        </RoundedBox>
      </Float>

      {/* Small glass sphere */}
      <Float speed={1.3} floatIntensity={0.3}>
        <mesh position={[-1.25, -0.85, 0.4]}>
          <sphereGeometry args={[0.34, 48, 48]} />
          <meshPhysicalMaterial
            color="#B9C8DA"
            metalness={0.1}
            roughness={0.04}
            transmission={1}
            thickness={1}
            ior={1.5}
            clearcoat={1}
          />
        </mesh>
      </Float>

      {/* Polished metal ring */}
      <Float speed={0.8} rotationIntensity={0.15}>
        <mesh
          position={[-1.15, 0.9, -0.5]}
          rotation={[1.1, 0.4, 0.6]}
        >
          <torusGeometry args={[0.52, 0.025, 24, 100]} />
          <meshStandardMaterial
            color="#B8B8B2"
            metalness={0.95}
            roughness={0.2}
          />
        </mesh>
      </Float>

      {/* Thin orbit ring */}
      <mesh rotation={[0.9, 0.3, 0.4]}>
        <torusGeometry args={[1.8, 0.006, 12, 160]} />
        <meshStandardMaterial
          color="#A9B5C5"
          metalness={0.8}
          roughness={0.3}
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.7} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={2.5}
        color="#FFFFFF"
      />

      <pointLight
        position={[-4, 1, 3]}
        intensity={18}
        color="#A9C5FF"
      />

      <pointLight
        position={[3, -3, -2]}
        intensity={12}
        color="#D6D0C3"
      />

      <GlassObjects />

      <Environment preset="studio" />

      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.22}
        scale={6}
        blur={2.5}
        far={4}
      />
    </>
  );
}

export default function GlassScene() {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
