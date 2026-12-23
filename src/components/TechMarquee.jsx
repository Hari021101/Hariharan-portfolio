import React from 'react';

const ROW_ONE = [
  'C#',
  '.NET 9',
  'ASP.NET Core Web API',
  'React.js',
  'Redux Toolkit',
  'Entity Framework Core',
  'SQL Server',
  'PostgreSQL',
  'Microsoft Azure',
  'Apache Kafka',
  'SignalR',
];

const ROW_TWO = [
  'Clean Architecture',
  'Microservices',
  'OOP & SOLID',
  'Docker',
  'Azure DevOps',
  'CI/CD Pipelines',
  'ServiceNow',
  'ITIL & RCA',
  'Git & GitLab',
  'GitHub Copilot',
  'Cursor AI',
  'Claude',
];

function MarqueeTrack({ items, reverse = false }) {
  return (
    <div className={`marquee-row ${reverse ? 'reverse' : ''}`}>
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div className="marquee-group" key={dup} aria-hidden={dup === 1 ? 'true' : undefined}>
            {items.map((label) => (
              <span key={`${dup}-${label}`} className="marquee-pill">
                <span className="marquee-dot" aria-hidden="true"></span>
                <span>{label}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className="tech-marquee-section reveal-on-scroll" aria-label="Core technology stack marquee">
      <div className="marquee-fade-left" aria-hidden="true"></div>
      <div className="marquee-fade-right" aria-hidden="true"></div>
      <MarqueeTrack items={ROW_ONE} />
      <MarqueeTrack items={ROW_TWO} reverse />
    </div>
  );
}

