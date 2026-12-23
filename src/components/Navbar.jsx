import React, { useEffect, useState } from 'react';
import {
  Moon,
  Sun,
  Home,
  User,
  Briefcase,
  FolderGit2,
  Cpu,
  Mail,
  ChevronRight,
  ArrowLeft,
  X,
  Download,
  Layers,
} from 'lucide-react';
import ScrollProgressBar from './ScrollProgressBar';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export default function Navbar({ isDark, setIsDark, isMenuOpen, setIsMenuOpen }) {
  const [activeSection, setActiveSection] = useState('about');
  const [isScrolled, setIsScrolled] = useState(false);

  // Lock body scroll & close on Escape when mobile menu is open
  useEffect(() => {
    if (!isMenuOpen) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen, setIsMenuOpen]);

  // Close menu on screen resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen, setIsMenuOpen]);

  // ScrollSpy to highlight active section & header elevation
  useEffect(() => {
    const sections = ['about', 'capabilities', 'experience', 'projects', 'skills', 'contact'];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 190;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const desktopNavItems = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const mobileNavItems = [
    { label: 'Home', href: '#', icon: Home, isHome: true },
    { label: 'About', href: '#about', icon: User, id: 'about' },
    { label: 'Expertise', href: '#capabilities', icon: Layers, id: 'capabilities' },
    { label: 'Experience', href: '#experience', icon: Briefcase, id: 'experience' },
    { label: 'Projects', href: '#projects', icon: FolderGit2, id: 'projects' },
    { label: 'Skills', href: '#skills', icon: Cpu, id: 'skills' },
    { label: 'Contact', href: '#contact', icon: Mail, id: 'contact' },
  ];

  const handleNavClick = (e, item) => {
    if (item.isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
        <a
          href="#"
          className="logo-container"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setIsMenuOpen(false);
          }}
        >
          <span className="logo-mark" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span className="logo-meta">
            <span className="logo-name">{PROFILE.name}</span>
            <span className="logo-subtitle">.NET &amp; React Developer</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="header-actions">
          <nav className="nav-links" aria-label="Primary navigation">
            {desktopNavItems.map((item) => {
              const isActive =
                activeSection === item.id ||
                (item.id === 'about' && activeSection === 'capabilities');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="btn nav-resume-btn"
            title="Download Resume (PDF)"
          >
            <Download size={14} />
            <span>Resume</span>
          </a>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            className="theme-toggle-btn btn btn-secondary"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? (
              <Sun size={18} className="theme-icon sun-icon" />
            ) : (
              <Moon size={18} className="theme-icon moon-icon" />
            )}
          </button>

          {/* Animated 3-Bar Hamburger Toggle Button */}
          <button
            type="button"
            className={`hamburger-btn ${isMenuOpen ? 'is-active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <span className="hamburger-box">
              <span className="hamburger-line line-top"></span>
              <span className="hamburger-line line-middle"></span>
              <span className="hamburger-line line-bottom"></span>
            </span>
          </button>
        </div>

        {/* Scroll Reading Progress Bar attached to Header */}
        <ScrollProgressBar />
      </header>

      {/* Mobile Menu Backdrop */}
      <div
        className={`mobile-backdrop ${isMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Modern Slide-over Mobile Drawer */}
      <aside
        id="mobile-navigation-drawer"
        className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}
        aria-hidden={!isMenuOpen}
        aria-label="Mobile navigation"
      >
        <div className="mobile-menu-inner">
          <div className="mobile-menu-header">
            <button
              type="button"
              className="mobile-back-btn"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Back to page"
            >
              <ArrowLeft size={18} />
              <span>Back</span>
            </button>

            <button
              type="button"
              className="mobile-close-btn"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="mobile-nav-links" aria-label="Mobile links">
            {mobileNavItems.map((item, index) => {
              const Icon = item.icon;
              const isItemActive = !item.isHome && activeSection === item.id;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`mobile-nav-link ${item.isHome ? 'mobile-nav-link-home' : ''} ${isItemActive ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, item)}
                  style={{ animationDelay: `${index * 0.04}s` }}
                >
                  <div className="mobile-nav-link-left">
                    <span className="mobile-nav-icon">
                      <Icon size={18} />
                    </span>
                    <span className="mobile-nav-label">{item.label}</span>
                  </div>
                  <ChevronRight size={16} className="mobile-nav-arrow" />
                </a>
              );
            })}
          </nav>

          <div className="mobile-menu-footer">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-primary mobile-cta-btn"
              onClick={() => setIsMenuOpen(false)}
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>

            <div className="mobile-social-row">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-social-btn"
                aria-label="GitHub"
              >
                <GitHubIcon size={17} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-social-btn"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={17} />
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="mobile-theme-row">
              <span className="mobile-theme-label">
                Appearance: <strong>{isDark ? 'Dark Mode' : 'Light Mode'}</strong>
              </span>
              <button
                type="button"
                onClick={() => setIsDark(!isDark)}
                className="btn btn-secondary mobile-theme-btn"
                aria-label="Toggle color theme"
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
