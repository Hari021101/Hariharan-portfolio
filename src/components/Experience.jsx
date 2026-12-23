import React, { useState, useEffect, useRef } from 'react';
import {
  Award,
  ChevronDown,
  CheckCircle2,
  Briefcase,
  Calendar,
  Building2,
} from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  const [expandedRoles, setExpandedRoles] = useState({
    cots: false,
    ufacts: false,
  });
  const [timelineProgress, setTimelineProgress] = useState(0);
  const timelineRef = useRef(null);

  useEffect(() => {
    const updateProgress = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.65;
      const raw = (viewportMid - rect.top) / rect.height;
      setTimelineProgress(Math.max(0, Math.min(1, raw)));
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const toggleRole = (roleKey) => {
    setExpandedRoles((prev) => ({
      ...prev,
      [roleKey]: !prev[roleKey],
    }));
  };

  return (
    <section id="experience" className="section">
      <div className="section-header-block reveal-on-scroll">
        <span className="section-eyebrow">Career Journey</span>
        <h2 className="section-title">
          Professional <span className="text-gradient">Experience</span>
        </h2>
        <p className="section-subtitle">
          Track record of shipping reliable, enterprise-scale software across manufacturing, insurance, and logistics.
        </p>
      </div>

      <div className="timeline" ref={timelineRef}>
        <div
          className="timeline-progress-beam"
          style={{ height: `${(timelineProgress * 100).toFixed(1)}%` }}
          aria-hidden="true"
        >
          <span className="timeline-beam-tip"></span>
        </div>
        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="timeline-item glass-panel reveal-on-scroll reveal-slide-right"
          >
            <div className="timeline-dot" aria-hidden="true">
              {exp.isCurrent && <span className="timeline-dot-pulse"></span>}
            </div>

            <div className="exp-top-row">
              <div className="exp-identity">
                <div className={`exp-monogram ${exp.type === 'training' ? 'training' : ''}`} aria-hidden="true">
                  {exp.monogram}
                </div>
                <div className="exp-header-info">
                  <div className="exp-badge-row">
                    <span className="exp-company-badge">
                      {exp.type === 'training' ? <Award size={13} /> : <Briefcase size={13} />}
                      <span>{exp.badge}</span>
                    </span>
                    {exp.isCurrent && (
                      <span className="exp-live-badge">
                        <span className="exp-live-dot"></span>
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <div className="exp-company">
                    <Building2 size={15} />
                    <span>{exp.company}</span>
                  </div>
                </div>
              </div>

              <div className="exp-date-group">
                <div className="exp-date">
                  <Calendar size={14} />
                  <span>{exp.periodLabel}</span>
                </div>
                <span className="exp-duration-pill">{exp.duration}</span>
              </div>
            </div>

            {exp.domainTags && (
              <div className="exp-domain-row">
                {exp.domainTags.map((domain) => (
                  <span key={domain} className="exp-domain-chip">
                    {domain}
                  </span>
                ))}
              </div>
            )}

            {/* Full-time Engagement Cards */}
            {exp.engagements && (
              <div className="exp-engagements-stack">
                {exp.engagements.map((eng) => {
                  const isExpanded = !!expandedRoles[eng.id];
                  return (
                    <div key={eng.id} className="exp-subproject-card">
                      <div className="exp-subproject-header">
                        <div>
                          <h4 className="exp-subproject-title">{eng.title}</h4>
                          <span className="exp-subproject-client">{eng.client}</span>
                        </div>
                        <div className="exp-subproject-meta">
                          <span className="exp-subproject-duration">{eng.periodLabel}</span>
                          <span className="exp-subproject-tenure">{eng.duration}</span>
                        </div>
                      </div>

                      {eng.metrics && (
                        <div className="exp-metrics-row">
                          {eng.metrics.map((metric) => (
                            <span key={metric} className="exp-metric-pill">
                              {metric}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="skill-tags exp-tech-tags">
                        {eng.tags.map((tag) => (
                          <span key={tag} className="skill-tag">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="exp-overview-text">{eng.overview}</p>

                      {/* Always visible top highlights */}
                      <ul className="exp-highlights-list">
                        {eng.bullets.slice(0, 2).map((item, idx) => (
                          <li key={idx}>
                            <CheckCircle2 size={16} className="responsibility-bullet-icon" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Progressive disclosure toggle */}
                      {eng.bullets.length > 2 && (
                        <>
                          <div className="project-toggle-container">
                            <button
                              type="button"
                              className={`btn-view-more ${isExpanded ? 'active' : ''}`}
                              onClick={() => toggleRole(eng.id)}
                              aria-expanded={isExpanded}
                            >
                              <span className="btn-view-more-text">
                                {isExpanded
                                  ? 'Hide Roles & Responsibilities'
                                  : `View All Roles & Contributions (${eng.bullets.length - 2} more)`}
                              </span>
                              <ChevronDown
                                size={18}
                                className={`btn-view-more-icon ${isExpanded ? 'rotated' : ''}`}
                              />
                            </button>
                          </div>

                          <div className={`project-details-collapse ${isExpanded ? 'expanded' : ''}`}>
                            <div className="project-details-inner">
                              <ul className="exp-highlights-list">
                                {eng.bullets.slice(2).map((item, idx) => (
                                  <li key={idx}>
                                    <CheckCircle2 size={16} className="responsibility-bullet-icon" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Training & Internship Layout */}
            {exp.highlights && (
              <div className="exp-desc">
                <div className="skill-tags exp-tech-tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="skill-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <ul className="exp-highlights-list">
                  {exp.highlights.map((item) => (
                    <li key={item.label}>
                      <CheckCircle2 size={16} className="responsibility-bullet-icon" />
                      <span>
                        <strong className="exp-highlight-strong">{item.label}:</strong> {item.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {exp.certificate && (
                  <div className="certificate-badge-box">
                    <Award size={22} className="certificate-icon" />
                    <span className="certificate-text">
                      <strong>Certified:</strong> {exp.certificate}
                    </span>
                  </div>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
