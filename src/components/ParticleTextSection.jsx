import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

export default function ParticleTextSection() {
  const { data, theme } = usePortfolio();
  const cfg = data.particleText || {};
  const words = Array.isArray(cfg.words) && cfg.words.length
    ? cfg.words.map((w) => String(w).toUpperCase())
    : ['MILAN RAJ', 'AI ENGINEER', '3D BUILDER', 'INNOVATOR'];
  const caption = cfg.caption || 'Move your cursor to scatter · Click to burst · Morphs automatically';

  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [wordIdx, setWordIdx] = useState(0);
  const wordIdxRef = useRef(0);
  const particlesRef = useRef([]);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const sizeRef = useRef({ w: 0, h: 0 });
  const buildTargetsRef = useRef(null);

  useEffect(() => {
    wordIdxRef.current = wordIdx;
    if (buildTargetsRef.current) {
      buildTargetsRef.current(words[wordIdx % words.length]);
    }
  }, [wordIdx, words.join('|')]);

  // Auto morph words every 4.2s
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || words.length <= 1) return;
    const timer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % words.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [words.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    const isLight = theme === 'light';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const sampleWord = (text) => {
      const { w, h } = sizeRef.current;
      if (!w || !h) return;

      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');

      // Scale font cleanly so long words always fit inside canvas width
      let fontSize = Math.min(w * 0.16, h * 0.56, 165);
      octx.font = `900 ${fontSize}px "Archivo Black", "Space Grotesk", sans-serif`;
      const measured = octx.measureText(text).width;
      const maxTextWidth = w * 0.88;
      if (measured > maxTextWidth && measured > 0) {
        fontSize = Math.floor(fontSize * (maxTextWidth / measured));
      }

      octx.clearRect(0, 0, w, h);
      octx.font = `900 ${fontSize}px "Archivo Black", "Space Grotesk", sans-serif`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillStyle = '#000000';
      octx.fillText(text, w / 2, h / 2 + fontSize * 0.04);

      const img = octx.getImageData(0, 0, w, h).data;
      const gap = w < 640 ? 5 : 6;
      const targets = [];

      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          const alpha = img[(y * w + x) * 4 + 3];
          if (alpha > 130) {
            targets.push({ x, y });
          }
        }
      }

      const existing = particlesRef.current;
      const next = [];

      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        // ~22% crimson-red accent particles, rest jet-black (light) or crisp white (dark)
        const isAccent = (i * 17 + t.x) % 9 < 2;
        const color = isAccent
          ? (isLight ? '#7f1d1d' : '#C9A45C')
          : (isLight ? '#161618' : '#EAE7DF');

        if (i < existing.length) {
          const p = existing[i];
          p.tx = t.x;
          p.ty = t.y;
          p.color = color;
          p.size = isAccent ? (w < 640 ? 2.1 : 2.5) : (w < 640 ? 1.85 : 2.2);
          next.push(p);
        } else {
          next.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6,
            tx: t.x,
            ty: t.y,
            color,
            size: isAccent ? (w < 640 ? 2.1 : 2.5) : (w < 640 ? 1.85 : 2.2)
          });
        }
      }

      particlesRef.current = next;
    };

    buildTargetsRef.current = sampleWord;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(300, Math.round(rect.width));
      const h = Math.max(190, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sizeRef.current = { w, h };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sampleWord(words[wordIdxRef.current % words.length]);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = null;

    const render = () => {
      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);
      const ptr = pointerRef.current;
      const particles = particlesRef.current;
      const repelRadius = w < 640 ? 68 : 98;
      const repelRadiusSq = repelRadius * repelRadius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reduceMotion) {
          // Spring pull back to letter target
          p.vx += (p.tx - p.x) * 0.085;
          p.vy += (p.ty - p.y) * 0.085;

          // Mouse/touch magnetic repel
          if (ptr.active) {
            const dx = p.x - ptr.x;
            const dy = p.y - ptr.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 0.1 && distSq < repelRadiusSq) {
              const dist = Math.sqrt(distSq);
              const force = (repelRadius - dist) / repelRadius;
              const push = force * 9.5;
              p.vx += (dx / dist) * push;
              p.vy += (dy / dist) * push;
            }
          }

          p.vx *= 0.8;
          p.vy *= 0.8;
          p.x += p.vx;
          p.y += p.vy;
        } else {
          p.x = p.tx;
          p.y = p.ty;
        }

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
      buildTargetsRef.current = null;
    };
  }, [theme]);

  const handlePointerMove = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handleBurst = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const bx = e ? e.clientX - rect.left : sizeRef.current.w / 2;
    const by = e ? e.clientY - rect.top : sizeRef.current.h / 2;
    const particles = particlesRef.current;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const dx = p.x - bx;
      const dy = p.y - by;
      const dist = Math.max(12, Math.sqrt(dx * dx + dy * dy));
      const power = 14 + Math.random() * 14;
      p.vx += (dx / dist) * power;
      p.vy += (dy / dist) * power;
    }
  };

  return (
    <section className="particle-text-section" id="particle-text" aria-label="Interactive Particle Text">
      <div className="particle-text-shell">
        <div className="particle-text-header">
          <span className="section-badge">
            <Sparkles size={13} /> INTERACTIVE SIGNATURE
          </span>
          <p className="particle-text-caption">{caption}</p>
        </div>

        <div
          ref={wrapRef}
          className="particle-canvas-stage"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleBurst}
        >
          <canvas ref={canvasRef} className="particle-text-canvas" />
        </div>

        <div className="particle-controls-row">
          <div className="particle-word-pills">
            {words.map((word, idx) => (
              <button
                key={`${word}-${idx}`}
                type="button"
                className={`particle-word-pill ${idx === wordIdx ? 'is-active' : ''}`}
                onClick={() => setWordIdx(idx)}
              >
                {word}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="particle-burst-btn"
            onClick={() => handleBurst(null)}
            title="Explode & re-form particles"
          >
            <RotateCcw size={13} />
            <span>BURST</span>
          </button>
        </div>
      </div>
    </section>
  );
}
