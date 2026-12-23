import React from 'react';
import { Mail, Download, ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a
            href="#about"
            className="logo-container"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
          >
            <span className="logo-mark" aria-hidden="true">
              {PROFILE.initials}
            </span>
            <span className="logo-meta">
              <span className="logo-name">{PROFILE.name}</span>
              <span className="logo-subtitle">.NET Full Stack &amp; React Developer</span>
            </span>
          </a>
          <p className="footer-tagline">
            Engineering reliable enterprise APIs, modern React interfaces, and scalable Azure cloud solutions.
          </p>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Navigation</h4>
          <ul className="footer-links">
            <li><a href="#about">About</a></li>
            <li><a href="#capabilities">Expertise</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Connect &amp; Resources</h4>
          <div className="footer-social-grid">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="GitHub"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="footer-social-btn"
              aria-label="Email"
            >
              <Mail size={16} />
              <span>Email</span>
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="footer-social-btn primary"
              aria-label="Download Resume"
            >
              <Download size={16} />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
        <div className="footer-bottom-right">
          <span className="footer-built-with">Built with React &amp; Vite</span>
          <button
            type="button"
            className="footer-top-link"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
