import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext.jsx';

const ARC_CX = 50;  // % horizontal center
const ARC_CY = 88;  // % vertical center of dome base
const ARC_RX = 22.5; // % horizontal radius (leaves plenty of space for long labels on both sides)
const ARC_RY = 74;  // % vertical radius

export default function HobbiesSection() {
  const { data, theme } = usePortfolio();
  const hobbies = data.hobbies || {};
  const leftItems = hobbies.left || [];
  const rightItems = hobbies.right || [];

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [hoveredSide, setHoveredSide] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const hoverRef = useRef(null);
  hoverRef.current = hoveredSide;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLight = theme === 'light';

    let rafId = null;
    let growth = reduceMotion ? 1 : 0;
    const startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const maxDepth = 9;

    const drawBranch = (x, y, len, angle, depth, sideBias, sway, maxGrowDepth) => {
      if (depth > maxGrowDepth) return;
      const depthProgress = Math.min(1, Math.max(0, maxGrowDepth - depth + 1));
      const actualLen = len * depthProgress;
      if (actualLen < 0.8) return;

      const x2 = x + Math.sin(angle) * actualLen;
      const y2 = y - Math.cos(angle) * actualLen;

      const isTip = depth >= maxDepth - 1;
      const hovered = hoverRef.current;
      const isSideActive = hovered && hovered === sideBias;

      let strokeColor;
      if (isSideActive) {
        strokeColor = depth > 5
          ? (isLight
              ? `rgba(127, 29, 29, ${0.5 + (depth / maxDepth) * 0.42})`
              : `rgba(201, 164, 92, ${0.46 + (depth / maxDepth) * 0.46})`)
          : isLight
            ? 'rgba(107, 23, 23, 0.78)'
            : 'rgba(201, 164, 92, 0.75)';
      } else if (isLight) {
        strokeColor = depth > 6
          ? 'rgba(127, 29, 29, 0.36)'
          : `rgba(22, 22, 24, ${Math.max(0.12, 0.46 - depth * 0.036)})`;
      } else {
        strokeColor = depth > 6
          ? 'rgba(201, 164, 92, 0.4)'
          : `rgba(234, 231, 223, ${Math.max(0.12, 0.38 - depth * 0.03)})`;
      }

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x2, y2);
      ctx.lineWidth = Math.max(0.65, (maxDepth - depth) * 0.24);
      ctx.strokeStyle = strokeColor;
      ctx.stroke();

      if (isTip && depthProgress > 0.85) {
        ctx.beginPath();
        ctx.arc(x2, y2, isSideActive ? 1.7 : 1.05, 0, Math.PI * 2);
        ctx.fillStyle = isSideActive
          ? (isLight ? 'rgba(127, 29, 29, 0.92)' : 'rgba(223, 190, 123, 0.95)')
          : isLight
            ? 'rgba(127, 29, 29, 0.45)'
            : 'rgba(201, 164, 92, 0.48)';
        ctx.fill();
      }

      const spread = 0.285 + (depth % 2) * 0.03;
      const lenScale = 0.755;
      const wind = sway * (0.011 + depth * 0.003);

      drawBranch(x2, y2, len * lenScale, angle - spread + wind, depth + 1, sideBias || 'left', sway, maxGrowDepth);
      drawBranch(x2, y2, len * lenScale, angle + spread + wind, depth + 1, sideBias || 'right', sway, maxGrowDepth);
    };

    const render = (now) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      if (inView && growth < 1) {
        growth = Math.min(1, growth + 0.012);
      }
      const easedGrowth = 1 - Math.pow(1 - growth, 3);
      const maxGrowDepth = easedGrowth * maxDepth;
      const t = (now - startTime) * 0.001;
      const sway = reduceMotion ? 0 : Math.sin(t * 0.9) * 0.55;

      if (maxGrowDepth > 0.05) {
        // Sized cleanly so full round canopy fits inside canvas with zero top clipping
        const trunkLen = Math.min(h * 0.22, 92);
        drawBranch(w * 0.5, h - 8, trunkLen, 0, 0, null, sway, maxGrowDepth);
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, theme]);

  // Even vertical spacing + exact ellipse X coordinate => zero vertical overlap AND perfect arch
  const getArcStyle = (idx, total, side) => {
    const t = total > 1 ? idx / (total - 1) : 0.5;
    const topPct = 18 + t * 62; // 18% -> 80% evenly spaced vertically
    const dyNorm = Math.min(0.99, Math.max(-0.99, (topPct - ARC_CY) / ARC_RY));
    const dx = ARC_RX * Math.sqrt(Math.max(0, 1 - dyNorm * dyNorm));
    const leftPct = side === 'left' ? ARC_CX - dx : ARC_CX + dx;
    return {
      '--arc-left': `${leftPct.toFixed(2)}%`,
      '--arc-top': `${topPct.toFixed(2)}%`
    };
  };

  return (
    <section className="section hobbies-section section-shell" id="hobbies" ref={sectionRef}>
      <div className="hobbies-header">
        <motion.h2
          className="hobbies-title"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {hobbies.heading || 'My Hobbies'}
        </motion.h2>

        <motion.p
          className="hobbies-subtitle"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {hobbies.subtitle}
        </motion.p>

        <div className="hobbies-aura-line">
          <motion.span
            className="hobbies-highlight"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            {hobbies.highlight}
          </motion.span>
        </div>
      </div>

      <div className="hobbies-tree-stage">
        {/* Exact SVG dashed guide arc locked to the exact same ellipse as the pills */}
        <svg
          className="hobbies-arc-svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={`M ${ARC_CX - ARC_RX} ${ARC_CY} A ${ARC_RX} ${ARC_RY} 0 0 1 ${ARC_CX + ARC_RX} ${ARC_CY}`}
            fill="none"
            className="hobbies-arc-path"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Center Growing Fractal Tree Canvas (full canopy fits unclipped) */}
        <canvas ref={canvasRef} className="hobbies-fractal-canvas" aria-hidden="true" />

        {/* Left Circular Arc */}
        <ul className="hobbies-column hobbies-left">
          {leftItems.map((item, idx) => {
            const isActive = hoveredSide === 'left' && hoveredIndex === idx;
            return (
              <motion.li
                key={`left-${idx}-${item}`}
                className={`hobby-arch-item hobby-arc-left ${isActive ? 'is-hovered' : ''}`}
                style={getArcStyle(idx, leftItems.length, 'left')}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.055 }}
                onMouseEnter={() => {
                  setHoveredSide('left');
                  setHoveredIndex(idx);
                }}
                onMouseLeave={() => {
                  setHoveredSide(null);
                  setHoveredIndex(null);
                }}
              >
                <span>{item}</span>
              </motion.li>
            );
          })}
        </ul>

        {/* Right Circular Arc */}
        <ul className="hobbies-column hobbies-right">
          {rightItems.map((item, idx) => {
            const isActive = hoveredSide === 'right' && hoveredIndex === idx;
            return (
              <motion.li
                key={`right-${idx}-${item}`}
                className={`hobby-arch-item hobby-arc-right ${isActive ? 'is-hovered' : ''}`}
                style={getArcStyle(idx, rightItems.length, 'right')}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.055 }}
                onMouseEnter={() => {
                  setHoveredSide('right');
                  setHoveredIndex(idx);
                }}
                onMouseLeave={() => {
                  setHoveredSide(null);
                  setHoveredIndex(null);
                }}
              >
                <span>{item}</span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
