// Single source of truth — every value here is drawn from Nabeel Ahmad's CV
// (public/nabeel-full-stack-engineer-cv.pdf). Copy is tightened for the web but
// kept factually exact: no invented employers, projects, titles, or metrics.

export const profile = {
  name: 'Nabeel Ahmad',
  firstName: 'Nabeel',
  lastName: 'Ahmad',
  role: 'Full-Stack Engineer',
  location: 'Lahore, Pakistan',
  email: 'nabeel.dev.eng@gmail.com',
  phone: '+923117064200',
  phoneDisplay: '+92 311 7064200',
  linkedin: 'https://www.linkedin.com/in/nabeelahmaddev/',
  cvPath: '/nabeel-full-stack-engineer-cv.pdf',
  availability: 'Open to select engineering roles',
  // Rotating words that "stream" in the hero, echoing his LLM-streaming work.
  streamPhrases: [
    'AI-integrated systems',
    'cloud-native applications',
    'distributed microservices',
    'RAG pipelines',
    'AI workflows',
    'real-time data platforms',
  ],
  tagline:
    'I design and ship scalable, cloud-native systems — and lately, the AI that runs inside them.',
} as const;

// Two-part bio rewritten from the CV summary.
export const about = {
  lead:
    'Full Stack Software Engineer with 7 years of experience building web platforms end to end, mainly with NestJS and Node.js on the backend and Next.js, React, and React Native on the frontend.',
  body: [
    'I work across the whole stack — from event-driven backend services and microservices on AWS and GCP to high-performance, SEO-friendly front-ends. My focus is production-grade systems where scalability, reliability, and performance are non-negotiable. Currently leading a multi-tenant cybersecurity risk and learning platform built around a deterministic scoring engine with a RAG layer on top.',
    'I led engineering on Keyhole, a social listening platform acquired by Muck Rack in 2024. Most recently I\'ve gone deep on AI: RAG pipelines, LLM-powered features, and intelligent automation woven directly into the products I build.',
  ],
  facts: [
    { label: 'Based in', value: 'Lahore, Pakistan' },
    { label: 'Experience', value: '7+ years' },
    { label: 'Focus', value: 'AI · Cloud · Scale' },
    { label: 'Status', value: 'Open to work' },
  ],
} as const;

export type Experience = {
  company: string;
  title: string;
  period: string;
  start: string;
  summary: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    company: 'InvoZone',
    title: 'Senior Software Engineer',
    period: 'Oct 2021 — Present',
    start: '2021',
    summary:
      'Leading a real-time social media analytics platform and its move into AI-assisted insight.',
    points: [
      'Lead development of a social media analytics platform delivering real-time insight across Instagram, Twitter/X, Facebook, TikTok, YouTube, blogs, and forums.',
      'Integrated OpenAI APIs with streaming responses, cutting manual report-generation time by 60% and sharpening client turnaround.',
      'Designed LLM-based content summarization and automated reporting features.',
      'Built micro-services and RESTful APIs in NestJS to aggregate, filter, and serve live metadata.',
      'Delivered the front-end in Next.js — high-performance, SEO-friendly dashboards with interactive charts for reach, engagement, sentiment, and share-of-voice, plus post streams and media walls.',
      'Coordinated inter-service communication via RabbitMQ, Pub/Sub, and Apache Pulsar.',
    ],
  },
  {
    company: 'Petsaal Technologies',
    title: 'Software Engineer',
    period: 'Sept 2020 — Oct 2021',
    start: '2020',
    summary:
      'Shipped core features and tuned the backend for speed and reliability.',
    points: [
      'Designed and shipped key features that improved user experience and lifted customer satisfaction.',
      'Optimized backend queries and caching strategy, reducing API response time by 45% and dashboard load speed by 35%.',
      'Worked closely with cross-functional teams to align solutions with business goals and client needs.',
      'Identified and resolved critical bugs, reducing downtime and improving overall system reliability.',
    ],
  },
  {
    company: 'Bloomrix',
    title: 'Software Developer',
    period: 'Sep 2019 — Sept 2020',
    start: '2019',
    summary:
      'Built a content platform end-to-end, from scraping pipelines to a polished UI.',
    points: [
      'Designed and launched a user-friendly novel platform that grew a significant user base.',
      'Built efficient web-scraping scripts to gather and refresh content automatically.',
      'Created a robust database structure for effective storage, retrieval, and updates of scraped data.',
      'Designed RESTful APIs with the Node.js REST framework for front-end/back-end communication.',
      'Integrated OAuth authentication and role-based access control (RBAC) to harden security.',
      'Built front-end components with React, Redux, and Material-UI, improving page-load times by 30%.',
    ],
  },
];

