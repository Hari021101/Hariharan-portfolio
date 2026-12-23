// Centralized portfolio data for Hariharan M
// Single source of truth synced with the latest resume.

export const CAREER_START = { year: 2023, month: 6 }; // June 2023

/**
 * Formats tenure between two { year, month } points (month 1-12).
 * When end is omitted, computes against the current date.
 */
export function formatDuration(start, end) {
  const now = new Date();
  const endYear = end ? end.year : now.getFullYear();
  const endMonth = end ? end.month : now.getMonth() + 1;

  const totalMonths = Math.max(0, (endYear - start.year) * 12 + (endMonth - start.month));
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];
  if (years > 0) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (months > 0) parts.push(`${months} mo${months > 1 ? 's' : ''}`);
  return parts.join(' ') || '< 1 mo';
}

/**
 * Returns rounded-down half-year experience label like "3.5+"
 */
export function getExperienceYearsLabel(start = CAREER_START) {
  const now = new Date();
  const totalMonths = Math.max(
    0,
    (now.getFullYear() - start.year) * 12 + (now.getMonth() + 1 - start.month)
  );
  const halfYears = Math.floor(totalMonths / 6) * 0.5;
  return `${halfYears % 1 === 0 ? halfYears.toFixed(0) : halfYears.toFixed(1)}+`;
}

export const PROFILE = {
  initials: 'HM',
  name: 'Hariharan M',
  title: 'Associate Software Consultant',
  company: 'NEXXOFT INFOTEL',
  portfolioUrl: 'https://hariharan-portfolio-liard-nine.vercel.app/',
  roles: [
    '.NET Full Stack Developer',
    'React.js Developer',
    'L3 Application & Production Support',
    'ASP.NET Core & C# Specialist',
  ],
  location: 'India',
  availability: 'Open to New Opportunities',
  experienceLabel: `${getExperienceYearsLabel()} Years of Experience in Microsoft Technologies`,
  domainsLabel: 'Insurance, Logistics & Manufacturing',
  bio: '.NET Full Stack Developer with 3.5+ years of professional software development experience building and enhancing enterprise web applications using C#, ASP.NET Core Web API, React.js, SQL Server, and Microsoft Azure. Hands-on in RESTful APIs, microservices, Kafka integration, SQL query optimization, OOP, SOLID principles, Entity Framework Core, and L3 production support across Agile/Scrum teams.',
  resumeUrl: '/Hariharan_M_Resume.pdf',
  resumeFileName: 'Hariharan_M_Resume.pdf',
  email: 'hari.be2023@gmail.com',
  phoneDisplay: '+91 6383594264',
  phoneRaw: '+916383594264',
  githubUrl: 'https://github.com/Hari021101',
  githubHandle: 'Hari021101 (Hariharan M)',
  linkedinUrl: 'https://www.linkedin.com/in/hariharan0211/',
  linkedinHandle: 'Hariharan M',
};

export const IMPACT_STATS = [
  {
    value: `${getExperienceYearsLabel()}`,
    label: 'Years Experience',
    detail: 'Microsoft .NET & React.js',
  },
  {
    value: '99.9%+',
    label: 'System Availability',
    detail: 'Global enterprise apps (L3)',
  },
  {
    value: '3',
    label: 'Industry Domains',
    detail: 'Insurance, Logistics & Mfg.',
  },
  {
    value: '2',
    label: 'Live Cloud Builds',
    detail: 'Deployed APIs & full-stack UI',
  },
];

