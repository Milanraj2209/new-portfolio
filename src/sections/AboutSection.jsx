import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Brain, Code, Cpu, Target, Shield, Layers, Rocket, Zap } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

const ICON_MAP = { Brain, Code, Cpu, Target, Shield, Layers, Rocket, Zap };

function AnimatedMetricValue({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const raw = String(value || '');
  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = useState(match ? `0${match[2]}` : raw);

  useEffect(() => {
    if (!inView || !match) {
      if (!match) setDisplay(raw);
      return;
    }
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const hasDecimal = match[1].includes('.');
    const duration = 1100;
    const start = performance.now();
    let rafId = null;

    const frame = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      setDisplay(`${hasDecimal ? current.toFixed(1) : Math.round(current)}${suffix}`);
      if (t < 1) rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, raw]);

  return (
    <span ref={ref} className="metric-val">
      {display}
    </span>
  );
}

export default function AboutSection() {
  const { data } = usePortfolio();
  const { profile } = data;
  const pillars = data.aboutPillars || [];

  return (
    <section className="section about-section section-shell" id="about">
      <div className="section-label">
        <span>01</span>
        <i />
        BIOGRAPHY & PHILOSOPHY
      </div>

      <div className="about-grid-layout">
        <motion.div
          className="about-headline-col"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">
            <Sparkles size={13} /> {profile.bioHeading}
          </span>
          <h2 className="about-big-title">
            I TURN COMPLEX <br />
            TECHNOLOGY INTO <br />
            <span className="gradient-text">INTUITIVE EXPERIENCES.</span>
          </h2>

          <div className="about-metrics-row">
            {(profile.metrics || []).map((metric, i) => (
              <div key={i} className="metric-box liquid-sheen-card">
                <AnimatedMetricValue value={metric.value} />
                <span className="metric-lbl">{metric.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="about-content-col"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="bio-lead-card liquid-sheen-card">
            <p className="bio-lead-text">{profile.bio}</p>
            <p className="bio-secondary-text">{profile.extendedBio}</p>
          </div>

          <div className="about-features-grid">
            {pillars.map((item, index) => {
              const Icon = ICON_MAP[item.icon] || Brain;
              return (
                <motion.div
                  key={index}
                  className="about-feature-card liquid-sheen-card"
                  whileHover={{ y: -5, transition: { duration: 0.25 } }}
                >
                  <div className="card-top-icon">
                    <Icon size={18} />
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
