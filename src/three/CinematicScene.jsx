import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import CharacterModel from './CharacterModel.jsx';
import { usePortfolio } from '../context/PortfolioContext.jsx';

function VolumetricLightBeam({ isLight }) {
  const beamRef = useRef();

  useFrame(({ clock }) => {
    if (beamRef.current) {
      const base = isLight ? 0.06 : 0.045;
      beamRef.current.material.opacity = base + Math.sin(clock.getElapsedTime() * 1.2) * 0.012;
    }
  });

  return (
    <mesh ref={beamRef} position={[0, 2.8, -1.2]} rotation={[0.08, 0, 0]}>
      <coneGeometry args={[3.2, 7.5, 48, 1, true]} />
      <meshBasicMaterial
        color={isLight ? '#dc2626' : '#fee2e2'}
        transparent
        opacity={isLight ? 0.06 : 0.045}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

function FloatingTechOrbs({ isLight }) {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Float speed={2} rotationIntensity={0.8} floatIntensity={0.5}>
        <mesh position={[-2.2, 0.8, -0.6]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial
            color={isLight ? '#0a0a0a' : '#ffffff'}
            emissive="#dc2626"
            emissiveIntensity={isLight ? 0.35 : 0.65}
            roughness={0.2}
            metalness={0.85}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={1} floatIntensity={0.6}>
        <mesh position={[2.2, 0.9, -0.4]}>
          <torusGeometry args={[0.24, 0.08, 16, 32]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#991b1b"
            emissiveIntensity={isLight ? 0.45 : 0.85}
            roughness={0.12}
            metalness={0.9}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.9} floatIntensity={0.4}>
        <mesh position={[-1.8, -0.9, 0.5]}>
          <icosahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color={isLight ? '#b91c1c' : '#ef4444'}
            emissive={isLight ? '#7f1d1d' : '#b91c1c'}
            emissiveIntensity={isLight ? 0.35 : 0.7}
            roughness={0.25}
            metalness={0.75}
          />
        </mesh>
      </Float>

      <Float speed={2.2} rotationIntensity={0.7} floatIntensity={0.5}>
        <mesh position={[1.9, -0.85, 0.6]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color={isLight ? '#27272a' : '#f4f4f5'}
            emissive={isLight ? '#dc2626' : '#7f1d1d'}
            emissiveIntensity={isLight ? 0.3 : 0.55}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>
      </Float>
    </group>
  );
}

function CameraController({ mousePosition }) {
  useFrame(({ camera }) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0.1 + mousePosition.x * 0.45, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.05 + mousePosition.y * 0.22, 0.035);
    camera.lookAt(0.15, -0.1, 0);
  });
  return null;
}

export default function CinematicScene() {
  const { theme } = usePortfolio();
  const isLight = theme === 'light';
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="scene-wrap" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.2, 5.2], fov: 38 }}
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <CameraController mousePosition={mousePosition} />

          {/* Theme-aware studio lighting */}
          <ambientLight intensity={isLight ? 1.15 : 0.8} color="#ffffff" />

          <spotLight
            position={[0, 6, 3.2]}
            angle={0.52}
            penumbra={0.85}
            intensity={isLight ? 80 : 110}
            color={isLight ? '#ffffff' : '#fff5f5'}
            castShadow
          />

          <pointLight
            position={[-3.2, 0.4, 2.2]}
            intensity={isLight ? 18 : 26}
            color="#dc2626"
            distance={8}
          />

          <pointLight
            position={[3.2, -0.2, 1.8]}
            intensity={isLight ? 14 : 20}
            color={isLight ? '#0a0a0a' : '#ffffff'}
            distance={8}
          />

          <pointLight
            position={[0, -2, 2]}
            intensity={isLight ? 7 : 10}
            color="#991b1b"
          />

          <VolumetricLightBeam isLight={isLight} />

          {!isLight && (
            <Stars radius={42} depth={25} count={1200} factor={2.5} saturation={0} fade speed={0.4} />
          )}

          <Sparkles
            count={isLight ? 55 : 95}
            scale={[9, 6, 4]}
            size={isLight ? 2.1 : 1.6}
            speed={0.3}
            opacity={isLight ? 0.55 : 0.5}
            color={isLight ? '#dc2626' : '#f87171'}
          />

          <FloatingTechOrbs isLight={isLight} />

          <Float speed={1.3} rotationIntensity={0.03} floatIntensity={0.16}>
            <CharacterModel mousePosition={mousePosition} isLight={isLight} />
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
}
