import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Sliders,
  Sun,
  Moon,
  Home,
  User,
  Code2,
  Laptop,
  Briefcase,
  Send
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

const NAV_ITEMS = [
  { label: 'HOME', short: 'Home', href: '#home', id: 'home', icon: Home },
  { label: 'ABOUT', short: 'About', href: '#about', id: 'about', icon: User },
  { label: 'SKILLS', short: 'Skills', href: '#skills', id: 'skills', icon: Code2 },
  { label: 'PROJECTS', short: 'Projects', href: '#projects', id: 'projects', icon: Laptop },
  { label: 'EXPERIENCE', short: 'Career', href: '#experience', id: 'experience', icon: Briefcase },
  { label: 'CONTACT', short: 'Contact', href: '#contact', id: 'contact', icon: Send }
];

// Jelly-like water-droplet spring physics
const DROPLET_SPRING = {
  type: 'spring',
  stiffness: 340,
  damping: 20,
  mass: 0.9
};

export default function Navbar() {
  const { data, theme, toggleTheme, setIsAdminOpen } = usePortfolio();
  const { profile } = data;
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [dockMinimized, setDockMinimized] = useState(false);
  const [navEngaged, setNavEngaged] = useState(false);
  const [splashKey, setSplashKey] = useState({ id: null, count: 0 });
  const [dropletStretch, setDropletStretch] = useState(false);

  const desktopPillRef = useRef(null);
  const mobileDockRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const downDeltaRef = useRef(0);
  const upDeltaRef = useRef(0);
  const programmaticScrollRef = useRef(false);
  const programmaticTimerRef = useRef(null);
  const stretchTimerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const delta = scrollY - lastScrollYRef.current;
      setScrolled(scrollY > 40);

      if (!programmaticScrollRef.current) {
        if (scrollY < 50) {
          setDockMinimized(false);
          downDeltaRef.current = 0;
          upDeltaRef.current = 0;
        } else if (delta > 8) {
          downDeltaRef.current += delta;
          upDeltaRef.current = 0;
          if (downDeltaRef.current > 24) setDockMinimized(true);
        } else if (delta < -6) {
          upDeltaRef.current += Math.abs(delta);
          downDeltaRef.current = 0;
          if (upDeltaRef.current > 16) setDockMinimized(false);
        }
      }
      lastScrollYRef.current = scrollY;

      if (programmaticScrollRef.current) return;

      const viewportCenter = scrollY + window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && viewportCenter >= el.offsetTop) {
          setActiveSection((prev) => {
            if (prev !== NAV_ITEMS[i].id) {
              triggerStretch();
            }
            return NAV_ITEMS[i].id;
          });
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
      if (stretchTimerRef.current) clearTimeout(stretchTimerRef.current);
    };
  }, []);

  const triggerStretch = () => {
    setDropletStretch(true);
    if (stretchTimerRef.current) clearTimeout(stretchTimerRef.current);
    stretchTimerRef.current = setTimeout(() => setDropletStretch(false), 380);
  };

  const trackGlassGlow = (el, e) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--gx', `${x}%`);
    el.style.setProperty('--gy', `${y}%`);
    el.style.setProperty('--ga', '1');
  };

  const clearGlassGlow = (el) => {
    if (el) el.style.setProperty('--ga', '0');
  };

  const handleNavClick = (id) => {
    setActiveSection(id);
    setDockMinimized(false);
    triggerStretch();
    setSplashKey((prev) => ({ id, count: prev.count + 1 }));
    programmaticScrollRef.current = true;
    if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
    programmaticTimerRef.current = setTimeout(() => {
      programmaticScrollRef.current = false;
    }, 750);
  };

  const nameUpper = (profile.name || 'Milan Raj').toUpperCase();

  return (
    <>
      {/* Hidden SVG Optical Refraction Filter for Water-Droplet Glass Edges */}
      <svg className="liquid-svg-defs" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="liquid-water-refract" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.045"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="1.4" result="smoothNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="smoothNoise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <header className={`floating-nav-header ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-container">
          {/* Left Brand Logo Water-Glass Capsule */}
          <a
            href="#home"
            className="brand-logo liquid-logo-capsule water-glass-bar"
            aria-label={`${profile.name} Home`}
            onClick={() => handleNavClick('home')}
          >
            <div className="logo-badge">
              <span className="logo-letters">{profile.initials || 'MR'}</span>
            </div>
            <div className="brand-text">
              <span className="brand-name">
                {nameUpper}<span className="brand-dot">.</span>
              </span>
              <span className="brand-tagline">3D PORTFOLIO</span>
            </div>
          </a>

          {/* Center Desktop Liquid Glass Water-Droplet Navigation Bar */}
          <nav
            ref={desktopPillRef}
            className={`desktop-nav liquid-glass-pill water-glass-bar ${navEngaged ? 'engaged' : ''}`}
            aria-label="Main Navigation"
            onPointerEnter={() => setNavEngaged(true)}
            onPointerMove={(e) => trackGlassGlow(desktopPillRef.current, e)}
            onPointerLeave={() => {
              clearGlassGlow(desktopPillRef.current);
              setNavEngaged(false);
            }}
          >
            <div className="nav-ambient-glow" aria-hidden="true" />
            <div className="water-glass-sheen" aria-hidden="true" />

            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const hasSplash = splashKey.id === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`nav-link-item ${isActive ? 'active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      className={`liquid-sliding-pill water-droplet-pill ${dropletStretch ? 'is-stretching' : ''}`}
                      transition={DROPLET_SPRING}
                    >
                      <span className="droplet-specular-top" aria-hidden="true" />
                      <span className="droplet-caustic-bottom" aria-hidden="true" />
                    </motion.span>
                  )}
                  {hasSplash && (
                    <span
                      key={splashKey.count}
                      className="droplet-tap-ripple"
                      aria-hidden="true"
                    />
                  )}
                  <span className="nav-link-text">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Liquid Glass Controls */}
          <div className="nav-cta-wrap">
            <button
              type="button"
              className={`liquid-theme-toggle water-glass-bar ${theme === 'light' ? 'is-light' : ''}`}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <span className="theme-track-icon icon-moon" aria-hidden="true">
                <Moon size={12} />
              </span>
              <span className="theme-track-icon icon-sun" aria-hidden="true">
                <Sun size={12} />
              </span>
              <span className="theme-orb">
                {theme === 'light' ? <Sun size={12} /> : <Moon size={12} />}
              </span>
            </button>

            <button
              type="button"
              className="admin-nav-trigger water-glass-bar"
              onClick={() => setIsAdminOpen(true)}
              title="Open Live Portfolio CMS / Admin"
            >
              <Sliders size={14} />
              <span>CMS</span>
            </button>

            <a
              href="#contact"
              className="talk-button water-glass-bar"
              onClick={() => handleNavClick('contact')}
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </header>

      {/* Bottom Fade Gradient Behind Mobile Floating Dock */}
      <div className="glass-fade-gradient" aria-hidden="true" />

      {/* Mobile Floating Liquid Glass Water-Droplet Dock */}
      <nav
        className={`mobile-liquid-dock ${dockMinimized ? 'minimized' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div
          ref={mobileDockRef}
          className="mobile-dock-inner water-glass-bar"
          onPointerMove={(e) => trackGlassGlow(mobileDockRef.current, e)}
          onPointerLeave={() => clearGlassGlow(mobileDockRef.current)}
        >
          <div className="nav-ambient-glow" aria-hidden="true" />
          <div className="water-glass-sheen" aria-hidden="true" />

          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const hasSplash = splashKey.id === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`mobile-dock-item ${isActive ? 'active' : ''}`}
                aria-label={item.short}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-dock-pill"
                    className={`mobile-sliding-pill water-droplet-pill ${dropletStretch ? 'is-stretching' : ''}`}
                    transition={DROPLET_SPRING}
                  >
                    <span className="droplet-specular-top" aria-hidden="true" />
                    <span className="droplet-caustic-bottom" aria-hidden="true" />
                  </motion.span>
                )}
                {hasSplash && (
                  <span
                    key={splashKey.count}
                    className="droplet-tap-ripple"
                    aria-hidden="true"
                  />
                )}
                <Icon size={17} className="mobile-dock-icon" />
                <span className="mobile-dock-label">{item.short}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
