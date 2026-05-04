import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, OrbitControls, PerspectiveCamera, Text3D, Center } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function HospitalLogo3D() {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime()) * 0.5;
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 2) * 0.2;
    }
  });

  return (
    <group ref={meshRef}>
      {/* 3D Medical Cross with Glossy Material */}
      <mesh>
        <boxGeometry args={[1, 3, 0.8]} />
        <meshStandardMaterial color="#10b981" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[1, 3, 0.8]} />
        <meshStandardMaterial color="#10b981" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Outer Glow Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.05, 16, 100]} />
        <meshBasicMaterial color="#34d399" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function FloatingShape({ color, position, speed = 1 }: { color: string; position: [number, number, number]; speed?: number }) {
  return (
    <Float speed={speed} rotationIntensity={1.5} floatIntensity={2}>
      <Sphere args={[0.5, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          speed={speed}
          distort={0.4}
          radius={0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </Sphere>
    </Float>
  );
}

export default function ThreeScene() {
  return (
    <div className="w-full h-full min-h-[500px]">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 7]} />
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#10b981" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#34d399" />
        
        <HospitalLogo3D />
        
        <FloatingShape color="#34d399" position={[-4, 2, -2]} speed={2} />
        <FloatingShape color="#10b981" position={[4, -2, -1]} speed={1.5} />
        <FloatingShape color="#059669" position={[-5, -1, 2]} speed={2.5} />
        
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.3} />
      </Canvas>
    </div>
  );
}
