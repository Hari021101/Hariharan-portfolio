import React, { useRef, useState } from 'react';
import profileImage from '../assets/HariHaran Profile Pic.webp';

/**
 * Interactive 3D Desktop Hero Portrait Stage:
 * - Gyroscopic cursor-tracking 3D tilt (desktop hover pointers)
 * - Rotating conic holographic border ring (accelerates on hover)
 * - Dynamic specular watch-crystal glass sheen following cursor
 * - Triple precision orbital rings with dual glowing satellite nodes
 * - Subtle expanding hover pulse halo & smooth portrait zoom
 * - Zero cluttered floating tech chips
 */
export default function HeroAvatarStage({ name = 'Hariharan M' }) {
  const stageRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const el = stageRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;

    const maxTilt = 12;
    el.style.setProperty('--av-rx', `${(-ny * maxTilt * 2).toFixed(2)}deg`);
    el.style.setProperty('--av-ry', `${(nx * maxTilt * 2).toFixed(2)}deg`);
    el.style.setProperty('--av-px', `${((x / rect.width) * 100).toFixed(1)}%`);
    el.style.setProperty('--av-py', `${((y / rect.height) * 100).toFixed(1)}%`);
    el.style.setProperty('--av-shift-x', `${(nx * 14).toFixed(1)}px`);
    el.style.setProperty('--av-shift-y', `${(ny * 14).toFixed(1)}px`);
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--av-rx', '0deg');
    el.style.setProperty('--av-ry', '0deg');
    el.style.setProperty('--av-px', '50%');
    el.style.setProperty('--av-py', '30%');
    el.style.setProperty('--av-shift-x', '0px');
    el.style.setProperty('--av-shift-y', '0px');
  };

  return (
    <div
      ref={stageRef}
      className={`hero-image-container reveal-on-scroll reveal-scale is-revealed ${isHovered ? 'is-hovered' : ''}`}
      data-reveal-static
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {/* Ambient blooming aurora glow behind stage */}
      <div className="hero-image-glow-ring" aria-hidden="true"></div>
      <div className="hero-hover-shockwave" aria-hidden="true"></div>

      {/* 3D Gyroscope Tilting Stage */}
      <div className="hero-stage-3d">
        {/* Outer dashed orbit with dual glowing satellites */}
        <div className="hero-orbital-ring" aria-hidden="true">
          <span className="orbit-satellite sat-cyan"></span>
          <span className="orbit-satellite sat-violet"></span>
        </div>

        {/* Counter-rotating segmented arc */}
        <div className="hero-orbital-ring-inner" aria-hidden="true"></div>

        {/* Architectural reticle frame ticks (reveal crisply on hover) */}
        <div className="hero-reticle-ticks" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Floating Portrait with Holographic Rotating Ring & Specular Glass Lens */}
        <div className="hero-avatar-wrapper">
          <div className="hero-holo-border" aria-hidden="true"></div>
          <div className="hero-image-frame">
            <img
              src={profileImage}
              alt={`${name} - .NET Full Stack & React Developer`}
              className="hero-image"
              fetchPriority="high"
            />
            <div className="hero-glass-sheen" aria-hidden="true"></div>
            <div className="hero-vignette-ring" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

