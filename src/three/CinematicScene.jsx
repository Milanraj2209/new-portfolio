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
        color={isLight ? '#7f1d1d' : '#DFBE7B'}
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
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[0.92, 0.05, -1.6]}>
      <Float speed={2} rotationIntensity={0.7} floatIntensity={0.4}>
        <mesh position={[-2.1, 0.9, -0.4]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial
            color={isLight ? '#161618' : '#EAE7DF'}
            emissive={isLight ? '#7f1d1d' : '#C9A45C'}
            emissiveIntensity={isLight ? 0.35 : 0.5}
            roughness={0.18}
            metalness={0.92}
            wireframe
          />
        </mesh>
      </Float>

      {/* Elegant brushed-gold metallic astrolabe torus knot */}
      <Float speed={1.9} rotationIntensity={0.65} floatIntensity={0.4}>
        <mesh position={[2.0, 0.72, -0.55]}>
          <torusKnotGeometry args={[0.17, 0.042, 96, 16, 2, 3]} />
          <meshStandardMaterial
            color={isLight ? '#7f1d1d' : '#C9A45C'}
            emissive={isLight ? '#5c1414' : '#6E521D'}
            emissiveIntensity={isLight ? 0.38 : 0.55}
            roughness={0.16}
            metalness={0.96}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={0.35}>
        <mesh position={[1.7, -0.95, -0.3]}>
          <icosahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial
            color={isLight ? '#6b1717' : '#DFBE7B'}
            emissive={isLight ? '#4c1010' : '#8A6B2F'}
            emissiveIntensity={isLight ? 0.35 : 0.52}
            roughness={0.18}
            metalness={0.94}
          />
        </mesh>
      </Float>

      {/* Subtle angled metallic gold orbital ring framing hero composition */}
      {!isLight && (
        <mesh position={[0.0, 0.08, -0.4]} rotation={[1.15, 0.25, -0.22]}>
          <torusGeometry args={[1.65, 0.008, 12, 120]} />
          <meshStandardMaterial
            color="#C9A45C"
            emissive="#8A6B2F"
            emissiveIntensity={0.4}
            roughness={0.15}
            metalness={0.98}
            transparent
            opacity={0.52}
          />
        </mesh>
      )}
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
            intensity={isLight ? 18 : 28}
            color={isLight ? '#7f1d1d' : '#C9A45C'}
            distance={8}
          />

          <pointLight
            position={[3.2, -0.2, 1.8]}
            intensity={isLight ? 14 : 22}
            color={isLight ? '#161618' : '#EAE7DF'}
            distance={8}
          />

          <pointLight
            position={[0, -2, 2]}
            intensity={isLight ? 7 : 12}
            color={isLight ? '#6b1717' : '#8A6B2F'}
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
            color={isLight ? '#7f1d1d' : '#DFBE7B'}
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
