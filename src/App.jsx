import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PortfolioProvider } from './context/PortfolioContext.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import ScrollProgressBar from './components/ScrollProgressBar.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import SpotlightTiltController from './components/SpotlightTiltController.jsx';
import AmbientEffects from './components/AmbientEffects.jsx';
import ScrollBackdropText from './components/ScrollBackdropText.jsx';
import SmoothScroll from './components/SmoothScroll.jsx';
import MotionEffects from './components/MotionEffects.jsx';
import TechMarquee from './components/TechMarquee.jsx';
import ProfileBanner from './components/ProfileBanner.jsx';
import Navbar from './components/Navbar.jsx';
import AdminModal from './components/AdminModal.jsx';
import HeroSection from './sections/HeroSection.jsx';
import AboutSection from './sections/AboutSection.jsx';
import SkillsSection from './sections/SkillsSection.jsx';
import ProjectsSection from './sections/ProjectsSection.jsx';
import ExperienceSection from './sections/ExperienceSection.jsx';
import HobbiesSection from './sections/HobbiesSection.jsx';
import ContactSection from './sections/ContactSection.jsx';
import ParticleTextSection from './components/ParticleTextSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PortfolioProvider>
      <div className={`portfolio-app-root ${loading ? 'is-entrance-active' : 'is-revealed'}`}>
        <AnimatePresence>
          {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        <AmbientEffects />
        {/* Global SVG filter for 3D glossy inflated liquid script typography */}
        <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
          <defs>
            <filter id="liquid-3d-gloss" x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceAlpha" stdDeviation="3.4" result="blur" />
              <feDiffuseLighting in="blur" surfaceScale="5.5" diffuseConstant="0.95" lightingColor="#ffffff" result="diffuse">
                <feDistantLight azimuth="225" elevation="52" />
              </feDiffuseLighting>
              <feComposite in="diffuse" in2="SourceAlpha" operator="in" result="diffuseIn" />
              <feSpecularLighting in="blur" surfaceScale="6.5" specularConstant="1.35" specularExponent="28" lightingColor="#fffdf6" result="spec">
                <fePointLight x="-80" y="-120" z="220" />
              </feSpecularLighting>
              <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
              <feBlend in="SourceGraphic" in2="diffuseIn" mode="multiply" result="shaded" />
              <feComposite in="specIn" in2="shaded" operator="over" result="glossy" />
              <feDropShadow dx="4" dy="8" stdDeviation="6" floodColor="#000000" floodOpacity="0.55" />
            </filter>
            <filter id="liquid-3d-gloss-sm" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceAlpha" stdDeviation="1.8" result="blur" />
              <feDiffuseLighting in="blur" surfaceScale="3.8" diffuseConstant="0.95" lightingColor="#ffffff" result="diffuse">
                <feDistantLight azimuth="225" elevation="55" />
              </feDiffuseLighting>
              <feComposite in="diffuse" in2="SourceAlpha" operator="in" result="diffuseIn" />
              <feSpecularLighting in="blur" surfaceScale="4.4" specularConstant="1.25" specularExponent="24" lightingColor="#fffdf6" result="spec">
                <fePointLight x="-60" y="-90" z="180" />
              </feSpecularLighting>
              <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
              <feBlend in="SourceGraphic" in2="diffuseIn" mode="multiply" result="shaded" />
              <feComposite in="specIn" in2="shaded" operator="over" result="glossy" />
              <feDropShadow dx="2" dy="4" stdDeviation="3.5" floodColor="#000000" floodOpacity="0.42" />
            </filter>
          </defs>
        </svg>
        <ScrollBackdropText />
        <ScrollProgressBar />
        <CustomCursor />
        <SpotlightTiltController />
        <SmoothScroll />
        <MotionEffects />

        <Navbar />
        <AdminModal />

        <main>
          <HeroSection />
          <ProfileBanner />
          <TechMarquee />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <HobbiesSection />
          <ContactSection />
          <ParticleTextSection />
        </main>

        <Footer />
      </div>
    </PortfolioProvider>
  );
}
