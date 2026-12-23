import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Network,
  Waves,
  Wind,
  EyeOff,
  ChevronUp,
  Check,
} from 'lucide-react';

const PARTICLE_MODES = [
  { id: 'flowfield', label: 'Silk Flow', icon: Sparkles, desc: 'Curl-noise luminous trails' },
  { id: 'constellation', label: 'Neural Mesh', icon: Network, desc: 'Synaptic sparks & hub halos' },
  { id: 'aurora', label: 'Silk Aurora', icon: Wind, desc: 'Prismatic ambient light curtains' },
  { id: 'antigravity', label: 'Flow Dashes', icon: Waves, desc: 'Harmonic streamline waves' },
  { id: 'none', label: 'Plain (Off)', icon: EyeOff, desc: 'Minimal static background' },
];

export default function ParticleSwitcher({ currentMode, onSelectMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const activeOption = PARTICLE_MODES.find((m) => m.id === currentMode) || PARTICLE_MODES[0];
  const ActiveIcon = activeOption.icon;

  return (
    <div className="particle-switcher-container" ref={containerRef}>
      {isOpen && (
        <div className="particle-switcher-menu glass-panel" role="menu">
          <div className="particle-switcher-header">
            <span className="particle-switcher-title">Background FX</span>
            <span className="particle-switcher-subtitle">Click anywhere on page for shockwaves</span>
          </div>
          <div className="particle-switcher-list">
            {PARTICLE_MODES.map((option) => {
              const Icon = option.icon;
              const isSelected = option.id === currentMode;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  className={`particle-switcher-option ${isSelected ? 'active' : ''}`}
                  onClick={() => {
                    onSelectMode(option.id);
                    setIsOpen(false);
                  }}
                >
                  <div className="option-icon-box">
                    <Icon size={16} />
                  </div>
                  <div className="option-text-box">
                    <span className="option-name">{option.label}</span>
                    <span className="option-desc">{option.desc}</span>
                  </div>
                  {isSelected && <Check size={15} className="option-check-icon" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        className={`particle-switcher-trigger ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Change interactive background style"
        aria-label="Change interactive background style"
        aria-expanded={isOpen}
      >
        <span className="switcher-pulse-dot"></span>
        <ActiveIcon size={15} className="switcher-icon" />
        <span className="switcher-label">{activeOption.label}</span>
        <ChevronUp size={14} className={`switcher-arrow ${isOpen ? 'rotated' : ''}`} />
      </button>
    </div>
  );
}