export type Project = {
  name: string;
  tagline: string;
  url: string;
  role: string;
  challenge: string;
  solution: string;
  result: string;
  tech: string[];
  // Real product screenshot shown as the case-study visual.
  image: string;
  // Two hues used for the tint/glow framing the screenshot.
  accent: [string, string];
};

export const projects: Project[] = [
  {
    name: 'Cybrology',
    tagline: 'AI-driven cybersecurity risk-assessment & training',
    url: 'https://cybrology.com',
    role: 'Team Lead · AI & Platform',
    challenge:
      'Security teams needed continuous, credible risk assessment and training — not one-off audits.',
    solution:
      'Led a team to build a platform with a RAG pipeline at its core, grounded in real cybersecurity knowledge bases: adaptive LMS skill assessments, personalized learning paths, realistic phishing simulations, live labs, gamified leaderboards, and team analytics.',
    result:
      'Instant vulnerability checks, a personalized risk index, and compliance readiness for SOC 2, HIPAA, GDPR, and NIST.',
    tech: ['Next.js', 'RAG', 'LLM', 'AI Workflows', 'LMS'],
    image: '/projects/cybrology.jpeg',
    accent: ['#6366F1', '#A855F7'],
  },
  {
    name: 'Ask — Hulul',
    tagline: 'Event management for the Saudi government',
    url: 'https://hulul.askco.sa',
    role: 'Full-Stack Engineer',
    challenge:
      'A government-grade event platform needed seamless planning and registration at scale, with strict availability.',
    solution:
      'Built a fast, responsive Next.js front-end backed by NestJS microservices containerized with Docker, deployed on Google Cloud Platform.',
    result:
      'A scalable, secure, highly-available platform serving public-sector event planning and registration.',
    tech: ['Next.js', 'NestJS', 'Docker', 'GCP', 'Microservices'],
    image: '/projects/hulul.jpeg',
    accent: ['#A855F7', '#EC4899'],
  },
  {
    name: 'Keyhole — Muck Rack',
    tagline: 'Social media insights for brands & agencies',
    url: 'https://keyhole.co',
    role: 'Full-Stack Engineer',
    challenge:
      'Brands, agencies, and institutions needed analytics that go beyond vanity metrics to real decisions.',
    solution:
      'Integrated React, Node.js, Express, CakePHP, and NestJS with MySQL to power Keyhole\'s comprehensive social analytics.',
    result:
      'A social insights platform, now part of Muck Rack, helping teams monitor presence and make data-driven decisions.',
    tech: ['React', 'Node.js', 'Express', 'NestJS', 'MySQL'],
    image: '/projects/keyhole.jpeg',
    accent: ['#EC4899', '#F59E0B'],
  },
  {
    name: 'Nano Apply',
    tagline: 'AI that accelerates the job hunt',
    url: 'https://nanoapply.com',
    role: 'Full-Stack Engineer',
    challenge:
      'Applying to jobs meant re-filling the same forms and rewriting the same answers, over and over.',
    solution:
      'Built a web dashboard plus a browser extension that auto-fills repetitive application forms and generates tailored answers from an uploaded resume, with multiple role-specific profiles.',
    result:
      'One place to apply faster, manage role-specific profiles, and track application history.',
    tech: ['Next.js', 'LLM', 'Browser Extension', 'PostgreSQL'],
    image: '/projects/nanoapply.jpeg',
    accent: ['#22D3EE', '#6366F1'],
  },
  {
    name: 'PropToc',
    tagline: 'AI-powered property inspection & maintenance marketplace',
    url: 'https://proptoc-demo.vercel.app',
    role: 'Full-Stack Engineer',
    challenge:
      'Homeowners needed a trusted way to get property inspections, understand defects clearly, and hire vetted maintenance vendors — all in one flow.',
    solution:
      'Launched a two-sided marketplace with a React Native customer app, Next.js admin and vendor portals, and NestJS services on PostgreSQL. A report engine converts structured inspection data into server-rendered PDFs with inline photos, severity indicators, and weighted defect scores, with an LLM layer that cleans up inspector notes and drafts summaries. Anonymous sealed bidding keeps vendors honest; milestone payments (50% up front, 50% on customer approval) protect both sides.',
    result:
      'End-to-end property inspection and maintenance lifecycle on one platform, from booking through sealed bids, AI-enhanced reports, milestone payments, and dispute resolution.',
    tech: ['React Native', 'Next.js', 'NestJS', 'PostgreSQL', 'S3', 'LLM'],
    image: '/projects/proptoc.jpeg',
    accent: ['#10B981', '#6366F1'],
  },
  {
    name: 'Ortium',
    tagline: 'AI sales enablement for marketing agencies',
    url: 'https://ortium.ai',
    role: 'Full-Stack Engineer',
    challenge:
      'Marketing agencies spent hours manually researching prospects and writing one-size-fits-all sales materials that failed to convert.',
    solution:
      'Built a Next.js and Node.js platform integrating a Marketing Analysis Agent that researches a prospect\'s marketing, customers, and competitors autonomously, plus a Sales Microsite Builder that gives each prospect a personalised buying experience generated from that research.',
    result:
      'AI-driven prospect research and personalised microsites that cut agency sales prep time and lift prospect engagement.',
    tech: ['Next.js', 'Node.js', 'AI Agents', 'LLM'],
    image: '/projects/ortium.jpeg',
    accent: ['#F59E0B', '#EC4899'],
  },
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'Java', 'SQL'],
  },
  {
    category: 'AI & LLM',
    items: ['OpenAI API', 'Claude API', 'Vertex AI', 'RAG Pipelines', 'Vector Search', 'Embeddings', 'LLM Workflows', 'Prompt Engineering'],
  },
  {
    category: 'Frontend',
    items: ['Next.js', 'React', 'React Native', 'Vue.js', 'Nuxt.js', 'Redux', 'Tailwind CSS', 'Material-UI'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'NestJS', 'Express', 'FastAPI', 'GraphQL', 'BullMQ', 'Prisma', 'TypeORM'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'AlloyDB', 'pgvector', 'Firebase', 'Supabase'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'GitHub Actions', 'RabbitMQ', 'Pub/Sub', 'Apache Pulsar'],
  },
  {
    category: 'Security',
    items: ['OAuth2', 'JWT Auth', 'RBAC', 'Multi-Tenancy', 'Row-Level Security', 'Keycloak SSO'],
  },
  {
    category: 'Testing',
    items: ['Playwright', 'Cypress', 'Jest', 'Vitest', 'Selenium', 'TDD', 'E2E Testing'],
  },
];

