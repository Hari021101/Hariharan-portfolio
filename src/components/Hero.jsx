import React, { useState, useEffect } from 'react';
import {
  ChevronRight,
  Briefcase,
  Award,
  Terminal,
  Download,
  Mail,
  MapPin,
  ArrowDown,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import profileImage from '../assets/HariHaran Profile Pic.webp';
import { PROFILE, IMPACT_STATS } from '../data/portfolioData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayText(PROFILE.roles[0]);
      return undefined;
    }

    const currentFullRole = PROFILE.roles[roleIndex];
    let timer;

    if (!isDeleting) {
      if (displayText.length < currentFullRole.length) {
        timer = setTimeout(() => {
          setDisplayText(currentFullRole.substring(0, displayText.length + 1));
        }, 68);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2100);
      }
    } else if (displayText.length > 0) {
      timer = setTimeout(() => {
        setDisplayText(currentFullRole.substring(0, displayText.length - 1));
      }, 36);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="about" className="section hero">
      <div className="hero-inner">
        <div className="hero-content reveal-on-scroll is-revealed">
          <div className="hero-eyebrow-row">
            <div className="hero-status-pill">
              <span className="status-dot"></span>
              <span>{PROFILE.availability}</span>
            </div>
            <span className="hero-location-pill">
              <MapPin size={13} />
              <span>{PROFILE.location}</span>
            </span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="text-gradient">{PROFILE.name}</span>
          </h1>

          <div className="hero-roles-wrap">
            <div className="hero-primary-role" aria-live="off">
              <span className="typewriter-prefix" aria-hidden="true">
                <Terminal size={18} className="role-terminal-icon" />
              </span>
              <span className="typewriter-text">{displayText || PROFILE.roles[0]}</span>
              <span className="typewriter-cursor" aria-hidden="true"></span>
            </div>

            <div className="hero-meta-badges">
              <span className="hero-meta-badge highlight">
                <Award size={14} /> {PROFILE.experienceLabel}
              </span>
              <span className="hero-meta-badge">
                <Briefcase size={14} /> {PROFILE.domainsLabel}
              </span>
            </div>
          </div>

          <p className="hero-desc">{PROFILE.bio}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary btn-glow">
              <span>Explore Projects</span>
              <ChevronRight size={18} className="btn-icon-shift" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-secondary btn-resume"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>
            <a href="#contact" className="btn btn-ghost">
              <span>Get in Touch</span>
            </a>
          </div>

          <div className="hero-social-row" aria-label="Social links">
            <span className="hero-social-label">Connect</span>
            <span className="hero-social-divider" aria-hidden="true"></span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hero-social-link"
              aria-label="Send email"
              title={PROFILE.email}
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="hero-image-container reveal-on-scroll reveal-scale is-revealed">
          <div className="hero-image-glow-ring" aria-hidden="true"></div>
          <div className="hero-orbital-ring" aria-hidden="true"></div>
          <div className="hero-orbital-ring-inner" aria-hidden="true"></div>

          <div className="hero-avatar-wrapper">
            <img
              src={profileImage}
              alt="Hariharan M - .NET Full Stack & React Developer"
              className="hero-image"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>

      {/* Executive Impact Metrics Strip */}
      <div className="impact-stats-grid reveal-on-scroll">
        {IMPACT_STATS.map((stat) => (
          <div key={stat.label} className="impact-stat-card glass-panel">
            <span className="impact-stat-value text-gradient">{stat.value}</span>
            <span className="impact-stat-label">{stat.label}</span>
            <span className="impact-stat-detail">{stat.detail}</span>
          </div>
        ))}
      </div>

      <a href="#capabilities" className="hero-scroll-cue" aria-label="Scroll to core capabilities">
        <ArrowDown size={15} />
        <span>Scroll to explore</span>
      </a>
    </section>
  );
}
