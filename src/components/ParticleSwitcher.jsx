import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Network, Waves, Binary, EyeOff, ChevronUp, Check } from 'lucide-react';

const PARTICLE_MODES = [
  { id: 'antigravity', label: 'Google Antigravity', icon: Waves, desc: 'Flowing wave streamlines' },
  { id: 'constellation', label: 'Neural Network', icon: Network, desc: 'Plexus constellation nodes' },
  { id: 'dust', label: 'Fluid Stardust', icon: Sparkles, desc: 'Magnetic glowing dust' },
  { id: 'matrix', label: 'Cyber Matrix', icon: Binary, desc: 'Binary code stream' },
  { id: 'none', label: 'Plain (Off)', icon: EyeOff, desc: 'No background particles' },
];

export default function ParticleSwitcher({ currentMode, onSelectMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeOption = PARTICLE_MODES.find((m) => m.id === currentMode) || PARTICLE_MODES[0];
  const ActiveIcon = activeOption.icon;

  return (
    <div className="particle-switcher-container" ref={containerRef}>
      {/* Dropup Menu */}
      {isOpen && (
        <div className="particle-switcher-menu glass-panel" role="menu">
          <div className="particle-switcher-header">
            <span className="particle-switcher-title">Background FX</span>
            <span className="particle-switcher-subtitle">Choose interactive particle style</span>
          </div>
          <div className="particle-switcher-list">
            {PARTICLE_MODES.map((option) => {
              const Icon = option.icon;
              const isSelected = option.id === currentMode;
              return (
                <button
                  key={option.id}
                  type="button"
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

      {/* Floating Trigger Button */}
      <button
        type="button"
        className={`particle-switcher-trigger ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Change interactive background style"
        aria-label="Change interactive background style"
      >
        <span className="switcher-pulse-dot"></span>
        <ActiveIcon size={15} className="switcher-icon" />
        <span className="switcher-label">{activeOption.label}</span>
        <ChevronUp size={14} className={`switcher-arrow ${isOpen ? 'rotated' : ''}`} />
      </button>
    </div>
  );
}