export const CAPABILITIES = [
  {
    id: 'backend',
    icon: 'Server',
    title: 'Backend & Clean Architecture',
    description:
      'Designing scalable RESTful APIs, microservices, and business logic with C#, ASP.NET Core Web API, .NET 9, Entity Framework Core, OOP, and SOLID principles.',
    highlights: ['.NET Core / 9', 'Web API', 'OOP & SOLID', 'EF Core'],
  },
  {
    id: 'frontend',
    icon: 'Layout',
    title: 'Reactive Frontend Engineering',
    description:
      'Building responsive, maintainable UI components and API integrations with React.js, Redux Toolkit state management, modern JavaScript, and SignalR real-time updates.',
    highlights: ['React.js', 'Redux Toolkit', 'SignalR', 'Responsive UI'],
  },
  {
    id: 'cloud',
    icon: 'Cloud',
    title: 'Cloud, Data & Messaging',
    description:
      'Delivering resilient data layers, SQL query optimization, and event-driven pipelines across Microsoft Azure, AWS S3, SQL Server, PostgreSQL, Docker, and Apache Kafka.',
    highlights: ['MS Azure', 'SQL Server', 'Kafka', 'Docker'],
  },
  {
    id: 'reliability',
    icon: 'ShieldCheck',
    title: 'L3 Support, DevOps & Operations',
    description:
      'Resolving complex L1/L2 escalated issues across app, API, and database layers with hotfix delivery, RCA, ServiceNow, ITIL/SLA compliance, and Azure DevOps CI/CD.',
    highlights: ['L3 Support', 'Azure DevOps', 'ServiceNow', 'ITIL & RCA'],
  },
];

