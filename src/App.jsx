import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorSpotlight from './components/CursorSpotlight';
import BackToTop from './components/BackToTop';
import ParticleBackground from './components/ParticleBackground';
import ParticleSwitcher from './components/ParticleSwitcher';
import TechMarquee from './components/TechMarquee';
import ClickRipple from './components/ClickRipple';
import useScrollReveal from './hooks/useScrollReveal';
import useInteractiveMotion from './hooks/useInteractiveMotion';

function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('portfolio_theme') !== 'light';
    } catch {
      return true;
    }
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [particleMode, setParticleMode] = useState(() => {
    try {
      return localStorage.getItem('particle_fx_mode') || 'constellation';
    } catch {
      return 'constellation';
    }
  });

  // Persist particle preference
  useEffect(() => {
    try {
      localStorage.setItem('particle_fx_mode', particleMode);
    } catch {
      // ignore storage errors
    }
  }, [particleMode]);

  // Initialize scroll reveal & interactive pointer motion
  useScrollReveal();
  useInteractiveMotion();

  // Persist theme & update browser chrome theme-color
  useEffect(() => {
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isDark ? '#07090f' : '#f6f8fc');
    }

    try {
      localStorage.setItem('portfolio_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  return (
    <div className="app-container">
      {/* Accessible Skip Link */}
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Interactive Cursor Spotlight Glow & Click Ripples */}
      <CursorSpotlight />
      <ClickRipple />

      {/* Dynamic Animated Ambient Background Elements */}
      <div className="bg-mesh" aria-hidden="true">
        <ParticleBackground mode={particleMode} isDark={isDark} />
        <div className="bg-grid-pattern"></div>
        <div className="bg-orb bg-orb-1"></div>
        <div className="bg-orb bg-orb-2"></div>
        <div className="bg-orb bg-orb-3"></div>
      </div>

      <Navbar
        isDark={isDark}
        setIsDark={setIsDark}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      <main id="main-content">
        <Hero />
        <Capabilities />
        <TechMarquee />
        <Experience />
        <Projects />
        <Skills />

        {/* Education & Contact Section */}
        <section id="contact" className="section">
          <div className="section-header-block reveal-on-scroll">
            <span className="section-eyebrow">Background & Inquiries</span>
            <h2 className="section-title">
              Education & <span className="text-gradient">Let&apos;s Connect</span>
            </h2>
            <p className="section-subtitle">
              Academic foundation, certifications, and direct channels for full-stack roles, collaborations, or technical discussions.
            </p>
          </div>
          <div className="contact-edu-grid">
            <Education />
            <Contact />
          </div>
        </section>
      </main>

      <Footer />

      {/* Interactive Particle Background Switcher */}
      <ParticleSwitcher currentMode={particleMode} onSelectMode={setParticleMode} />

      {/* Floating Back to Top Button */}
      <BackToTop />
    </div>
  );
}

export default App;
