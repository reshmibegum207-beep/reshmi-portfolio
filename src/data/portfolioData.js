export const PROFILE = {
  name: 'Reshmi Begum',
  monogram: 'RB',
  role: 'B.Tech CSE Student & Full-Stack Developer',
  tagline:
    'Engineering resilient full-stack applications and applied AI systems—from fraud graph analytics and civic action engines to interactive safety platforms.',
  location: 'Hyderabad, India',
  college: 'Teegala Krishna Reddy Engineering College (TKREC)',
  degree: 'B.Tech in Computer Science & Engineering',
  audience: 'Open to Software Engineering, Full-Stack & Applied AI Roles',
  email: 'reshmibegum207@gmail.com',
  phone: '+91 9347202977',
  github: 'https://github.com/reshmibegum207-beep',
  linkedin:
    'https://www.linkedin.com/in/reshmi-begum-b155522b1?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  resumeUrl: '/resume.pdf',
};

export const HERO_TELEMETRY = [
  { label: 'INSTITUTE', value: 'TKREC • B.Tech CSE' },
  { label: 'PRIMARY FOCUS', value: 'Full-Stack + Applied AI' },
  { label: 'DEPLOYED BUILDS', value: '06 Live Systems (03 Flagship)' },
  { label: 'CREDENTIALS', value: '08 Certs • 09 Hackathons/Events' },
];

export const SKILL_TRACKS = [
  {
    id: 'fullstack',
    code: 'SYS // 01',
    title: 'Full-Stack Engineering',
    summary:
      'End-to-end web architecture from responsive dark-mode interfaces to PostgreSQL schemas and production cloud deployments.',
    skills: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Supabase / PostgreSQL',
      'REST APIs',
      'Git / GitHub',
      'Vercel & Render Deployment',
    ],
  },
  {
    id: 'ai-data',
    code: 'AI // 02',
    title: 'Building with AI & Data',
    summary:
      'Practical LLM pipelines, pattern-detection graphs, conversational agents, and automated workflow orchestration.',
    skills: [
      'Generative AI & LLM Workflows',
      'Prompt Engineering',
      'AI Agents & Chatbots',
      'Fraud & Network Pattern Detection',
      'Machine Learning Fundamentals',
      'Data Science & Analytics',
      'Workflow Automation with UiPath',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'lumous',
    code: 'PRJ-01',
    title: 'LumoUs',
    flagship: true,
    category: 'Interactive Safety • Web App',
    description:
      'Child safety awareness game designed with engaging interactive scenarios to help young learners recognize safe vs. unsafe digital and real-world situations.',
    stack: ['React', 'Interactive Game UI', 'Vercel', 'UX Design'],
    liveUrl: 'https://lumo-us.vercel.app/',
    githubUrl: 'https://github.com/reshmibegum207-beep',
    highlight: 'Flagship Interactive Build',
  },
  {
    id: 'fraudgraph-ai',
    code: 'PRJ-02',
    title: 'FraudGraph AI',
    flagship: true,
    category: 'Applied AI • Graph Analytics',
    description:
      'Detects transaction fraud by uncovering hidden multi-hop patterns, anomalous rings, and suspicious entity networks across financial records.',
    stack: ['Fraud Pattern Detection', 'Graph Visualization', 'AI Analytics'],
    liveUrl: 'https://nimble-trace-graph-pro.base44.app/',
    githubUrl: 'https://github.com/reshmibegum207-beep',
    highlight: 'Network Anomaly Detection',
  },
  {
    id: 'ai-civic-action-engine',
    code: 'PRJ-03',
    title: 'AI Civic Action Engine',
    flagship: true,
    category: 'Civic Tech • GenAI Workflows',
    description:
      'Helps everyday citizens navigate civic and criminal case guidance, generate structured RTI drafts, and discover and apply for central government schemes.',
    stack: ['Generative AI', 'Prompt Engineering', 'Civic Workflows', 'Vercel'],
    liveUrl: 'https://ai-civic-engine.vercel.app/',
    githubUrl: 'https://github.com/reshmibegum207-beep',
    highlight: 'RTI & Scheme Assistant',
  },
  {
    id: 'phishing-evidence',
    code: 'PRJ-04',
    title: 'Phishing Evidence',
    flagship: false,
    category: 'Cybersecurity • Fraud Analysis',
    description:
      'Detects fraud happening in everyday social life by analyzing suspicious messages, social engineering cues, and verifiable digital evidence.',
    stack: ['AI Reasoning', 'Social Fraud Detection', 'Prompt Design'],
    liveUrl: 'https://chatgpt.com/share/6aa34bb3-fa40-83ee-b12d-e7fbf9e33e36?ogimg=plain',
    githubUrl: 'https://github.com/reshmibegum207-beep',
    highlight: 'Everyday Scam Defense',
  },
  {
    id: 'f1-paddock',
    code: 'PRJ-05',
    title: 'F1 Paddock',
    flagship: false,
    category: 'Data Visualization • Telemetry',
    description:
      'Live data representation and interactive visualization of Formula 1 race telemetry, driver standings, and circuit performance insights.',
    stack: ['Data Visualization', 'Interactive Dashboard', 'Telemetry UI'],
    liveUrl: 'https://f1-paddock.ai.studio',
    githubUrl: 'https://github.com/reshmibegum207-beep',
    highlight: 'Live Race Telemetry',
  },
  {
    id: 'pegasus-chatbot',
    code: 'PRJ-06',
    title: 'Pegasus Chatbot',
    flagship: false,
    category: 'Conversational AI • Student Utility',
    description:
      'Automated placement guidance chatbot helping students prepare for campus recruitment, technical interviews, and career readiness milestones.',
    stack: ['Botpress', 'Conversational Design', 'Placement Guidance'],
    liveUrl:
      'https://cdn.botpress.cloud/webchat/v5.0/shareable.html?configUrl=https://files.bpcontent.cloud/2026/09/10/08/20260910083731-EET7ZB8Z.json',
    githubUrl: 'https://github.com/reshmibegum207-beep',
    highlight: 'Campus Placement Bot',
  },
];