export type Metric = {
  value: number;
  suffix: string;
  label: string;
};

// Every figure below is a real number from the CV.
export const metrics: Metric[] = [
  { value: 60, suffix: '%', label: 'faster report generation with streaming LLMs' },
  { value: 45, suffix: '%', label: 'faster API responses after backend tuning' },
  { value: 35, suffix: '%', label: 'quicker dashboard loads' },
  { value: 30, suffix: '%', label: 'improvement in page-load times' },
];

export const stats = [
  { value: '7+', label: 'Years shipping' },
  { value: '6', label: 'Featured products' },
  { value: '3', label: 'Engineering teams' },
] as const;

export const strengths = [
  {
    title: 'Frontend & Backend',
    body: 'Fluent across the stack, with real depth on both sides — from React interfaces to NestJS services.',
  },
  {
    title: 'Team Leadership & Agile',
    body: 'Guiding teams and projects with Agile practices that keep collaboration smooth and productive.',
  },
  {
    title: 'Research & Optimization',
    body: 'Thorough research to lift system performance, cut costs, and bring in modern engineering practices.',
  },
] as const;

export const education = {
  degree: 'BS, Computer Science',
  school: 'University of Lahore',
  period: '2015 — 2019',
  location: 'Lahore, Pakistan',
} as const;

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
] as const;
