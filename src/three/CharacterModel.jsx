import React, { useRef, useMemo } from 'react';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Clean, balanced 3D Parallax portrait cutout of Milan Raj positioned
 * neatly on the right side of the Hero with ample headroom below the navbar,
 * subtle studio halo glow, soft bottom fade, and smooth cursor depth tilt.
 */
export default function CharacterModel({ mousePosition, isLight = false }) {
  const groupRef = useRef();
  const haloRef = useRef();
  const { viewport } = useThree();
  const isMobile = viewport.width < 3.8;
  const isTablet = viewport.width >= 3.8 && viewport.width < 5.2;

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

  // Responsive portrait size & placement matching the exact 948x987 blazer cutout ratio
  const height = isMobile ? 1.56 : isTablet ? 1.86 : 2.04;
  const width = height * (948 / 987);
  const posX = isMobile ? 0 : isTablet ? 0.55 : 0.92;
  const posY = isMobile ? 0.34 : isTablet ? -0.18 : -0.34;

  return (
    <group position={[posX, posY, isMobile ? -0.6 : 0]}>
      <group ref={groupRef}>
        {/* Subtle studio crimson rim halo behind shoulders */}
        <mesh ref={haloRef} position={[0, 0.08, -0.18]}>
          <circleGeometry args={[1.05, 64]} />
          <meshBasicMaterial
            color={isLight ? '#7f1d1d' : '#C9A45C'}
            transparent
            opacity={isLight ? (isMobile ? 0.08 : 0.1) : (isMobile ? 0.11 : 0.16)}
            depthWrite={false}
          />
        </mesh>

        {/* Crisp thin concentric outer studio ring */}
        <mesh position={[0, 0.08, -0.16]}>
          <ringGeometry args={[1.04, 1.058, 96]} />
          <meshBasicMaterial
            color={isLight ? '#161618' : '#C9A45C'}
            transparent
            opacity={isLight ? 0.2 : 0.55}
            depthWrite={false}
          />
        </mesh>

        {/* Clean Transparent Red-Outlined Portrait Cutout */}
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial
            map={texture}
            transparent
            opacity={isMobile ? 0.35 : 1}
            alphaTest={0.05}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>

        {/* Smooth vertical gradient fade so waist melts cleanly into background */}
        <mesh position={[0, -height / 2 + 0.16, 0.03]}>
          <planeGeometry args={[width * 1.15, 0.44]} />
          <meshBasicMaterial
            color={isLight ? '#f4f1ec' : '#08090B'}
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
