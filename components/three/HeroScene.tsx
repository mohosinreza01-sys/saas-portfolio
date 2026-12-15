
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function CoreObject() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.y += delta * 0.18;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.35, 5]} />

        <MeshDistortMaterial
          color="#176BFF"
          emissive="#073AAB"
          emissiveIntensity={0.7}
          roughness={0.18}
          metalness={0.8}
          distort={0.28}
          speed={1.8}
        />
      </mesh>
    </Float>
  );
}

function OrbitRings() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    groupRef.current.rotation.y += delta * 0.12;
    groupRef.current.rotation.z += delta * 0.08;
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[1.1, 0.3, 0.4]}>
        <torusGeometry args={[2.05, 0.009, 16, 180]} />
        <meshBasicMaterial color="#4388FF" transparent opacity={0.8} />
      </mesh>

      <mesh rotation={[0.3, 1.2, 0.8]}>
        <torusGeometry args={[2.3, 0.006, 16, 180]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.3} />
      </mesh>

      <mesh rotation={[1.8, 0.2, 1.1]}>
        <torusGeometry args={[1.8, 0.008, 16, 180]} />
        <meshBasicMaterial color="#176BFF" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

function FloatingObjects() {
  return (
    <>
      <Float speed={2} floatIntensity={1.2} rotationIntensity={1}>
        <mesh position={[2.1, 1.3, -0.5]} scale={0.16}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#6EA5FF"
            emissive="#1458D5"
            emissiveIntensity={1}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float speed={1.7} floatIntensity={1} rotationIntensity={1}>
        <mesh position={[-2, -1.4, 0.2]} scale={0.12}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#246BFF"
            emissiveIntensity={0.6}
            metalness={0.7}
          />
        </mesh>
      </Float>

      <Float speed={2.5} floatIntensity={1}>
        <mesh position={[1.9, -1.3, 0]} scale={0.1}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color="#347EFF"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Float>
    </>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.8} />

      <pointLight
        position={[4, 4, 4]}
        intensity={35}
        color="#367BFF"
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={15}
        color="#1648C8"
      />

      <CoreObject />
      <OrbitRings />
      <FloatingObjects />

      <Sparkles
        count={70}
        scale={7}
        size={2}
        speed={0.3}
        opacity={0.5}
        color="#8AB7FF"
      />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}
