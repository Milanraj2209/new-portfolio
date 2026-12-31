import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

export default function LoadingScreen({ onComplete }) {
  const { data } = usePortfolio();
  const loader = data.loader || {};

  const topLeftLabel = loader.topLeftLabel || 'AI / FULL-STACK DEVELOPER';
  const yearLabel = loader.yearLabel || String(new Date().getFullYear());
  const welcomeText = loader.welcomeText || 'स्वागत है';
  const signatureName = loader.name || data.profile?.name || 'Milan Raj';
  const enterLabel = loader.enterLabel || 'ENTER';
  const mascotUrl = loader.avatarUrl || '/milan-mascot-head.png';

  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isManualBlink, setIsManualBlink] = useState(false);
  const completedRef = useRef(false);
  const isDefaultMascot = /milan-mascot-head\.png(\?.*)?$/i.test(mascotUrl);

  const triggerManualBlink = () => {
    if (!isDefaultMascot) return;
    setIsManualBlink(false);
    requestAnimationFrame(() => {
      setIsManualBlink(true);
      setTimeout(() => setIsManualBlink(false), 220);
    });
  };

  const finishLoading = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  };

  // Smooth loading progress 0 -> 100
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(finishLoading, 650);
          return 100;
        }
        const step = Math.random() > 0.35 ? 3 : 4;
        return Math.min(prev + step, 100);
      });
    }, 78);

    return () => clearInterval(interval);
  }, []);

  // Subtle interactive tilt for the mascot head inside PORTFOLIO
  const handleMouseMove = (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setTilt({ x: nx * 10, y: ny * 8 });
  };

  return (
    <motion.div
      className="cinematic-loader-wrap split-curtain-loader portfolio-sketch-loader"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 1 }}
      exit={{ opacity: 1, transition: { duration: 0.95 } }}
    >
      {/* Split-curtain panels parting cleanly into the dark 3D Hero */}
      <motion.div
        className="curtain-panel curtain-panel-left sketch-curtain-panel"
        initial={{ x: '0%' }}
        exit={{ x: '-100%', transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.08 } }}
      />
      <motion.div
        className="curtain-panel curtain-panel-right sketch-curtain-panel"
        initial={{ x: '0%' }}
        exit={{ x: '100%', transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.08 } }}
      />
      <motion.div
        className="curtain-seam"
        initial={{ scaleY: 0, opacity: 0 }}
        exit={{ scaleY: 1, opacity: [0, 1, 0], transition: { duration: 0.55, ease: 'easeOut' } }}
      />

      {/* Full editorial graph-paper starting stage */}
      <motion.div
        className="sketch-stage"
        initial={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
      >
        {/* Top subtle Devanagari welcome chip */}
        <motion.div
          className="sketch-welcome-chip"
          lang="hi"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <span className="sketch-welcome-dot" />
          <span>{welcomeText}</span>
        </motion.div>

        {/* Main PORTF [FACE] LIO Lockup */}
        <div className="sketch-lockup">
          {/* Top baseline labels */}
          <div className="sketch-top-meta">
            <motion.span
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
            >
              {topLeftLabel}
            </motion.span>
            <motion.span
              className="sketch-year-label"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
            >
              {yearLabel}
            </motion.span>
          </div>

          {/* Center Giant Display Wordmark with Mascot replacing the O */}
          <div className="sketch-wordmark-row">
            <motion.span
              className="sketch-big-letters"
              initial={{ opacity: 0, x: -45 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              PORTF
            </motion.span>

            <motion.div
              className="sketch-mascot-slot"
              onClick={triggerManualBlink}
              title={isDefaultMascot ? 'Click to blink' : undefined}
              initial={{ opacity: 0, scale: 0.45, rotate: -14 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.22 }}
              style={{
                transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0) rotate(${tilt.x * 0.45}deg)`,
                cursor: isDefaultMascot ? 'pointer' : 'default'
              }}
            >
              {isDefaultMascot ? (
                <svg
                  className={`sketch-mascot-svg ${isManualBlink ? 'is-manual-blink' : ''}`}
                  viewBox="0 0 662 948"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label={signatureName}
                >
                  <defs>
                    <clipPath id="mascot-left-eye-clip">
                      <rect x="134" y="462" width="149" height="55" rx="10" />
                    </clipPath>
                    <clipPath id="mascot-right-eye-clip">
                      <rect x="376" y="462" width="149" height="55" rx="10" />
                    </clipPath>
                  </defs>

                  <image
                    href={mascotUrl}
                    x="0"
                    y="0"
                    width="662"
                    height="948"
                    preserveAspectRatio="xMidYMid meet"
                  />

                  {/* Left eye animated ink eyelid */}
                  <g clipPath="url(#mascot-left-eye-clip)">
                    <rect
                      className="mascot-lower-hide"
                      x="134"
                      y="492"
                      width="149"
                      height="28"
                      fill="#f8f9f3"
                    />
                    <g className="mascot-lid">
                      <path
                        d="M128 400 H290 V497 Q210 516 128 498 Z"
                        fill="#f8f9f3"
                      />
                      <path
                        d="M144 495 Q210 511 273 501"
                        fill="none"
                        stroke="#0a0a0a"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>

                  {/* Right eye animated ink eyelid */}
                  <g clipPath="url(#mascot-right-eye-clip)">
                    <rect
                      className="mascot-lower-hide"
                      x="376"
                      y="492"
                      width="149"
                      height="28"
                      fill="#f8f9f3"
                    />
                    <g className="mascot-lid">
                      <path
                        d="M370 400 H532 V498 Q450 516 370 497 Z"
                        fill="#f8f9f3"
                      />
                      <path
                        d="M386 501 Q450 511 515 495"
                        fill="none"
                        stroke="#0a0a0a"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                </svg>
              ) : (
                <img
                  src={mascotUrl}
                  alt={signatureName}
                  className="sketch-mascot-img"
                />
              )}
            </motion.div>

            <motion.span
              className="sketch-big-letters"
              initial={{ opacity: 0, x: 45 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              LIO
            </motion.span>
          </div>

          {/* Hand-drawn curved arrow + handwritten signature under the mascot */}
          <div className="sketch-signature-area">
            <svg
              className="sketch-arrow-svg"
              viewBox="0 0 80 76"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <motion.path
                d="M44 64 C 14 64, 14 34, 24 10"
                stroke="#7f1d1d"
                strokeWidth="2.6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, delay: 0.65, ease: 'easeOut' }}
              />
              <motion.path
                d="M15 20 L24 9 L33 21"
                stroke="#7f1d1d"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, delay: 1.25, ease: 'easeOut' }}
              />
            </svg>
            <motion.span
              className="sketch-signature-name"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.05 }}
            >
              {signatureName}
            </motion.span>
          </div>
        </div>

        {/* Sleek bottom loading readout + Enter CTA */}
        <div className="sketch-bottom-bar">
          <div className="sketch-progress-track">
            <motion.div
              className="sketch-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="sketch-bottom-row">
            <span className="sketch-pct-readout">LOADING EXPERIENCE · {progress}%</span>
            <button
              type="button"
              className="sketch-enter-btn"
              onClick={finishLoading}
              aria-label="Enter portfolio"
            >
              <span>{enterLabel}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
