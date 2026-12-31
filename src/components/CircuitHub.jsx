import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Brain,
  Building2,
  Code2,
  Cpu,
  GraduationCap,
  Rocket,
  Shield,
  Sparkles
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

const ICON_MAP = { Brain, Building2, Code2, Cpu, GraduationCap, Rocket, Shield, Sparkles };

const TRACE_PATHS = [
  { id: 't-left-main', d: 'M 420 58 H 210 Q 196 58 196 72 V 164', pulse: 'red', dur: '3.2s', delay: '0s' },
  { id: 't-left-sub', d: 'M 420 74 H 264 Q 252 74 252 86 V 136', pulse: 'white', dur: '3.9s', delay: '1.1s', node: { cx: 252, cy: 136 } },
  { id: 't-left-top', d: 'M 420 42 H 146 Q 134 42 134 54 V 164', pulse: 'white', dur: '4.4s', delay: '0.5s' },
  { id: 't-mid-main', d: 'M 500 94 V 164', pulse: 'red', dur: '2.6s', delay: '0.4s' },
  { id: 't-mid-left', d: 'M 468 94 V 126 Q 468 136 458 136 H 412', pulse: 'white', dur: '3.4s', delay: '1.5s', node: { cx: 412, cy: 136 } },
  { id: 't-mid-right', d: 'M 532 94 V 126 Q 532 136 542 136 H 588', pulse: 'red', dur: '3.5s', delay: '0.9s', node: { cx: 588, cy: 136 } },
  { id: 't-right-main', d: 'M 580 58 H 790 Q 804 58 804 72 V 164', pulse: 'red', dur: '3.2s', delay: '0.7s' },
  { id: 't-right-sub', d: 'M 580 74 H 736 Q 748 74 748 86 V 136', pulse: 'white', dur: '4.0s', delay: '1.8s', node: { cx: 748, cy: 136 } },
  { id: 't-right-top', d: 'M 580 42 H 854 Q 866 42 866 54 V 164', pulse: 'white', dur: '4.5s', delay: '1.2s' }
];

const TOP_PINS = [440, 464, 488, 512, 536, 560];
const SIDE_PINS = [42, 58, 74];

export default function CircuitHub() {
  const { data } = usePortfolio();
  const hub = data.circuitHub || {};
  const chipLabel = hub.chipLabel || 'MILAN.CORE';
  const chipSubtitle = hub.chipSubtitle || 'AI · SYSTEMS · WEBGL';
  const cards = hub.cards || [];

  return (
    <div className="circuit-hub-wrap">
      <div className="circuit-diagram-area" aria-hidden="true">
        <svg
          className="circuit-svg"
          viewBox="0 0 1000 176"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMax meet"
        >
          <defs>
            <linearGradient id="pulseRed" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(201,164,92,0)" />
              <stop offset="50%" stopColor="#C9A45C" />
              <stop offset="100%" stopColor="#EAE7DF" />
            </linearGradient>
            <linearGradient id="pulseWhite" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(234,231,223,0)" />
              <stop offset="55%" stopColor="#EAE7DF" />
              <stop offset="100%" stopColor="#C9A45C" />
            </linearGradient>
            <filter id="traceGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {TRACE_PATHS.map((trace) => (
            <path
              key={`${trace.id}-base`}
              d={trace.d}
              className="circuit-base-line"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          ))}

          <g filter="url(#traceGlow)">
            {TRACE_PATHS.map((trace) => (
              <path
                key={`${trace.id}-pulse`}
                d={trace.d}
                pathLength="100"
                stroke={trace.pulse === 'red' ? 'url(#pulseRed)' : 'url(#pulseWhite)'}
                strokeWidth="2"
                strokeLinecap="round"
                className="circuit-pulse-line"
                style={{
                  '--trace-dur': trace.dur,
                  '--trace-delay': trace.delay
                }}
              />
            ))}
          </g>

          {TRACE_PATHS.filter((t) => t.node).map((trace) => (
            <g key={`${trace.id}-node`}>
              <circle cx={trace.node.cx} cy={trace.node.cy} r="4" className="circuit-node-ring" />
              <circle cx={trace.node.cx} cy={trace.node.cy} r="1.8" className="circuit-node-core" />
            </g>
          ))}

          <g className="circuit-pins">
            {TOP_PINS.map((x) => (
              <React.Fragment key={`pin-v-${x}`}>
                <rect x={x - 3} y="16" width="6" height="11" rx="1.5" className="circuit-pin" />
                <rect x={x - 3} y="89" width="6" height="11" rx="1.5" className="circuit-pin" />
              </React.Fragment>
            ))}
            {SIDE_PINS.map((y) => (
              <React.Fragment key={`pin-h-${y}`}>
                <rect x="410" y={y - 3} width="12" height="6" rx="1.5" className="circuit-pin" />
                <rect x="578" y={y - 3} width="12" height="6" rx="1.5" className="circuit-pin" />
              </React.Fragment>
            ))}
          </g>

          <rect x="421" y="26" width="158" height="64" rx="10" className="circuit-chip-body" strokeWidth="1.4" />
          <rect x="427" y="32" width="146" height="52" rx="7" className="circuit-chip-inner" strokeWidth="0.9" />
          <circle cx="436" cy="41" r="2.2" fill="#C9A45C" className="circuit-chip-led" />
          <text x="500" y="55" textAnchor="middle" className="circuit-chip-label">
            {chipLabel}
          </text>
          <text x="500" y="71" textAnchor="middle" className="circuit-chip-sub">
            {chipSubtitle}
          </text>
        </svg>
      </div>

      <div className="circuit-cards-grid">
        {cards.map((card, idx) => {
          const Icon = ICON_MAP[card.icon] || Brain;
          return (
            <motion.a
              key={card.id || idx}
              href={card.href || '#projects'}
              className={`circuit-node-card accent-${card.accent || 'red'} liquid-sheen-card`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              style={{ '--edge-delay': `${idx * 0.8}s` }}
            >
              <span className="circuit-card-top-beam" aria-hidden="true" />

              <div className="circuit-card-icon">
                <Icon size={20} />
              </div>

              <div className="circuit-card-heading-row">
                <h3>{card.title}</h3>
                <ArrowUpRight size={17} className="circuit-card-arrow" />
              </div>

              <span className="circuit-card-meta">{card.meta}</span>
              <p className="circuit-card-desc">{card.desc}</p>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}
