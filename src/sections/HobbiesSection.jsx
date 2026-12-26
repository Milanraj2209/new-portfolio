import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext.jsx';

export default function HobbiesSection() {
  const { data, theme } = usePortfolio();
  const hobbies = data.hobbies || {};
  const leftItems = hobbies.left || [];
  const rightItems = hobbies.right || [];

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [hoveredSide, setHoveredSide] = useState(null); // 'left' | 'right' | null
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
    let startTime = performance.now();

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

      // Crisp Black / White / Red stroke palette
      let strokeColor;
      if (isSideActive) {
        strokeColor = depth > 5
          ? `rgba(239, 68, 68, ${0.42 + (depth / maxDepth) * 0.45})`
          : isLight
            ? 'rgba(185, 28, 28, 0.72)'
            : 'rgba(239, 68, 68, 0.68)';
      } else if (isLight) {
        strokeColor = depth > 6
          ? 'rgba(220, 38, 38, 0.34)'
          : `rgba(10, 10, 10, ${Math.max(0.12, 0.46 - depth * 0.036)})`;
      } else {
        strokeColor = depth > 6
          ? 'rgba(239, 68, 68, 0.34)'
          : `rgba(255, 255, 255, ${Math.max(0.1, 0.38 - depth * 0.03)})`;
      }

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x2, y2);
      ctx.lineWidth = Math.max(0.55, (maxDepth - depth) * 0.22);
      ctx.strokeStyle = strokeColor;
      ctx.stroke();

      // Tiny crimson/white glow blossoms at outer twigs
      if (isTip && depthProgress > 0.85) {
        ctx.beginPath();
        ctx.arc(x2, y2, isSideActive ? 1.8 : 1.15, 0, Math.PI * 2);
        ctx.fillStyle = isSideActive
          ? 'rgba(239, 68, 68, 0.92)'
          : isLight
            ? 'rgba(220, 38, 38, 0.45)'
            : 'rgba(255, 255, 255, 0.35)';
        ctx.fill();
      }

      const spread = 0.27 + (depth % 2) * 0.035;
      const lenScale = 0.78;
      const wind = sway * (0.012 + depth * 0.004);

      drawBranch(
        x2,
        y2,
        len * lenScale,
        angle - spread + wind,
        depth + 1,
        sideBias || 'left',
        sway,
        maxGrowDepth
      );
      drawBranch(
        x2,
        y2,
        len * lenScale,
        angle + spread + wind,
        depth + 1,
        sideBias || 'right',
        sway,
        maxGrowDepth
      );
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
      const sway = reduceMotion ? 0 : Math.sin(t * 0.9) * 0.65;

      if (maxGrowDepth > 0.05) {
        const trunkLen = Math.min(h * 0.25, 112);
        drawBranch(w * 0.5, h, trunkLen, 0, 0, null, sway, maxGrowDepth);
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

  // Curved horizontal offsets so left & right labels form a symmetrical arch like the screenshot
  const getArchOffset = (idx, total, side) => {
    const ratio = total > 1 ? idx / (total - 1) : 0; // 0 (top) -> 1 (bottom)
    // Top items lean inward toward the tree; bottom items flare outward cleanly
    const curve = Math.sin(ratio * Math.PI * 0.62);
    const px = Math.round((1 - curve) * 110);
    return side === 'left' ? { paddingRight: `${px}px` } : { paddingLeft: `${px}px` };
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
        {/* Center Growing Fractal Tree Canvas */}
        <canvas ref={canvasRef} className="hobbies-fractal-canvas" aria-hidden="true" />

        {/* Left Arch Column */}
        <ul className="hobbies-column hobbies-left">
          {leftItems.map((item, idx) => {
            const isActive = hoveredSide === 'left' && hoveredIndex === idx;
            return (
              <motion.li
                key={`left-${idx}-${item}`}
                className={`hobby-arch-item ${isActive ? 'is-hovered' : ''}`}
                style={getArchOffset(idx, leftItems.length, 'left')}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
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

        {/* Right Arch Column */}
        <ul className="hobbies-column hobbies-right">
          {rightItems.map((item, idx) => {
            const isActive = hoveredSide === 'right' && hoveredIndex === idx;
            return (
              <motion.li
                key={`right-${idx}-${item}`}
                className={`hobby-arch-item ${isActive ? 'is-hovered' : ''}`}
                style={getArchOffset(idx, rightItems.length, 'right')}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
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
