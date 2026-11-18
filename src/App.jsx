import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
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
import useScrollReveal from './hooks/useScrollReveal';

function App() {
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [particleMode, setParticleMode] = useState(() => localStorage.getItem('particle_mode') || 'antigravity');

  // Sync particle preference
  useEffect(() => {
    localStorage.setItem('particle_mode', particleMode);
  }, [particleMode]);

  // Initialize scroll reveal observer
  useScrollReveal();

  // Smooth scroll
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => { document.documentElement.style.scrollBehavior = 'auto'; };
  }, []);

  // Theme effect
  useEffect(() => {
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="app-container">
      {/* Interactive Cursor Spotlight Glow */}
      <CursorSpotlight />

      {/* Dynamic Animated Ambient Background Elements */}
      <div className="bg-mesh" aria-hidden="true">
        {/* Dynamic Multi-Mode Particle Background */}
        <ParticleBackground mode={particleMode} isDark={isDark} />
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

      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        
        {/* Education & Contact Section */}
        <section id="contact" className="section">
          <div className="grid-2">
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
