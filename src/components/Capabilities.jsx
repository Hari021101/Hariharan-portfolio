import React from 'react';
import { Server, Layout, Cloud, ShieldCheck } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';

const ICON_MAP = {
  Server,
  Layout,
  Cloud,
  ShieldCheck,
};

export default function Capabilities() {
  return (
    <section id="capabilities" className="section section-compact">
      <div className="section-header-block reveal-on-scroll">
        <span className="section-eyebrow">Core Expertise</span>
        <h2 className="section-title">
          What I <span className="text-gradient">Engineer</span>
        </h2>
        <p className="section-subtitle">
          End-to-end delivery across backend architectures, reactive UIs, cloud data pipelines, and resilient enterprise operations.
        </p>
      </div>

      <div className="capabilities-grid">
        {CAPABILITIES.map((item, idx) => {
          const Icon = ICON_MAP[item.icon] || Server;
          return (
            <article
              key={item.id}
              className={`capability-card glass-panel tilt-card reveal-on-scroll reveal-slide-up delay-${(idx + 1) * 100}`}
            >
              <div className="capability-icon-wrap" aria-hidden="true">
                <Icon size={22} />
              </div>
              <h3 className="capability-title">{item.title}</h3>
              <p className="capability-desc">{item.description}</p>
              <div className="capability-chips">
                {item.highlights.map((chip) => (
                  <span key={chip} className="capability-chip">
                    {chip}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

