
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, MeshTransmissionMaterial, PerspectiveCamera, Torus, Dodecahedron, Box } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = ({ position, color, speed, size, type }: { 
  position: [number, number, number], 
  color: string, 
  speed: number, 
  size: number,
  type: 'octa' | 'torus' | 'dodeca' | 'box'
}) => {
  return (
    <Float 
      speed={speed * 2} 
      rotationIntensity={2} 
      floatIntensity={2} 
      position={position}
    >
      <mesh>
        {type === 'octa' && <octahedronGeometry args={[size, 0]} />}
        {type === 'torus' && <torusGeometry args={[size, size * 0.4, 16, 32]} />}
        {type === 'dodeca' && <dodecahedronGeometry args={[size, 0]} />}
        {type === 'box' && <boxGeometry args={[size, size, size]} />}
        
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={1}
          chromaticAberration={0.05}
          anisotropy={0.1}
          distortion={0.3}
          distortionScale={0.5}
          temporalDistortion={0.1}
          transmission={0.9}
          color={color}
          opacity={0.5}
          transparent
        />
      </mesh>
    </Float>
  );
};

const CoreBlob = () => {
  return (
    <Float speed={3} rotationIntensity={1} floatIntensity={2}>
      <Sphere args={[2, 64, 64]} position={[0, 0, -5]}>
        <MeshDistortMaterial
          color="#3b82f6"
          speed={2}
          distort={0.4}
          radius={1}
          transmission={0.8}
          thickness={2}
        />
      </Sphere>
    </Float>
  );
};

const Scene = () => {
  const shapes = useMemo(() => {
    return [
      { position: [-8, 4, -12], color: "#3b82f6", speed: 1.2, size: 1.0, type: 'octa' },
      { position: [8, -5, -10], color: "#6366f1", speed: 0.9, size: 1.2, type: 'torus' },
      { position: [-6, -6, -15], color: "#06b6d4", speed: 1.4, size: 0.7, type: 'dodeca' },
      { position: [7, 6, -18], color: "#818cf8", speed: 1.1, size: 1.1, type: 'box' },
      { position: [2, -10, -20], color: "#2563eb", speed: 0.8, size: 1.8, type: 'octa' },
      { position: [-12, 0, -25], color: "#38bdf8", speed: 1.0, size: 2.5, type: 'torus' },
    ] as const;
  }, []);

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[10, 10, 10]} intensity={2} />
      <pointLight position={[-10, -10, -10]} color="#6366f1" intensity={1.5} />
      <spotLight position={[0, 5, 10]} angle={0.15} penumbra={1} intensity={2} />
      
      <CoreBlob />
      
      {shapes.map((s, i) => (
        <FloatingShape key={i} {...s} />
      ))}
      
      <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={50} />
    </>
  );
};

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-slate-50 dark:bg-slate-950">
      <div className="absolute inset-0 z-0">
        <Canvas dpr={[1, 2]}>
          <Scene />
        </Canvas>
      </div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" 
        style={{ backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', backgroundSize: '60px 60px' }} 
      />
      
      {/* Depth Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/20 dark:via-slate-950/20 to-slate-50 dark:to-slate-950" />
    </div>
  );
};

export default Background;
