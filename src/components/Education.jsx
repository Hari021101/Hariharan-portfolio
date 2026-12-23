import React, { useState, useEffect, useRef } from 'react';
import { GraduationCap, RefreshCw, Award } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

export default function Education() {
  const [isLoading, setIsLoading] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setIsLoading(false);
    }, 550);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleReload = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsLoading(true);
    timerRef.current = setTimeout(() => {
      setIsLoading(false);
    }, 650);
  };

  return (
    <div className="education-section-wrapper reveal-on-scroll reveal-slide-left">
      <div className="education-header-flex">
        <h3 className="sub-panel-heading">
          Education <span className="text-gradient">Background</span>
        </h3>
        <button
          type="button"
          className={`btn-data-reload ${isLoading ? 'is-loading' : ''}`}
          onClick={handleReload}
          title="Replay skeleton loading effect"
          aria-label="Reload education data"
        >
          <RefreshCw size={13} className={isLoading ? 'spin-icon' : ''} />
          <span>{isLoading ? 'Loading...' : 'Reload'}</span>
        </button>
      </div>

      <div className="glass-panel education-panel" aria-busy={isLoading}>
        {isLoading ? (
          Array.from({ length: EDUCATION_LIST.length }).map((_, index) => (
            <div key={`edu-skeleton-${index}`} className="education-item education-skeleton-item">
              <div className="skeleton-icon-box skeleton-shimmer"></div>
              <div className="education-details">
                <div className="skeleton-line skeleton-title skeleton-shimmer"></div>
                <div className="skeleton-line skeleton-subtitle skeleton-shimmer"></div>
                <div className="skeleton-meta-row">
                  <div className="skeleton-line skeleton-pill skeleton-shimmer"></div>
                  <div className="skeleton-line skeleton-pill skeleton-pill-sm skeleton-shimmer"></div>
                </div>
              </div>
            </div>
          ))
        ) : (
          EDUCATION_LIST.map((item, index) => (
            <div
              key={item.degree}
              className="education-item education-item-loaded"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="education-icon-wrap" aria-hidden="true">
                <GraduationCap size={20} className="education-icon" />
              </div>
              <div className="education-details">
                <span className="education-level-chip">{item.badge}</span>
                <h4 className="education-degree">{item.degree}</h4>
                <div className="education-institution">{item.institution}</div>
                <div className="education-meta">
                  <span className="education-duration">{item.duration}</span>
                  <span className="education-divider" aria-hidden="true">
                    •
                  </span>
                  <span className="education-score">{item.score}</span>
                </div>
              </div>
            </div>
          ))
        )}

        <div className="education-cert-strip">
          <Award size={18} className="certificate-icon" />
          <div>
            <strong>Certified Full-Stack Training:</strong>{' '}
            <span>.NET Full Stack Development with React — RVS Consulting, Thanjavur</span>
          </div>
        </div>
      </div>
    </div>
  );
}
