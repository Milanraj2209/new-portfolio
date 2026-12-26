import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!media.matches || reduceMotion.matches) return;

    setEnabled(true);
    let rafId = null;
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;

    const dotEl = () => document.getElementById('custom-cursor-dot');
    const ringEl = () => document.getElementById('custom-cursor-ring');

    const updateClasses = () => {
      const ring = ringEl();
      const dot = dotEl();
      if (!ring || !dot) return;
      ring.classList.toggle('is-visible', isVisible);
      dot.classList.toggle('is-visible', isVisible);
      ring.classList.toggle('is-hovering', isHovering);
      ring.classList.toggle('is-pressed', isPressed);
    };

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        updateClasses();
      }
      const interactive = e.target?.closest?.(
        'a, button, input, textarea, select, [role="button"], .skill-card-3d, .cinematic-project-card'
      );
      const nextHover = Boolean(interactive);
      if (nextHover !== isHovering) {
        isHovering = nextHover;
        updateClasses();
      }
      const dot = dotEl();
      if (dot) {
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const handleLeave = () => {
      isVisible = false;
      updateClasses();
    };

    const handleDown = () => {
      isPressed = true;
      updateClasses();
    };

    const handleUp = () => {
      isPressed = false;
      updateClasses();
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      const ring = ringEl();
      if (ring) {
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    document.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    document.addEventListener('pointerdown', handleDown);
    document.addEventListener('pointerup', handleUp);
    rafId = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      document.removeEventListener('pointerdown', handleDown);
      document.removeEventListener('pointerup', handleUp);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div id="custom-cursor-ring" className="custom-cursor-ring" />
      <div id="custom-cursor-dot" className="custom-cursor-dot" />
    </div>
  );
}
