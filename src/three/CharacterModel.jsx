import React, { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Photorealistic 3D Parallax Milan Raj cutout with dynamic 3D depth,
 * lighting interaction, mouse-reactive tilt, and ground shadows.
 */
export default function CharacterModel({ mousePosition, isLight = false }) {
  const meshRef = useRef();
  const shadowRef = useRef();

  // Load high-res cutout texture of Milan
  const texture = useLoader(THREE.TextureLoader, '/milan-3d-avatar-exact.png');

  if (texture) {
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
  }

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    const mx = mousePosition?.x ?? pointer.x;
    const my = mousePosition?.y ?? pointer.y;

    if (meshRef.current) {
      // Gentle natural breathing / floating motion
      meshRef.current.position.y = 0.05 + Math.sin(t * 1.6) * 0.03;
      meshRef.current.position.x = 0.05 + Math.sin(t * 0.8) * 0.015;

      // Realistic 3D tilt towards cursor position
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        mx * 0.28,
        0.06
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        -my * 0.12,
        0.06
      );
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        -mx * 0.03,
        0.05
      );
    }

    if (shadowRef.current) {
      const s = 1.0 + Math.sin(t * 1.6) * 0.05;
      shadowRef.current.scale.set(1.4 * s, 0.45 * s, 1);
    }
  });

  // Aspect ratio based on original image dimensions (width: 445, height: 1438 -> h/w ~ 3.23)
  const planeWidth = 1.08;
  const planeHeight = planeWidth * (1438 / 445); // ~ 3.49 units

  return (
    <group position={[0.05, -0.15, 0]}>
      {/* 3D Realistic Character Cutout with Parallax */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <planeGeometry args={[planeWidth, planeHeight, 32, 32]} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.05}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>

      {/* Ground Contact Shadow */}
      <mesh
        ref={shadowRef}
        position={[0, -1.72, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[1.35, 0.48]} />
        <meshBasicMaterial
          color="#000000"
          transparent
          opacity={isLight ? 0.2 : 0.7}
        />
      </mesh>

      {/* Cyber Neon Ground Pedestal Rings */}
      <mesh position={[0, -1.73, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.55, 0.59, 64]} />
        <meshBasicMaterial color="#dc2626" transparent opacity={isLight ? 0.65 : 0.45} />
      </mesh>
      <mesh position={[0, -1.73, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.82, 0.86, 64]} />
        <meshBasicMaterial color={isLight ? '#0a0a0a' : '#ffffff'} transparent opacity={isLight ? 0.28 : 0.35} />
      </mesh>
    </group>
  );
}