export const EXPERIENCES = [
  {
    id: 'nexxoft',
    type: 'employment',
    badge: 'Full-time Employment',
    isCurrent: true,
    monogram: 'NX',
    role: 'Associate Software Consultant',
    company: 'NEXXOFT INFOTEL',
    periodLabel: 'June 2023 – Present',
    duration: formatDuration({ year: 2023, month: 6 }),
    domainTags: ['Manufacturing', 'Logistics', 'Unemployment Insurance'],
    engagements: [
      {
        id: 'cots',
        title: 'Commercial Off-The-Shelf (COTS) Solutions',
        client: 'Tyson Foods',
        periodLabel: 'Apr 2024 – Present',
        duration: formatDuration({ year: 2024, month: 4 }),
        isCurrent: true,
        metrics: ['7+ Enterprise Apps', '99.9%+ Availability', 'L3 Support & ITIL/SLA'],
        tags: [
          '.NET Core',
          'Web API',
          'C#',
          'MVC',
          'React.js',
          'Cursor AI',
          'Microservices',
          'Kafka',
          'SQL',
          'ServiceNow',
          'Git',
          'MS Azure',
        ],
        overview:
          'Food COTS is an enterprise modernization initiative by Tyson Foods to transition legacy applications toward Commercial Off-The-Shelf (COTS) solutions. Progressed from platform support into a development-focused role, contributing to feature development, UI enhancements, API development, and production support.',
        bullets: [
          'Developed React.js UI components and RESTful API integrations for ESP and MRS new modules using ASP.NET Core Web API.',
          'Designed and implemented backend business logic and API endpoints using C# and ASP.NET Core, following clean, Object-Oriented (OOP) design principles.',
          'Built and shipped feature enhancements across enterprise-grade .NET applications (MRS, FOPS, ESP, eShop, FMR, FMS, Liquid UI), contributing to 99.9%+ availability for global users.',
          'Provided L3 application support for enterprise .NET applications (MRS, FOPS, ESP, eShop, FMR, FMS, Liquid UI), resolving complex production issues escalated from L1/L2 across the application, API, and database layers.',
          'Handled production support for live systems used by global users, including monitoring, incident resolution, hotfix deployment, and post-release stabilization to meet SLA and availability targets.',
          'Optimized SQL Server queries and database performance for key business operations.',
          'Performed advanced troubleshooting and defect resolution across application, API, and database layers.',
          'Partnered with Business, QA, and Infrastructure teams to plan, build, and stabilize high-priority releases.',
          'Contributed to incident management and root cause analysis (RCA) as part of the broader engineering workflow, improving system stability and reducing recurring issues.',
          'Authored technical documentation and runbooks to support ongoing development and knowledge sharing, while coordinating ServiceNow (Incidents, Changes) in alignment with ITIL and SLA/audit compliance.',
          'Utilized AI-assisted development tools such as GitHub Copilot, Cursor, and Claude to accelerate code development, generate code suggestions, troubleshoot issues, refactor existing code, and improve development productivity while maintaining code quality.',
        ],
      },
      {
        id: 'ufacts',
        title: 'uFACTS – Cloud Modernization',
        client: 'Government Insurance Platform',
        periodLabel: 'July 2023 – Mar 2024',
        duration: formatDuration({ year: 2023, month: 7 }, { year: 2024, month: 3 }),
        isCurrent: false,
        metrics: ['Full-Stack Delivery', 'Microservices + Kafka', 'Agile / Scrum'],
        tags: [
          '.NET Core',
          'Web API',
          'C#',
          'React',
          'SQL',
          'Microservices',
          'Kafka',
          'GitHub Copilot',
          'MS Azure',
        ],
        overview:
          'uFACTS is a web-based application used by government agencies to manage Unemployment Insurance programs — covering claims processing, employer tax management, benefits, and monetary/non-monetary determinations, with eligibility validated against employer details, work history, wages, and government policy rules.',
        bullets: [
          'Contributed as a Full Stack Developer across backend, frontend, API integration, and database operations.',
          'Developed REST APIs and implemented core business logic using ASP.NET Core Web API and C#.',
          'Built and integrated React.js frontend components with backend services.',
          'Wrote and optimized SQL queries for claims, benefits, and eligibility data.',
          'Implemented and integrated microservices and API-based solutions, ensuring effective communication between different uFACTS modules and services.',
          'Participated in the complete Software Development Life Cycle (SDLC) within an Agile/Scrum environment, including requirement analysis, development, testing, deployment, and production support.',
          'Identified and resolved application defects, performance issues, and production incidents through debugging, root-cause analysis, and implementation of effective solutions.',
          'Collaborated with cross-functional teams, QA engineers, business analysts, and developers to deliver features, perform code reviews, and ensure high-quality solutions within sprint timelines.',
        ],
      },
    ],
  },
  {
    id: 'rvs',
    type: 'training',
    badge: 'Training & Internship',
    isCurrent: false,
    monogram: 'RVS',
    role: '.NET Full Stack Development with React',
    company: 'RVS Consulting, Thanjavur',
    periodLabel: 'May 2022 – Apr 2023',
    duration: '1 yr',
    domainTags: ['Training & Internship Program', 'Certified'],
    tags: ['React.js', 'HTML', 'CSS', 'JavaScript', 'C#', '.NET Core', 'SQL Server'],
    highlights: [
      {
        label: '3 Months – React JS Training',
        text: 'Completed comprehensive training in React JS, including components, hooks, state management, routing, API integration, and reusable UI development.',
      },
      {
        label: '6 Months – .NET Full Stack Training',
        text: 'Gained hands-on experience in C#, .NET Core, ASP.NET Core Web API, SQL Server, Entity Framework/ADO.NET, REST APIs, and full-stack application development.',
      },
      {
        label: '3 Months – Real-Time Project Internship',
        text: 'Applied technical knowledge in a real-time project environment, contributing to application development, API integration, database operations, debugging, testing, and feature enhancements.',
      },
      {
        label: 'Full Lifecycle Experience',
        text: 'Gained practical experience in frontend and backend development, working across the complete application development lifecycle.',
      },
    ],
    certificate:
      '.NET Full Stack Development with React – Training & Internship Certificate',
  },
];

