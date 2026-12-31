import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FileText, Sparkles, Terminal } from 'lucide-react';
import CinematicScene from '../three/CinematicScene.jsx';
import { usePortfolio } from '../context/PortfolioContext.jsx';

export default function HeroSection() {
  const { data } = usePortfolio();
  const { profile } = data;
  const roles = profile.roles?.length
    ? profile.roles
    : ['AI Enthusiast', 'Developer', 'Digital Innovation Specialist'];
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [roles.length]);

  const nameParts = (profile.name || 'Milan Raj').trim().split(' ');
  const firstName = nameParts[0] || 'Milan';
  const lastName = nameParts.slice(1).join(' ') || '';
  const hasResume = Boolean(profile.resumeUrl && profile.resumeUrl !== '#contact');

  return (
    <section className="hero section-shell" id="home">
      {/* 3D Interactive Three.js Scene */}
      <CinematicScene />

      {/* Atmospheric Grain and Vignette */}
      <div className="hero-grain" />
      <div className="hero-ambient-glow" />

      {/* Top Meta Status Line */}
      <div className="hero-topline">
        <span className="hero-badge-tag">
          <Terminal size={12} /> {profile.heroTagline}
        </span>
        <span className="live-status">
          <i className="status-blink" /> {profile.status}
        </span>
      </div>

      {/* Main Center-Left Typography with Cinematic Lighting Falloff */}
      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="eyebrow-chip">
            <Sparkles size={13} />
            <span>WELCOME TO THE DIGITAL SPACE OF</span>
          </div>

          <h1 className="hero-main-name">
            <span className="liquid-3d-script liquid-3d-script-primary">
              {firstName.toLowerCase()}
            </span>
            <br />
            <span className="liquid-3d-script">
              {lastName.toLowerCase()}<span className="dot-pulse">.</span>
            </span>
          </h1>

          <div className="hero-quote-box">
            <div className="hero-role-rotator" aria-live="polite">
              <span className="hero-role-prefix">I&apos;m a</span>
              <span className="hero-role-slot">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIdx]}
                    className="hero-role-animated"
                    initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {roles[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
            <p className="hero-tagline-quote">"{profile.title}"</p>
          </div>

          {/* Call to Actions */}
          <div className="hero-actions-row">
            <a href="#projects" className="button button-primary">
              <span>EXPLORE MY WORK</span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href={profile.resumeUrl || '#contact'}
              className="button button-secondary"
              target={hasResume ? '_blank' : undefined}
              rel={hasResume ? 'noopener noreferrer' : undefined}
              download={hasResume ? 'Milan_Raj_Resume.pdf' : undefined}
            >
              <FileText size={16} />
              <span>DOWNLOAD RESUME</span>
            </a>
          </div>
        </motion.div>

        {/* 3D Character HUD Caption */}
        <div className="avatar-caption-hud">
          <div className="hud-line" />
          <div className="hud-details">
            <span className="hud-label">INTERACTIVE 3D PORTRAIT</span>
            <span className="hud-spec">CURSOR PARALLAX / REAL-TIME LIGHTING</span>
          </div>
          <span className="hud-code">SYS.{profile.initials || 'MR'} — 001</span>
        </div>
      </div>

      {/* Hero Bottom Bar with Scroll Cue */}
      <div className="hero-bottom-bar">
        <a href="#about" className="scroll-cue">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-mouse-icon">
            <span className="scroll-wheel" />
          </div>
        </a>

        <div className="hero-geo">
          <span>{profile.geoCoords || '31.3260° N, 75.5762° E'}</span>
          <span className="geo-divider">/</span>
          <span>{profile.geoLabel || 'PUNJAB, INDIA'}</span>
        </div>
      </div>
    </section>
  );
}
