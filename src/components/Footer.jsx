import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

export default function Footer() {
  const { data } = usePortfolio();
  const { profile } = data;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="cinematic-footer">
      <div className="footer-top-accent" />

      <div className="footer-shell">
        <div className="footer-main-row">
          <div className="footer-brand-col">
            <div className="footer-brand">
              <span className="brand-badge">{profile.initials || 'MR'}</span>
              <span className="brand-title">
                {profile.name.toUpperCase()}<span className="brand-dot">.</span>
              </span>
            </div>
            <p className="footer-motto">
              {data.footer?.motto ||
                'Engineering intelligent systems, generative AI integrations, and cinematic 3D digital experiences.'}
            </p>
          </div>

          <div className="footer-links-col">
            <span className="footer-group-title">SITEMAP</span>
            <nav aria-label="Footer navigation">
              <ul className="footer-nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#hobbies">Hobbies</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </nav>
          </div>

          <div className="footer-social-col">
            <span className="footer-group-title">CONNECT</span>
            <ul className="footer-social-links">
              <li>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} aria-label="Email">
                  <Mail size={16} />
                  <span>Email</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-row">
          <div className="footer-copyright">
            © {new Date().getFullYear()} {profile.name.toUpperCase()}. ALL RIGHTS RESERVED.
          </div>

          <div className="footer-tag">
            <Sparkles size={12} className="tag-sparkle" />
            <span>{data.footer?.tagline || 'DESIGNED WITH LIQUID GLASS & 3D WEBGL'}</span>
          </div>

          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Back to Top"
          >
            <span>TOP</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