export const HACKATHONS_EVENTS = [
  {
    id: 'genai-workshop-tkrec',
    title: 'Six-Day Workshop on Generative AI — Winner & Coordinator',
    organizer: 'TKREC CSE Dept & GenAI Pioneer',
    date: 'Sept 7–12, 2026',
    badge: 'WINNER & COORDINATOR',
    featured: true,
  },
  {
    id: 'skhykr-2k26',
    title: 'SKHYKR 2K26 (Hidden Truth) — 1st Place',
    organizer: 'TKR College of Engineering and Technology (CSE)',
    date: 'Feb 17–18, 2026',
    badge: '1ST PLACE',
    featured: true,
  },
  {
    id: 'vistera-2026',
    title: 'VISTERA 2026 — 36-Hour National Hackathon',
    organizer: 'CSE (AI&ML) & ISTE Student Chapter',
    date: '2026',
    badge: '36H NATIONAL HACKATHON',
    featured: false,
  },
  {
    id: 'quantum-arena',
    title: 'QuantumArena at TKREC',
    organizer: 'Teegala Krishna Reddy Engineering College',
    date: 'TKREC',
    badge: 'COMPETITION',
    featured: false,
  },
  {
    id: 'shinora-26',
    title: 'SHINORA-26 Idea Presentation',
    organizer: 'TKREC ECE Dept (2-Day National Level Tech Fest)',
    date: 'Mar 13–14, 2026',
    badge: 'NATIONAL TECH FEST',
    featured: false,
  },
  {
    id: 'ai-cybersecurity-session',
    title: 'AI Impact on Cyber Security Session',
    organizer: 'TKREC CSE Dept & TechSprint Club (National Cybersecurity Awareness Month)',
    date: 'Oct 3, 2026',
    badge: 'CYBERSECURITY',
    featured: false,
  },
  {
    id: 'spectrum-2k25',
    title: 'SPECTRUM 2K25 (AI - Mirror Challenge)',
    organizer: 'TKRCET CSE Dept',
    date: 'Nov 24–25, 2025',
    badge: 'AI CHALLENGE',
    featured: false,
  },
  {
    id: 'fabrix-inside-2',
    title: 'FABRIX INSIDE 2.0',
    organizer: 'Microsoft Fabric User Group Hyderabad (MFUGHYD) & Student Nexus at Microsoft Office',
    date: 'Oct 25, 2025',
    badge: 'MICROSOFT OFFICE HYD',
    featured: false,
  },
  {
    id: 'kalams-space-2k25',
    title: "Kalam's Space Convention 2K25",
    organizer: "Kalam's Institute of Youth Excellence (ISRO Space Tutor) at GMR Convention, Hyderabad",
    date: 'Oct 15, 2025',
    badge: 'SPACE CONVENTION',
    featured: false,
  },
];

export const CERTIFICATIONS = [
  {
    id: 'ms-linkedin-genai',
    title: 'Career Essentials in Generative AI by Microsoft and LinkedIn',
    issuer: 'Microsoft & LinkedIn Learning',
    date: 'Sept 9, 2026',
    tag: 'Generative AI',
  },
  {
    id: 'databricks-genai',
    title: 'Databricks Accredited Generative AI Fundamentals',
    issuer: 'Databricks Academy',
    date: 'Sept 9, 2026',
    tag: 'Accredited',
  },
  {
    id: 'cisco-modern-ai',
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    date: 'Sept 9, 2026',
    tag: 'Modern AI',
  },
  {
    id: 'ibm-prompt-eng',
    title: 'Prompt Engineering for Everyone (AI0117EN)',
    issuer: 'Cognitive Class / IBM Developer Skills Network',
    date: 'Sept 10, 2026',
    tag: 'Prompt Eng',
  },
  {
    id: 'uipath-automation',
    title: 'Introduction to Automation',
    issuer: 'UiPath',
    date: 'Sept 8, 2026',
    tag: 'Automation',
  },
  {
    id: 'hp-data-science',
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE / HP Foundation',
    date: 'Sept 11, 2026',
    tag: 'Analytics',
  },
  {
    id: 'kaggle-ml',
    title: 'Intro to Machine Learning',
    issuer: 'Kaggle',
    date: 'Sept 11, 2026',
    tag: 'ML',
  },
  {
    id: 'linkedin-what-is-genai',
    title: 'What Is Generative AI?',
    issuer: 'LinkedIn Learning',
    date: 'Sept 9, 2026',
    tag: 'GenAI Core',
  },
];

export const CHATBOT_QUICK_PROMPTS = [
  'Tell me about her flagship projects',
  'What is her tech stack?',
  'Show hackathon wins & TKREC events',
  'List her 8 certifications',
  'How can a recruiter contact Reshmi?',
];
