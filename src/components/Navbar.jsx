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

export default function Navbar() {
  const { data, theme, toggleTheme, setIsAdminOpen } = usePortfolio();
  const { profile } = data;
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [dockMinimized, setDockMinimized] = useState(false);
  const [navEngaged, setNavEngaged] = useState(false);
  const desktopPillRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const downDeltaRef = useRef(0);
  const upDeltaRef = useRef(0);
  const programmaticScrollRef = useRef(false);
  const programmaticTimerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const delta = scrollY - lastScrollYRef.current;
      setScrolled(scrollY > 40);

      // iOS Safari expand / collapse mobile dock on scroll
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
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
    };
  }, []);

  // Cursor-tracking ambient glow inside the Liquid Glass desktop pill
  const handlePillPointerMove = (e) => {
    const el = desktopPillRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--gx', `${x}%`);
    el.style.setProperty('--gy', `${y}%`);
    el.style.setProperty('--ga', '1');
  };

  const handlePillPointerLeave = () => {
    const el = desktopPillRef.current;
    if (el) el.style.setProperty('--ga', '0');
    setNavEngaged(false);
  };

  const handleNavClick = (id) => {
    setActiveSection(id);
    setDockMinimized(false);
    programmaticScrollRef.current = true;
    if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
    programmaticTimerRef.current = setTimeout(() => {
      programmaticScrollRef.current = false;
    }, 750);
  };

  const nameUpper = (profile.name || 'Milan Raj').toUpperCase();

  return (
    <>
      <header className={`floating-nav-header ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-container">
          {/* Left Brand Logo Capsule */}
          <a
            href="#home"
            className="brand-logo liquid-logo-capsule"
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

          {/* Center Desktop Liquid Glass Dock with Cursor Glow & Sliding Indicator */}
          <nav
            ref={desktopPillRef}
            className={`desktop-nav liquid-glass-pill ${navEngaged ? 'engaged' : ''}`}
            aria-label="Main Navigation"
            onPointerEnter={() => setNavEngaged(true)}
            onPointerMove={handlePillPointerMove}
            onPointerLeave={handlePillPointerLeave}
          >
            <div className="nav-ambient-glow" aria-hidden="true" />
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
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
                      className="liquid-sliding-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="nav-link-text">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Sliding Orb Theme Toggle, CMS, CTA */}
          <div className="nav-cta-wrap">
            <button
              type="button"
              className={`liquid-theme-toggle ${theme === 'light' ? 'is-light' : ''}`}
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
              className="admin-nav-trigger"
              onClick={() => setIsAdminOpen(true)}
              title="Open Live Portfolio CMS / Admin"
            >
              <Sliders size={14} />
              <span>CMS</span>
            </button>

            <a
              href="#contact"
              className="talk-button"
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

      {/* Mobile Floating Liquid Glass Dock with Expand/Collapse on Scroll */}
      <nav
        className={`mobile-liquid-dock ${dockMinimized ? 'minimized' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div className="mobile-dock-inner">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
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
                    className="mobile-sliding-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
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
