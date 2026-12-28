import React, { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Clean, balanced 3D Parallax portrait cutout of Milan Raj positioned
 * neatly on the right side of the Hero with ample headroom below the navbar,
 * subtle studio halo glow, soft bottom fade, and smooth cursor depth tilt.
 */
export default function CharacterModel({ mousePosition, isLight = false }) {
  const groupRef = useRef();
  const haloRef = useRef();

  const texture = useLoader(THREE.TextureLoader, '/milan-sticker-cutout.png');

  if (texture) {
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
  }

  // Smooth vertical alpha fade texture so waist edge melts seamlessly into the hero background
  const fadeTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 4;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, '#000000');
    grad.addColorStop(1, '#ffffff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 4, 128);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    const mx = mousePosition?.x ?? pointer.x;
    const my = mousePosition?.y ?? pointer.y;

    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 1.35) * 0.032;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mx * 0.2,
        0.055
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -my * 0.08,
        0.055
      );
    }

    if (haloRef.current) {
      const s = 1 + Math.sin(t * 1.8) * 0.035;
      haloRef.current.scale.set(s, s, 1);
    }
  });

  // Clean portrait height keeping generous clearance below the top navbar
  const height = 2.02;
  const width = height * (690 / 906);

  return (
    <group position={[0.92, -0.34, 0]}>
      <group ref={groupRef}>
        {/* Subtle studio crimson rim halo behind shoulders */}
        <mesh ref={haloRef} position={[0, 0.08, -0.18]}>
          <circleGeometry args={[1.05, 64]} />
          <meshBasicMaterial
            color="#dc2626"
            transparent
            opacity={isLight ? 0.1 : 0.18}
            depthWrite={false}
          />
        </mesh>

        {/* Crisp thin concentric outer studio ring */}
        <mesh position={[0, 0.08, -0.16]}>
          <ringGeometry args={[1.04, 1.056, 80]} />
          <meshBasicMaterial
            color={isLight ? '#0a0a0a' : '#ef4444'}
            transparent
            opacity={isLight ? 0.2 : 0.42}
            depthWrite={false}
          />
        </mesh>

        {/* Clean Transparent Red-Outlined Portrait Cutout */}
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial
            map={texture}
            transparent
            alphaTest={0.05}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>

        {/* Smooth vertical gradient fade so waist melts cleanly into background */}
        <mesh position={[0, -height / 2 + 0.16, 0.03]}>
          <planeGeometry args={[width * 1.15, 0.44]} />
          <meshBasicMaterial
            color={isLight ? '#fafafa' : '#050505'}
            alphaMap={fadeTexture}
            transparent
            opacity={1}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}
