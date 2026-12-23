import React, { useState, useMemo } from 'react';
import {
  Server,
  Layout,
  Database,
  Cloud,
  GitBranch,
  Wrench,
  Sparkles,
  Briefcase,
  Search,
  X,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  Server,
  Layout,
  Database,
  Cloud,
  GitBranch,
  Wrench,
  Sparkles,
  Briefcase,
};

const SKILL_GROUPS = [
  { id: 'all', label: 'All Skills' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'ai', label: 'AI Tools' },
  { id: 'methodologies', label: 'Methodologies' },
];

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState('all');
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILL_CATEGORIES.filter((cat) => activeGroup === 'all' || cat.group === activeGroup)
      .map((cat) => ({
        ...cat,
        skills: q
          ? cat.skills.filter((s) => s.name.toLowerCase().includes(q))
          : cat.skills,
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [activeGroup, query]);

  const totalSkillCount = useMemo(
    () => SKILL_CATEGORIES.reduce((acc, cat) => acc + cat.skills.length, 0),
    []
  );

  return (
    <section id="skills" className="section">
      <div className="section-header-block reveal-on-scroll">
        <span className="section-eyebrow">Technology Stack</span>
        <h2 className="section-title">
          Technical &amp; Professional <span className="text-gradient">Skills</span>
        </h2>
        <p className="section-subtitle">
          {totalSkillCount}+ core technologies, enterprise frameworks, cloud services, and AI-accelerated engineering workflows.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="skills-toolbar reveal-on-scroll">
        <div className="skills-filter-group" role="tablist" aria-label="Filter skills by domain">
          {SKILL_GROUPS.map((grp) => (
            <button
              key={grp.id}
              type="button"
              role="tab"
              aria-selected={activeGroup === grp.id}
              className={`project-filter-tab ${activeGroup === grp.id ? 'active' : ''}`}
              onClick={() => setActiveGroup(grp.id)}
            >
              {grp.label}
            </button>
          ))}
        </div>

        <div className="skills-search-box">
          <Search size={15} className="skills-search-icon" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter skill (e.g., React, Azure, SQL)..."
            aria-label="Filter skills"
            className="skills-search-input"
          />
          {query && (
            <button
              type="button"
              className="skills-search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="skills-legend reveal-on-scroll">
        <span className="legend-item">
          <span className="legend-dot core"></span> Core Expertise
        </span>
        <span className="legend-item">
          <span className="legend-dot standard"></span> Working Knowledge &amp; Tooling
        </span>
      </div>

      {filteredCategories.length === 0 ? (
        <div className="glass-panel skills-empty-state">
          <p>
            No skills matched <strong>&ldquo;{query}&rdquo;</strong>.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setQuery('');
              setActiveGroup('all');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="skills-matrix-grid">
          {filteredCategories.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Server;
            return (
              <article key={cat.id} className="skill-card glass-panel project-card-enter">
                <div className="skill-card-header">
                  <div className="skill-card-icon" aria-hidden="true">
                    <Icon size={19} />
                  </div>
                  <div className="skill-card-meta">
                    <h3 className="skill-card-title">{cat.title}</h3>
                    <span className="skill-card-subtitle">{cat.subtitle}</span>
                  </div>
                  <span className="skill-card-count">{cat.skills.length}</span>
                </div>

                <div className="skill-tags">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`skill-tag ${skill.core ? 'skill-tag-core' : ''}`}
                    >
                      {skill.core && <span className="skill-core-dot" aria-hidden="true"></span>}
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
