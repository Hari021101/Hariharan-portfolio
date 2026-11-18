import React, { useState, useEffect } from 'react';
import { ChevronRight, Briefcase, Award, Sparkles, Terminal } from 'lucide-react';
import profileImage from '../assets/HariHaran Profile Pic.webp';

const ROLES = [
  '.NET Full Stack Developer',
  'React.js Developer',
  'ASP.NET Core & C# Specialist',
  'Cloud & Azure Architect',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullRole = ROLES[roleIndex];
    let timer;

    if (!isDeleting) {
      // Typing mode
      if (displayText.length < currentFullRole.length) {
        timer = setTimeout(() => {
          setDisplayText(currentFullRole.substring(0, displayText.length + 1));
        }, 75);
      } else {
        // Finished typing word, pause before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    } else {
      // Deleting mode
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentFullRole.substring(0, displayText.length - 1));
        }, 40);
      } else {
        // Finished deleting, move to next role
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="about" className="section hero">
      <div className="hero-inner">
        <div className="hero-content reveal-on-scroll">
          <div className="hero-status-pill">
            <span className="status-dot"></span> 
            <Sparkles size={13} className="hero-pill-icon" />
            <span>Available for New Opportunities</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="text-gradient">Hariharan M</span>
          </h1>

          <div className="hero-roles-wrap">
            <div className="hero-primary-role">
              <span className="typewriter-prefix">
                <Terminal size={18} className="role-terminal-icon" />
              </span>
              <span className="typewriter-text">{displayText}</span>
              <span className="typewriter-cursor"></span>
            </div>
            
            <div className="hero-meta-badges">
              <span className="hero-meta-badge highlight">
                <Award size={14} /> 3+ Years of Experience in Microsoft Tech
              </span>
              <span className="hero-meta-badge">
                <Briefcase size={14} /> Insurance, Logistics & Manufacturing
              </span>
            </div>
          </div>

          <p className="hero-desc">
            Full Stack Developer specializing in building high-performance enterprise applications with ASP.NET Core, C#, React.js, SQL Server, and Microsoft Azure. Experienced across the full software lifecycle — from clean architecture API design and reactive frontends to cloud deployments, performance optimization, and mission-critical production support.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary btn-glow">
              <span>Explore Projects</span>
              <ChevronRight size={18} className="btn-icon-shift" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Get in Touch</span>
            </a>
          </div>
        </div>

        <div className="hero-image-container reveal-on-scroll reveal-scale">
          <div className="hero-image-glow-ring"></div>
          <div className="hero-orbital-ring"></div>
          
          <div className="hero-avatar-wrapper">
            <img 
              src={profileImage} 
              alt="Hariharan M - Full Stack Developer" 
              className="hero-image" 
              fetchPriority="high" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
