import React, { useState, useRef, useEffect } from 'react';
import {
  ExternalLink,
  Globe,
  ChevronDown,
  Layers,
  CheckCircle2,
  ArrowRight,
  Workflow,
  ShoppingBag,
  Activity,
  Headphones,
  Speaker,
  Radio,
  ShieldCheck,
  Bot,
  Database,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

function ProjectVisualHeader({ project }) {
  const isBeatBox = project.id === 'beatbox';
  return (
    <div className={`project-visual-banner visual-${project.accent}`} aria-hidden="true">
      <div className="visual-grid-overlay"></div>
      <div className="visual-window">
        <div className="visual-window-bar">
          <span className="visual-dot red"></span>
          <span className="visual-dot amber"></span>
          <span className="visual-dot green"></span>
          <span className="visual-window-url">
            {isBeatBox
              ? 'office-project-beat-box-front-end.vercel.app'
              : 'revenuemetrics.onrender.com'}
          </span>
          <span className="visual-live-pill">
            <span className="visual-live-dot"></span>
            {project.status}
          </span>
        </div>

        {isBeatBox ? (
          <div className="visual-preview-body preview-ecommerce">
            <div className="preview-col preview-main">
              <div className="preview-top-meta">
                <div className="preview-brand-row">
                  <ShoppingBag size={14} className="preview-brand-icon" />
                  <span>BeatBox Storefront</span>
                </div>
                <span className="preview-signal-badge">
                  <Radio size={11} className="preview-pulse-icon" />
                  <span>Real-time Order Hub</span>
                </span>
              </div>

              <div className="preview-product-grid">
                <div className="preview-product-card">
                  <div className="pp-icon-box">
                    <Headphones size={16} />
                  </div>
                  <div className="pp-info">
                    <span className="pp-name">Studio Audio</span>
                    <span className="pp-meta">Catalog &amp; Cart</span>
                  </div>
                </div>
                <div className="preview-product-card active">
                  <div className="pp-icon-box accent">
                    <Speaker size={16} />
                  </div>
                  <div className="pp-info">
                    <span className="pp-name">Admin Console</span>
                    <span className="pp-meta">Inventory Live</span>
                  </div>
                </div>
                <div className="preview-product-card">
                  <div className="pp-icon-box">
                    <Bot size={16} />
                  </div>
                  <div className="pp-info">
                    <span className="pp-name">AI Assistant</span>
                    <span className="pp-meta">Smart Help</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="preview-col preview-side">
              <span className="preview-tag">
                <ShieldCheck size={12} />
                <span>JWT Auth</span>
              </span>
              <span className="preview-tag accent">
                <Radio size={12} />
                <span>SignalR Live</span>
              </span>
              <span className="preview-tag">
                <Bot size={12} />
                <span>AI Chatbot</span>
              </span>
            </div>
          </div>
        ) : (
          <div className="visual-preview-body preview-pipeline">
            <div className="pipeline-nodes">
              <span className="pipe-node">HubSpot</span>
              <span className="pipe-node">Stripe</span>
              <span className="pipe-node">GCal</span>
            </div>
            <div className="pipeline-connector">
              <span className="pipe-pulse"></span>
            </div>
            <div className="pipeline-engine">
              <Activity size={14} className="preview-pulse-icon" />
              <div className="pipe-engine-meta">
                <span>.NET 9 Sync Worker</span>
                <span className="pipe-status-sub">Idempotent Upsert • 200 OK</span>
              </div>
            </div>
            <div className="pipeline-connector">
              <span className="pipe-pulse delay"></span>
            </div>
            <div className="pipeline-db">
              <Database size={14} />
              <span>PostgreSQL</span>
            </div>
            <div className="pipeline-sparkline" aria-hidden="true">
              <span style={{ height: '38%' }}></span>
              <span style={{ height: '62%' }}></span>
              <span style={{ height: '48%' }}></span>
              <span style={{ height: '84%' }}></span>
              <span style={{ height: '72%' }}></span>
              <span style={{ height: '100%' }}></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState({
    beatbox: false,
    revenuemetrics: false,
  });
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const toggleProject = (id) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const fullstackCount = PROJECTS.filter((p) => p.category === 'fullstack').length;
  const backendCount = PROJECTS.filter((p) => p.category === 'backend').length;

  const filterTabs = [
    { id: 'all', label: 'All Projects', count: PROJECTS.length },
    { id: 'fullstack', label: 'Full-Stack & React', count: fullstackCount },
    { id: 'backend', label: 'Backend & APIs', count: backendCount },
  ];

  const handleCategoryChange = (tabId) => {
    if (tabId === activeCategory) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsLoading(true);
    setActiveCategory(tabId);
    timerRef.current = setTimeout(() => {
      setIsLoading(false);
    }, 320);
  };

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const skeletonCount = filteredProjects.length || 1;

  return (
    <section id="projects" className="section">
      <div className="section-header-block reveal-on-scroll">
        <span className="section-eyebrow">Featured Work</span>
        <h2 className="section-title">
          Personal Learning <span className="text-gradient">Projects</span>
        </h2>
        <p className="section-subtitle">
          Real-world applications showcasing modern clean architecture, full-stack .NET &amp; React engineering, and cloud integrations.
        </p>
      </div>

      {/* Interactive Category Filter Tabs */}
      <div className="project-filter-tabs reveal-on-scroll" role="tablist" aria-label="Filter projects by category">
        {filterTabs.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`project-filter-tab ${isActive ? 'active' : ''}`}
              onClick={() => handleCategoryChange(tab.id)}
            >
              <span>{tab.label}</span>
              <span className="filter-tab-count">{tab.count}</span>
            </button>
          );
        })}
      </div>

      <div className="projects-container reveal-on-scroll" aria-busy={isLoading}>
        {isLoading
          ? Array.from({ length: skeletonCount }).map((_, idx) => (
              <div
                key={`project-skeleton-${idx}`}
                className="project-card glass-panel project-skeleton-card"
              >
                <div className="skeleton-banner skeleton-shimmer"></div>
                <div className="skeleton-project-header">
                  <div className="skeleton-line skeleton-badge skeleton-shimmer"></div>
                  <div className="skeleton-line skeleton-project-title skeleton-shimmer"></div>
                  <div className="skeleton-line skeleton-project-subtitle skeleton-shimmer"></div>
                </div>
                <div className="skeleton-line skeleton-project-desc-line skeleton-shimmer"></div>
                <div className="skeleton-line skeleton-project-desc-line-short skeleton-shimmer"></div>
                <div className="skeleton-project-tags">
                  <div className="skeleton-line skeleton-project-tag skeleton-shimmer"></div>
                  <div className="skeleton-line skeleton-project-tag skeleton-shimmer"></div>
                  <div className="skeleton-line skeleton-project-tag skeleton-shimmer"></div>
                  <div className="skeleton-line skeleton-project-tag skeleton-shimmer"></div>
                </div>
              </div>
            ))
          : filteredProjects.map((project, index) => {
              const isExpanded = !!expandedProjects[project.id];
              return (
                <article
                  key={`${activeCategory}-${project.id}`}
                  className="project-card glass-panel project-card-enter"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Visual Architecture Preview Banner */}
                  <ProjectVisualHeader project={project} />

                  <div className="project-body">
                    {/* Card Header */}
                    <div className="project-header">
                      <div>
                        <div className="project-badge">
                          <Layers size={13} /> {project.badge}
                        </div>
                        <h3 className="project-title">{project.title}</h3>
                        <div className="project-category">{project.subtitle}</div>
                      </div>

                      {/* Project Links / CTAs */}
                      <div className="project-links-grid">
                        {project.links.map((link) => {
                          const Icon = link.type === 'globe' ? Globe : ExternalLink;
                          return (
                            <a
                              key={link.label}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`btn project-link-btn ${link.primary ? 'btn-primary btn-glow' : 'btn-secondary'}`}
                              title={link.label}
                            >
                              <Icon size={15} />
                              <span>{link.label}</span>
                            </a>
                          );
                        })}
                      </div>
                    </div>

                    {/* Architecture Flow Strip */}
                    {project.architectureFlow && (
                      <div className="project-arch-flow" aria-label="Architecture flow">
                        <Workflow size={14} className="arch-flow-icon" />
                        <div className="arch-flow-steps">
                          {project.architectureFlow.map((step, i) => (
                            <React.Fragment key={step}>
                              <span className="arch-step">{step}</span>
                              {i < project.architectureFlow.length - 1 && (
                                <ArrowRight size={12} className="arch-arrow" aria-hidden="true" />
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Project Summary */}
                    <p className="project-summary">{project.summary}</p>

                    {/* Tech Stack Tags */}
                    <div className="skill-tags project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="skill-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Interactive View More Toggle */}
                    <div className="project-toggle-container">
                      <button
                        type="button"
                        className={`btn-view-more ${isExpanded ? 'active' : ''}`}
                        onClick={() => toggleProject(project.id)}
                        aria-expanded={isExpanded}
                      >
                        <span className="btn-view-more-text">
                          {isExpanded
                            ? 'Hide Architecture & Responsibilities'
                            : `View Architecture & Responsibilities (${project.responsibilities.length} details)`}
                        </span>
                        <ChevronDown
                          size={18}
                          className={`btn-view-more-icon ${isExpanded ? 'rotated' : ''}`}
                        />
                      </button>
                    </div>

                    {/* Expandable Role & Responsibilities Details */}
                    <div className={`project-details-collapse ${isExpanded ? 'expanded' : ''}`}>
                      <div className="project-details-inner">
                        <h4 className="project-responsibilities-title">
                          Key Features, Roles &amp; Architectural Highlights:
                        </h4>
                        <ul className="project-responsibilities-list">
                          {project.responsibilities.map((item, idx) => (
                            <li key={idx}>
                              <CheckCircle2 size={16} className="responsibility-bullet-icon" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
      </div>
    </section>
  );
}
