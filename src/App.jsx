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