export const PROJECTS = [
  {
    id: 'beatbox',
    category: 'fullstack',
    accent: 'blue',
    title: 'BeatBox',
    subtitle: 'Premium E-Commerce Platform',
    badge: 'Full-Stack Application',
    status: 'Live Demo',
    summary:
      'Full-featured enterprise-grade e-commerce application engineered with ASP.NET Core Web API, React.js, and SQL Server. Features secure JWT authentication, real-time notifications via SignalR, AI chatbot assistance, and an administrative order management dashboard.',
    architectureFlow: ['React + Redux UI', 'SignalR / JWT API', 'ASP.NET Core', 'SQL Server + Azure'],
    links: [
      {
        label: 'Live Demo',
        url: 'https://office-project-beat-box-front-end.vercel.app/',
        type: 'globe',
        primary: true,
      },
      {
        label: 'Swagger API',
        url: 'https://beatbox-api.runasp.net/swagger/index.html',
        type: 'external',
        primary: false,
      },
    ],
    tags: [
      'ASP.NET Core',
      'React.js',
      'SQL Server',
      'Entity Framework Core',
      'Clean Architecture',
      'JWT',
      'Redux Toolkit',
      'SignalR',
      'Azure',
      'AI Chatbot',
    ],
    responsibilities: [
      'Architected and developed modular REST APIs using ASP.NET Core Web API following Clean Architecture.',
      'Engineered dynamic, highly responsive React.js frontend with Redux Toolkit state management.',
      'Implemented JWT authentication with role-based authorization for customers and admins.',
      'Integrated SignalR hub for instant, bidirectional real-time order status updates.',
      'Built full-featured Admin Dashboard for product catalog, stock inventory, and order fulfillment.',
      'Implemented Repository Pattern and Entity Framework Core with optimized relational schemas.',
    ],
  },
  {
    id: 'revenuemetrics',
    category: 'backend',
    accent: 'violet',
    title: 'Revenue Metrics API',
    subtitle: 'Multi-Source Data Integration Platform',
    badge: 'Backend & Data Engine',
    status: 'Live API',
    summary:
      'High-throughput data aggregation backend engine built with .NET 9 and Supabase PostgreSQL. Automates background synchronization pipelines across HubSpot, Stripe, and Google Calendar with fault-tolerant idempotent upsert logic.',
    architectureFlow: ['HubSpot / Stripe / GCal', '.NET 9 Workers', 'Clean API Layer', 'PostgreSQL + Docker'],
    links: [
      {
        label: 'Live API Docs',
        url: 'https://revenuemetrics.onrender.com',
        type: 'external',
        primary: true,
      },
    ],
    tags: [
      '.NET 9',
      'ASP.NET Core Web API',
      'Clean Architecture',
      'EF Core',
      'PostgreSQL',
      'Background Services',
      'REST APIs',
      'Git',
      'Docker',
    ],
    responsibilities: [
      'Developed a fault-tolerant multi-provider sync pipeline integrating HubSpot CRM, Stripe, and Google Calendar.',
      'Implemented incremental synchronization with idempotent upsert algorithms to ensure zero duplicate records.',
      'Built fast RESTful analytical endpoints for revenue summaries and breakdown analytics.',
      'Automated asynchronous background sync cycles using .NET IHostedService background workers.',
      'Containerized the entire application with Docker and deployed to Render with cloud PostgreSQL.',
      'Applied Clean Architecture, strict Dependency Injection, and Repository Pattern for maintainability.',
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'backend',
    group: 'backend',
    title: 'Backend & ORM',
    icon: 'Server',
    subtitle: 'APIs, services & business logic',
    skills: [
      { name: '.NET Core', core: true },
      { name: 'C#', core: true },
      { name: 'ASP.NET', core: false },
      { name: 'ASP.NET MVC', core: false },
      { name: 'ASP.NET Web API', core: true },
      { name: 'LINQ', core: false },
      { name: 'ADO.NET', core: false },
      { name: 'EF & EF Core', core: true },
      { name: 'OOP', core: true },
      { name: 'SOLID Principles', core: true },
    ],
  },
  {
    id: 'frontend',
    group: 'frontend',
    title: 'Frontend Engineering',
    icon: 'Layout',
    subtitle: 'Interactive web UI & state',
    skills: [
      { name: 'React.js', core: true },
      { name: 'Redux Toolkit', core: true },
      { name: 'JavaScript', core: true },
      { name: 'HTML5', core: false },
      { name: 'CSS3', core: false },
      { name: 'Bootstrap', core: false },
      { name: 'SignalR', core: false },
    ],
  },
  {
    id: 'databases',
    group: 'backend',
    title: 'Databases & Architecture',
    icon: 'Database',
    subtitle: 'Storage, modeling & patterns',
    skills: [
      { name: 'SQL Server', core: true },
      { name: 'PostgreSQL', core: true },
      { name: 'MySQL', core: false },
      { name: 'NoSQL', core: false },
      { name: 'Microservices', core: true },
      { name: 'Clean Architecture', core: true },
      { name: 'N-Tier Architecture', core: false },
      { name: 'MVC', core: false },
    ],
  },
  {
    id: 'cloud',
    group: 'cloud',
    title: 'Cloud & Messaging',
    icon: 'Cloud',
    subtitle: 'Distributed platforms & hosting',
    skills: [
      { name: 'Microsoft Azure', core: true },
      { name: 'Blob Storage', core: true },
      { name: 'Virtual Machines', core: true },
      { name: 'Azure Functions', core: true },
      { name: 'App Service', core: true },
      { name: 'Kafka', core: true },
      { name: 'MSMQ', core: true },
      { name: 'Docker', core: true },
    ],
  },
  {
    id: 'devops',
    group: 'cloud',
    title: 'DevOps, CI/CD & ITSM',
    icon: 'GitBranch',
    subtitle: 'Pipelines, version control & ops',
    skills: [
      { name: 'Azure DevOps', core: true },
      { name: 'Git', core: true },
      { name: 'GitHub', core: true },
      { name: 'GitLab', core: true },
      { name: 'TFS', core: true },
      { name: 'CI/CD Pipelines', core: true },
      { name: 'ServiceNow', core: true },
      { name: 'Incident & Change Mgmt', core: true },
    ],
  },
  {
    id: 'tools',
    group: 'cloud',
    title: 'Monitoring, Debugging & Tools',
    icon: 'Wrench',
    subtitle: 'Debugging, QA & observability',
    skills: [
      { name: 'Postman', core: true },
      { name: 'Visual Studio', core: true },
      { name: 'VS Code', core: true },
      { name: 'SSMS', core: false },
      { name: 'Developer Tools', core: false },
      { name: 'SonarQube & Azure', core: false },
    ],
  },
  {
    id: 'ai',
    group: 'ai',
    title: 'AI & Developer Productivity',
    icon: 'Sparkles',
    subtitle: 'Modern AI-assisted engineering',
    skills: [
      { name: 'Claude', core: true },
      { name: 'Copilot', core: true },
      { name: 'ChatGPT', core: false },
      { name: 'Cursor AI', core: true },
      { name: 'Antigravity', core: true },
    ],
  },
  {
    id: 'methodologies',
    group: 'methodologies',
    title: 'Methodologies & Practices',
    icon: 'Briefcase',
    subtitle: 'Process, delivery & operations',
    skills: [
      { name: 'Agile Scrum', core: true },
      { name: 'ITIL', core: true },
      { name: 'SDLC', core: true },
      { name: 'DevOps Practices', core: false },
      { name: 'L3 Application Support', core: true },
      { name: 'Root Cause Analysis (RCA)', core: true },
      { name: 'Incident & Release Management', core: false },
      { name: 'Technical Documentation', core: false },
    ],
  },
];

export const EDUCATION_LIST = [
  {
    degree: 'Bachelor of Engineering (B.E.)',
    institution: 'King College of Engineering, Pudukottai, TN, India',
    duration: '2019 – 2023',
    score: 'CGPA: 8.01 / 10',
    badge: 'Undergraduate Degree',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'St. Joseph’s Matric Hr. Sec School, Thanjavur, TN, India',
    duration: '2018 – 2019',
    score: '63.8%',
    badge: 'Higher Secondary',
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Kalyana Sundaram Hr. Sec School, Thanjavur, TN, India',
    duration: '2016 – 2017',
    score: '76.4%',
    badge: 'Secondary School',
  },
];
