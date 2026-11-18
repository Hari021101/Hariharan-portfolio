import React, { useState, useEffect } from 'react';
import { GraduationCap, RefreshCw } from 'lucide-react';

export default function Education() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulated data loading effect (e.g. fetching records from API/database)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  const handleReload = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 700);
  };

  const educationList = [
    {
      degree: 'Bachelor of Engineering (B.E.)',
      institution: 'Kings College of Engineering, Pudukkottai, TN, India',
      duration: '2019 – 2023',
      score: 'CGPA: 8.01 / 10',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'St. Joseph’s Matric Hr. Sec School, Thanjavur, TN, India',
      duration: '2018 – 2019',
      score: 'Score: 63.8%',
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC)',
      institution: 'Kalyana Sundaram Hr. Sec School, Thanjavur, TN, India',
      duration: '2016 – 2017',
      score: 'Score: 76.4%',
    },
  ];

  return (
    <div className="education-section-wrapper reveal-on-scroll reveal-slide-left">
      <div className="education-header-flex">
        <h2 className="section-title section-title-sub">
          Education <span className="text-gradient">Background</span>
        </h2>
        <button
          type="button"
          className={`btn-data-reload ${isLoading ? 'is-loading' : ''}`}
          onClick={handleReload}
          title="Simulate data reload"
          aria-label="Reload education data"
        >
          <RefreshCw size={13} className={isLoading ? 'spin-icon' : ''} />
          <span>{isLoading ? 'Loading...' : 'Reload Data'}</span>
        </button>
      </div>

      <div className="glass-panel education-panel" aria-busy={isLoading}>
        {isLoading ? (
          // Shimmer Skeleton Loader Effect while data loads
          Array.from({ length: 3 }).map((_, index) => (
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
          // Actual Data with Staggered Entrance Animation
          educationList.map((item, index) => (
            <div 
              key={index} 
              className="education-item education-item-loaded"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="education-icon-wrap">
                <GraduationCap size={20} className="education-icon" />
              </div>
              <div className="education-details">
                <h3 className="education-degree">{item.degree}</h3>
                <div className="education-institution">{item.institution}</div>
                <div className="education-meta">
                  <span className="education-duration">{item.duration}</span>
                  <span className="education-divider">•</span>
                  <span className="education-score">{item.score}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
