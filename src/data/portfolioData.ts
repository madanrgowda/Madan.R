export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'Layers' | 'Server' | 'Code2' | 'Cloud' | 'PlugZap' | 'Sparkles';
  focusTag: string;
  signalStrength: number;
  skills: string[];
  description: string;
}

export interface ExpertisePillar {
  title: string;
  iconName: 'Cpu' | 'Workflow' | 'Building2' | 'Code2';
  points: string[];
}

export type SkillTab = 'All' | 'Power Platform' | 'Full Stack' | 'Cloud & Security';

export interface TechnicalSkillItem {
  id: string;
  name: string;
  specialization: string;
  tab: Exclude<SkillTab, 'All'>;
  subCategory: 'Power Platform' | 'Cloud & DevOps' | 'Full Stack' | 'Security';
  iconSrc?: string;
  customVector?: 'power-pages' | 'azure-devops';
  iconClass?: string;
}

export interface WhatIBringItem {
  title: string;
  description: string;
  highlight: string;
  iconName: 'Building2' | 'Gauge' | 'Network' | 'Workflow' | 'Layers';
}

export interface ExperienceItem {
  period: string;
  role: string;
  context: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface CapabilityItem {
  title: string;
  description: string;
  iconName: 'Building2' | 'Workflow' | 'Network' | 'CloudCog' | 'Gauge' | 'Code';
  highlights: string[];
}

export interface GoalItem {
  title: string;
  area: string;
  description: string;
  iconName: 'Cpu' | 'Cloud' | 'ShieldCheck' | 'BrainCircuit' | 'Rocket';
}

export const PROFILE = {
  name: 'Madan R.',
  title: 'Senior Power Platform Developer | Full Stack Developer | Cloud & AI Enthusiast',
  headline: 'Building Digital Experiences That Scale.',
  summary:
    'I am a technology professional specializing in Microsoft Power Platform, enterprise application development, cloud integration and full-stack engineering. I build scalable business solutions, optimize application performance, and design automation-driven systems that solve complex business challenges.',
  experienceYears: '3.5+',
  experienceBadge: '3.5+ Years | Low-Code & Pro-Code Development',
  availability: 'Available for Enterprise Architecture, Full Stack & Cloud Roles',
  email: 'madan.r.dev@outlook.com',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com',
  location: 'India · Remote Ready',
};

export const CORE_TECHNOLOGIES = [
  'Microsoft Power Apps (Canvas & Model-driven)',
  'Power Automate',
  'Microsoft Dataverse',
  'SharePoint Online',
  'Microsoft Graph API',
  'PCF Controls',
  'Java',
  'Spring Boot',
  'React.js',
  'JavaScript / TypeScript',
  'REST APIs',
  'Azure',
  'Azure DevOps',
  'GitHub Actions',
  'CI/CD Pipelines',
];

export const ABOUT_EXPERTISE: ExpertisePillar[] = [
  {
    title: 'Scalable Architecture',
    iconName: 'Cpu',
    points: [
      'Dataverse modeling',
      'Delegation-free SharePoint solutions',
      'REST API integrations',
    ],
  },
  {
    title: 'Automation & ALM',
    iconName: 'Workflow',
    points: ['Power Automate', 'Microsoft Graph API', 'Azure DevOps CI/CD'],
  },
  {
    title: 'Enterprise Solutions',
    iconName: 'Building2',
    points: [
      'Business application development',
      'Security architecture',
      'Performance optimization',
    ],
  },
  {
    title: 'Full Stack Engineering',
    iconName: 'Code2',
    points: ['React and TypeScript', 'Java and Spring Boot', 'RESTful services'],
  },
];

export const TECHNICAL_SKILLS: TechnicalSkillItem[] = [
  // Power Platform
  {
    id: 'power-apps',
    name: 'Power Apps',
    specialization: 'Canvas Apps, Model-driven Apps, PCF',
    tab: 'Power Platform',
    subCategory: 'Power Platform',
    iconSrc: '/icons/power-apps.png',
    iconClass: 'scale-100',
  },
  {
    id: 'power-automate',
    name: 'Power Automate',
    specialization: 'Cloud Flows, Approvals, RPA',
    tab: 'Power Platform',
    subCategory: 'Power Platform',
    iconSrc: '/icons/power-automate.png',
    iconClass: 'scale-[1.18]',
  },
  {
    id: 'sharepoint',
    name: 'SharePoint',
    specialization: 'Lists, Libraries, REST API',
    tab: 'Power Platform',
    subCategory: 'Power Platform',
    iconSrc: '/icons/sharepoint.png',
    iconClass: 'scale-100',
  },
  {
    id: 'power-pages',
    name: 'Power Pages',
    specialization: 'External Portals, Web Roles, Auth',
    tab: 'Power Platform',
    subCategory: 'Power Platform',
    customVector: 'power-pages',
  },
  {
    id: 'copilot-studio',
    name: 'Copilot Studio',
    specialization: 'Conversational AI, Agents, Connectors',
    tab: 'Power Platform',
    subCategory: 'Power Platform',
    iconSrc: '/icons/copilot-studio.png',
    iconClass: 'scale-[1.08]',
  },
  {
    id: 'ai-builder',
    name: 'AI Builder',
    specialization: 'Document Processing, AI Models',
    tab: 'Power Platform',
    subCategory: 'Power Platform',
    iconSrc: '/icons/ai-builder.png',
    iconClass: 'scale-[1.32]',
  },
  {
    id: 'dataverse',
    name: 'Dataverse',
    specialization: 'Data Modeling, Security, Relationships',
    tab: 'Power Platform',
    subCategory: 'Power Platform',
    iconSrc: '/icons/dataverse.jpg',
    iconClass: 'scale-[1.72]',
  },
  // Cloud & DevOps (under Cloud & Security tab)
  {
    id: 'azure',
    name: 'Azure',
    specialization: 'App Services, Functions, Cloud',
    tab: 'Cloud & Security',
    subCategory: 'Cloud & DevOps',
    iconSrc: '/icons/azure.png',
    iconClass: 'scale-100',
  },
  {
    id: 'azure-devops',
    name: 'Azure DevOps',
    specialization: 'CI/CD, Pipelines, ALM',
    tab: 'Cloud & Security',
    subCategory: 'Cloud & DevOps',
    customVector: 'azure-devops',
  },
  // Full Stack
  {
    id: 'javascript',
    name: 'JavaScript',
    specialization: 'ES6+, Modern Web',
    tab: 'Full Stack',
    subCategory: 'Full Stack',
    iconSrc: '/icons/javascript.png',
    iconClass: 'scale-100',
  },
  {
    id: 'react',
    name: 'React.js',
    specialization: 'Components, Hooks, UI',
    tab: 'Full Stack',
    subCategory: 'Full Stack',
    iconSrc: '/icons/react.png',
    iconClass: 'scale-105',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    specialization: 'Type-safe development',
    tab: 'Full Stack',
    subCategory: 'Full Stack',
    iconSrc: '/icons/typescript.png',
    iconClass: 'scale-100',
  },
  {
    id: 'java',
    name: 'Java',
    specialization: 'Spring Boot, Hibernate',
    tab: 'Full Stack',
    subCategory: 'Full Stack',
    iconSrc: '/icons/java.png',
    iconClass: 'scale-110',
  },
  // Security (under Cloud & Security tab)
  {
    id: 'red-team',
    name: 'Red Team',
    specialization: 'Security Assessment',
    tab: 'Cloud & Security',
    subCategory: 'Security',
    iconSrc: '/icons/redteam.png',
    iconClass: 'scale-[1.12]',
  },
];

export const WHAT_I_BRING: WhatIBringItem[] = [
  {
    title: 'Enterprise Application Architecture',
    description:
      'Designing structured Dataverse schemas, Canvas & Model-driven apps, and modular full-stack services built for long-term maintainability.',
    highlight: 'Governed Scale',
    iconName: 'Building2',
  },
  {
    title: 'Application Performance Optimization',
    description:
      'Eliminating Power Apps delegation bottlenecks, optimizing large SharePoint datasets, and accelerating query and screen render speed.',
    highlight: 'Delegation-Free',
    iconName: 'Gauge',
  },
  {
    title: 'API & System Integrations',
    description:
      'Connecting Microsoft Graph API, Planner, SharePoint, and external REST services securely using OAuth 2.0 and custom connectors.',
    highlight: 'Connected Ecosystem',
    iconName: 'Network',
  },
  {
    title: 'ALM & CI/CD Automation',
    description:
      'Automating solution packaging, static quality gates, and multi-environment promotions across Azure DevOps and GitHub Actions.',
    highlight: 'Zero-Drift Releases',
    iconName: 'Workflow',
  },
  {
    title: 'Scalable Business Solutions',
    description:
      'Bridging low-code velocity with pro-code Java, Spring Boot, React, and TypeScript craftsmanship to deliver measurable business impact.',
    highlight: 'End-to-End Delivery',
    iconName: 'Layers',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: 'Present · 3.5+ Years Progression',
    role: 'Senior Power Platform & Full Stack Developer',
    context: 'Enterprise Application Architecture & Cloud Integration',
    summary:
      'Leading architecture and end-to-end delivery of mission-critical Microsoft Power Platform applications, custom PCF components, REST integrations, and automated ALM pipelines.',
    responsibilities: [
      'Architect scalable Canvas and Model-driven Power Apps backed by Dataverse and SharePoint Online.',
      'Design complex Power Automate cloud flows and Microsoft Graph API integrations for M365 ecosystems.',
      'Build custom TypeScript/React PCF controls and full-stack companion services with Java Spring Boot and React.js.',
      'Establish CI/CD deployment standards across Azure DevOps and GitHub Actions.',
    ],
    achievements: [
      'Eliminated delegation bottlenecks on large SharePoint datasets through indexed views and paginated REST querying.',
      'Standardized managed solution ALM pipelines, reducing deployment errors and manual release effort.',
      'Delivered unified enterprise operations & financial workflows adopted across multiple business units.',
    ],
    technologies: ['Power Apps', 'Dataverse', 'Power Automate', 'PCF Controls', 'Microsoft Graph API', 'Azure DevOps'],
  },
  {
    period: 'Mid-Career Progression',
    role: 'Power Platform & API Integration Engineer',
    context: 'Process Automation & Connected Enterprise Systems',
    summary:
      'Focused on automating cross-functional workflows, integrating external REST APIs, and hardening security and performance across business-critical applications.',
    responsibilities: [
      'Engineered custom connectors and OAuth 2.0 integrations connecting enterprise apps with Microsoft Planner and Teams.',
      'Refactored legacy manual workflows into audited, fault-tolerant automated approval systems.',
      'Implemented role-based access control and data validation across Dataverse and SharePoint repositories.',
    ],
    achievements: [
      'Automated bi-directional task synchronization with Microsoft Planner via Graph API.',
      'Improved app responsiveness and query throughput via concurrent loading and schema optimization.',
    ],
    technologies: ['SharePoint Online', 'REST APIs', 'JavaScript / TypeScript', 'Power Automate', 'GitHub Actions'],
  },
  {
    period: 'Foundation Years',
    role: 'Full Stack Software Developer',
    context: 'Java, Spring Boot & React Web Engineering',
    summary:
      'Built strong software engineering fundamentals across object-oriented backend services, relational data modeling, and modern component-driven frontends.',
    responsibilities: [
      'Developed RESTful APIs and business logic layers using Java and Spring Boot.',
      'Built interactive frontend modules using React.js, JavaScript, TypeScript, and modern CSS.',
      'Collaborated in Agile sprints with Git version control, code reviews, and automated testing.',
    ],
    achievements: [
      'Established clean API design and modular frontend engineering practices applied across enterprise low-code and pro-code stacks.',
    ],
    technologies: ['Java', 'Spring Boot', 'React.js', 'TypeScript', 'REST APIs', 'Azure'],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    title: 'Enterprise Application Development',
    description:
      'Designing secure, maintainable Canvas and Model-driven applications on Dataverse tailored for complex business workflows.',
    iconName: 'Building2',
    highlights: ['Canvas & Model-Driven Apps', 'Dataverse Modeling', 'Role-Based Governance'],
  },
  {
    title: 'Business Process Automation',
    description:
      'Turning multi-step manual operations into resilient, audited event-driven orchestrations with Power Automate.',
    iconName: 'Workflow',
    highlights: ['Multi-Tier Approvals', 'Error Handling & Retries', 'Scheduled Pipelines'],
  },
  {
    title: 'API & System Integration',
    description:
      'Connecting Microsoft 365, Graph API, and third-party enterprise systems seamlessly through custom connectors and REST APIs.',
    iconName: 'Network',
    highlights: ['Microsoft Graph API', 'Custom Connectors', 'OAuth 2.0 Security'],
  },
  {
    title: 'Cloud Solutions',
    description:
      'Leveraging Microsoft Azure services and automated DevOps pipelines to host, monitor, and deploy scalable solutions.',
    iconName: 'CloudCog',
    highlights: ['Azure Services', 'Azure DevOps & GitHub Actions', 'Managed ALM'],
  },
  {
    title: 'Performance Optimization',
    description:
      'Diagnosing bottlenecks, eliminating Power Apps delegation limits, and tuning large SharePoint/Dataverse queries.',
    iconName: 'Gauge',
    highlights: ['Large Dataset Pagination', 'Concurrent Pre-Loading', 'Payload Reduction'],
  },
  {
    title: 'Full Stack Development',
    description:
      'Engineering custom web applications and PCF controls with React.js, TypeScript, Java, and Spring Boot.',
    iconName: 'Code',
    highlights: ['React.js & TypeScript', 'Java & Spring Boot', 'Custom PCF Controls'],
  },
];

export const LEARNING_GOALS: GoalItem[] = [
  {
    title: 'Advanced Software Engineering',
    area: 'Architecture & Systems Design',
    description:
      'Deepening mastery of distributed systems patterns, clean architecture, domain-driven design, and high-reliability engineering.',
    iconName: 'Cpu',
  },
  {
    title: 'Azure Cloud Architecture',
    area: 'Cloud-Native Infrastructure',
    description:
      'Designing fault-tolerant, cost-optimized, multi-region Azure architectures with serverless compute, messaging, and IaC.',
    iconName: 'Cloud',
  },
  {
    title: 'Cybersecurity',
    area: 'Zero-Trust & AppSec',
    description:
      'Strengthening identity governance, secure API design, threat modeling, and enterprise compliance across cloud workloads.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Artificial Intelligence',
    area: 'Applied AI & Copilot Systems',
    description:
      'Integrating LLMs, intelligent document processing, RAG workflows, and AI agents into real enterprise applications.',
    iconName: 'BrainCircuit',
  },
  {
    title: 'Building Scalable Technology Products',
    area: 'Product Engineering',
    description:
      'Combining UX craft, full-stack velocity, and cloud automation to build technology products that serve thousands cleanly.',
    iconName: 'Rocket',
  },
];
