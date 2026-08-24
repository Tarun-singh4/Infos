import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

function RotatingShape() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.15;
    meshRef.current.rotation.y += delta * 0.2;

    const targetX = (state.pointer.y * Math.PI) / 8;
    const targetY = (state.pointer.x * Math.PI) / 8;
    meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.02;
    meshRef.current.rotation.y += (targetY - meshRef.current.rotation.y) * 0.02;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.4, 0]} />
      <meshBasicMaterial color="#f2f2f2" wireframe />
    </mesh>
  );
}

export function ProjectCenterpiece() {
  return (
    <div className="w-full aspect-video border border-base-surface" aria-hidden="true">
      <Suspense fallback={<div className="w-full h-full bg-base-surface" />}>
        <Canvas camera={{ position: [0, 0, 4], fov: 50 }} gl={{ antialias: true }}>
          <RotatingShape />
        </Canvas>
      </Suspense>
    </div>
  );
}