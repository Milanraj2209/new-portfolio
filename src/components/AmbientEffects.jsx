import React, { useEffect, useState } from 'react';

export default function AmbientEffects() {
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const handleClick = (e) => {
      // Skip ripples inside inputs/admin editing controls for crispness
      if (e.target?.closest?.('input, textarea, select')) return;
      const id = `${Date.now()}-${Math.random()}`;
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 720);
    };

    window.addEventListener('pointerdown', handleClick, { passive: true });
    return () => window.removeEventListener('pointerdown', handleClick);
  }, []);

  return (
    <>
      {/* Fixed Architectural Dot Grid & Drifting Crimson Aurora */}
      <div className="ambient-backdrop-layer" aria-hidden="true">
        <div className="ambient-dot-grid" />
        <div className="ambient-aurora-orb orb-one" />
        <div className="ambient-aurora-orb orb-two" />
      </div>

      {/* Click Ripple Shockwaves */}
      <div className="click-ripples-layer" aria-hidden="true">
        {ripples.map((r) => (
          <span
            key={r.id}
            className="click-ripple-ring"
            style={{ left: `${r.x}px`, top: `${r.y}px` }}
          />
        ))}
      </div>
    </>
  );
}
