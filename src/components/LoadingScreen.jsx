import React, { useEffect, useState, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Cpu, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

const LOADING_PHASES = [
  { text: 'CALIBRATING CINEMATIC 3D ENGINE', icon: Layers },
  { text: 'RENDERING 3D AVATAR & LIQUID GLASS', icon: Sparkles },
  { text: 'SYNTHESIZING AI & CREATIVE WORKSPACE', icon: Cpu },
  { text: 'SYSTEM READY — WELCOME TO MY UNIVERSE', icon: CheckCircle2 },
];

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*<>[]{}';

function TridentEmbers() {
  const embers = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${6 + (idx * 3.9 + ((idx * 17) % 9))}%`,
        size: 2 + (idx % 4),
        duration: 3.4 + (idx % 5) * 0.85,
        delay: (idx % 8) * 0.42,
        drift: idx % 2 === 0 ? 18 : -18,
        isWhite: idx % 3 === 0,
      })),
    []
  );

  return (
    <div className="trident-embers-layer" aria-hidden="true">
      {embers.map((e) => (
        <span
          key={e.id}
          className={`trident-ember ${e.isWhite ? 'ember-white' : 'ember-red'}`}
          style={{
            left: e.left,
            width: `${e.size}px`,
            height: `${e.size}px`,
            '--ember-duration': `${e.duration}s`,
            '--ember-delay': `${e.delay}s`,
            '--ember-drift': `${e.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

function TridentEmblem({ progress }) {
  const glowIntensity = 0.45 + (progress / 100) * 0.55;

  return (
    <motion.div
      className="trident-emblem-wrap"
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ '--trident-glow': glowIntensity }}
      aria-hidden="true"
    >
      <div className="loader-avatar-ring-outer" />
      <div className="loader-avatar-ring-inner" />
      <div className="trident-aura" />

      <svg
        className="trident-svg"
        viewBox="0 0 120 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="tridentGrad" x1="60" y1="6" x2="60" y2="152" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="32%" stopColor="#ef4444" />
            <stop offset="72%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
          <filter id="tridentSoftGlow" x="-40%" y="-20%" width="180%" height="140%">
            <feGaussianBlur stdDeviation="2.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g filter="url(#tridentSoftGlow)">
          <motion.path
            d="M60 6 L68 30 L63 40 L63 146 L60 154 L57 146 L57 40 L52 30 Z"
            fill="url(#tridentGrad)"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
          <motion.path
            d="M60 76 C37 76 26 60 28 33 L21 38 L29 14 L38 35 L33 32 C32 54 41 68 60 68"
            fill="url(#tridentGrad)"
            stroke="url(#tridentGrad)"
            strokeWidth="1.2"
            strokeLinejoin="round"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M60 76 C83 76 94 60 92 33 L99 38 L91 14 L82 35 L87 32 C88 54 79 68 60 68"
            fill="url(#tridentGrad)"
            stroke="url(#tridentGrad)"
            strokeWidth="1.2"
            strokeLinejoin="round"
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
          <rect x="49" y="70" width="22" height="5.5" rx="2.75" fill="url(#tridentGrad)" />
          <rect x="52" y="80" width="16" height="4" rx="2" fill="url(#tridentGrad)" opacity="0.9" />
          <circle cx="60" cy="48" r="3" fill="#ffffff" opacity="0.92" />
          <circle cx="60" cy="112" r="2.6" fill="#fecaca" opacity="0.85" />
        </g>
      </svg>
    </motion.div>
  );
}

export default function LoadingScreen({ onComplete }) {
  const { data } = usePortfolio();
  const loader = data.loader || {};
  const targetName = (loader.name || data.profile?.name || 'MILAN RAJ').toUpperCase();
  const welcomeText = loader.welcomeText || 'स्वागत है';
  const badgeText = loader.badge || `PORTFOLIO EXPERIENCE ${new Date().getFullYear()}`;
  const subtitleText = loader.subtitle || 'AI Engineer & Creative Full-Stack Developer';
  const enterLabel = loader.enterLabel || 'ENTER';

  const [progress, setProgress] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [shuffledName, setShuffledName] = useState(targetName.replace(/[^\s]/g, '-'));
  const completedRef = useRef(false);

  const finishLoading = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  };

  useEffect(() => {
    let iteration = 0;
    const totalIterations = 28;

    const shuffleInterval = setInterval(() => {
      iteration++;
      const resolvedCount = Math.floor((iteration / totalIterations) * targetName.length);

      const nextScramble = targetName.split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < resolvedCount) return targetName[index];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');

      setShuffledName(nextScramble);

      if (iteration >= totalIterations) {
        setShuffledName(targetName);
        clearInterval(shuffleInterval);
      }
    }, 85);

    return () => clearInterval(shuffleInterval);
  }, [targetName]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(finishLoading, 550);
          return 100;
        }
        const step = Math.random() > 0.35 ? 3 : 4;
        const next = Math.min(prev + step, 100);

        if (next < 28) setPhaseIdx(0);
        else if (next < 60) setPhaseIdx(1);
        else if (next < 90) setPhaseIdx(2);
        else setPhaseIdx(3);

        return next;
      });
    }, 70);

    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = LOADING_PHASES[phaseIdx].icon;

  return (
    <motion.div
      className="cinematic-loader-wrap split-curtain-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1, transition: { duration: 0.95 } }}
    >
      {/* Split Curtain Panels with Glowing Red Seam */}
      <motion.div
        className="curtain-panel curtain-panel-left"
        initial={{ x: '0%' }}
        exit={{ x: '-100%', transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.08 } }}
      />
      <motion.div
        className="curtain-panel curtain-panel-right"
        initial={{ x: '0%' }}
        exit={{ x: '100%', transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.08 } }}
      />
      <motion.div
        className="curtain-seam"
        initial={{ scaleY: 0, opacity: 0 }}
        exit={{ scaleY: 1, opacity: [0, 1, 0], transition: { duration: 0.55, ease: 'easeOut' } }}
      />

      <motion.div
        className="curtain-content-stage"
        initial={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94, filter: 'blur(8px)', transition: { duration: 0.35 } }}
      >
        <div className="loader-ambient-glow" />
        <div className="loader-ambient-glow-secondary" />
        <div className="loader-ambient-glow-gold" />

        {/* Rising Red & White Ember Particles */}
        <TridentEmbers />

        <motion.div
          className="loader-box"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <TridentEmblem progress={progress} />

          <div className="loader-meta">
            <span className="loader-badge">{badgeText}</span>

            <motion.h1
              className="loader-hindi-welcome"
              lang="hi"
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {welcomeText}
            </motion.h1>

            <h2 className="loader-main-title loader-scramble-name loader-name-sub">
              {shuffledName}
            </h2>
            <p className="loader-main-subtitle">{subtitleText}</p>
          </div>

          <div className="loader-bar-track">
            <motion.div
              className="loader-bar-fill loader-bar-fill-trident"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
            <div className="loader-bar-glow" style={{ left: `${Math.max(0, progress - 4)}%` }} />
          </div>

          <div className="loader-status-row">
            <span className="loader-status-text">
              <CurrentIcon size={13} className="loader-icon-pulse" />
              {LOADING_PHASES[phaseIdx].text}
            </span>
            <span className="loader-pct">{progress}%</span>
          </div>

          <motion.button
            type="button"
            className="loader-enter-btn"
            onClick={finishLoading}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            aria-label="Enter portfolio now"
          >
            <span>{enterLabel}</span>
            <ArrowRight size={14} />
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
