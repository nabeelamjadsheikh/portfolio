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
  github: 'https://github.com/nabeelamjadsheikh',
  portfolio: 'https://nabeelahmad.vercel.app',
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
    'I led engineering on Keyhole, a social listening product acquired by Muck Rack in 2024, and I currently lead a multi-tenant cybersecurity risk and learning platform built around a deterministic scoring engine with a RAG layer on top.',
    'I’m comfortable owning a system from schema design and service architecture through to the dashboards users actually see — event-driven backends on AWS and GCP, AI features woven into the product, and front-ends that stay fast and SEO-friendly.',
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
    period: 'Oct 2021 — Present · Remote',
    start: '2021',
    summary:
      'Led engineering on Keyhole, a social listening platform later acquired by Muck Rack.',
    points: [
      'Led engineering on Keyhole (acquired by Muck Rack in 2024), a social listening platform for global brands and agencies, and introduced OpenAI-powered summarization and automated reporting with streamed responses, cutting manual report preparation time by around 60%.',
      'Built NestJS microservices that aggregate, filter, and serve live social metadata, handling inter-service messaging across 3 brokers (RabbitMQ, Google Pub/Sub, and Apache Pulsar).',
      'Created the Next.js frontend with dashboards for 4 metrics (reach, engagement, sentiment, and share of voice), plus post streams and media walls.',
      'Joined client calls to scope requirements and flag technical constraints before they became rework.',
    ],
  },
  {
    company: 'Petsaal Technologies',
    title: 'Software Engineer',
    period: 'Sept 2020 — Oct 2021 · Lahore (On-site)',
    start: '2020',
    summary:
      'Tuned the backend for speed and stamped out the bugs behind most downtime.',
    points: [
      'Rewrote the slowest backend queries and put a caching layer in front of them, reducing API response time by 45% and dashboard load time by 35%.',
      'Resolved the recurring production bugs behind most of the downtime.',
      'Partnered with 2 teams (product and QA) to keep releases aligned with client requirements.',
    ],
  },
  {
    company: 'Bloomrix',
    title: 'Software Developer',
    period: 'Sept 2019 — Sept 2020 · Lahore (On-site)',
    start: '2019',
    summary:
      'Shipped a novel-reading platform from scratch, owning four layers end to end.',
    points: [
      'Shipped a novel-reading web platform from scratch and grew it to a steady active user base, owning 4 layers: scraping pipelines, the database schema, Node.js REST APIs, and the frontend.',
      'Built scraping pipelines that refresh content automatically, backed by a database schema designed for large volumes of scraped content.',
      'Built Node.js REST APIs with OAuth login and role-based access control.',
      'Improved page load times by 30% with React.js, Redux, and Material-UI frontend components.',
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
    tagline: 'Cyber risk assessment & AI learning platform',
    url: 'https://cybrology.com',
    role: 'Team Lead · AI & Platform',
    challenge:
      'Security teams needed continuous, credible risk assessment and training — not one-off audits, and not an LLM guessing at compliance.',
    solution:
      'Directed the team building a multi-tenant platform in a Turborepo monorepo: a Next.js App Router web app, a NestJS API, a separate BullMQ worker, and a Python FastAPI service that owns all AI features. A deterministic risk engine scores organizations from 0 to 100 using a versioned question bank, server-side skip logic, and passive domain checks (TLS, SPF/DKIM/DMARC, breach lookups), with the LLM limited to narrating gaps the rule engine has already flagged. A RAG layer over course transcripts (Whisper, semantic chunking, Vertex AI embeddings, vector search in AlloyDB) turns a user’s risk gaps into an ordered learning path.',
    result:
      'Answers map to a NIST CSF control library with per-framework status reporting for 6 frameworks, including GDPR, ISO 27001, HIPAA, PCI DSS, and SOC 2. Tenant isolation is enforced at 3 layers — JWT claims, a tenant-scoped base repository, and PostgreSQL row-level security — alongside an LMS with video lessons, quizzes, certificates, phishing simulations, and 7 locales including RTL Arabic.',
    tech: ['Next.js', 'NestJS', 'BullMQ', 'FastAPI', 'Vertex AI', 'AlloyDB', 'PostgreSQL', 'Turborepo'],
    image: '/projects/cybrology.jpeg',
    accent: ['#6366F1', '#A855F7'],
  },
  {
    name: 'PropToc',
    tagline: 'Property inspection & maintenance marketplace',
    url: 'https://proptoc-demo.vercel.app',
    role: 'Full-Stack Engineer',
    challenge:
      'Homeowners needed a trusted way to get property inspections, understand defects clearly, and hire vetted maintenance vendors — all in one flow.',
    solution:
      'Launched a two-sided marketplace where homeowners buy inspection plans, receive an AI-enhanced report, and collect bids from vetted vendors, spanning a React Native customer app, Next.js admin and vendor portals, and NestJS services on PostgreSQL with S3 storage. A report engine turns structured inspection data into server-rendered PDFs with inline photos, severity indicators, and a weighted defect score per property, with an LLM layer that cleans up inspector notes and drafts the summary.',
    result:
      'Anonymous sealed bidding keeps vendors and customers hidden from each other until an offer is accepted, and a milestone payment flow (50% up front, 50% on customer approval) handles commission, invoices, payout tracking, and a dispute state that holds the final payment.',
    tech: ['React Native', 'Next.js', 'NestJS', 'PostgreSQL', 'S3', 'LLM'],
    image: '/projects/proptoc.jpeg',
    accent: ['#10B981', '#6366F1'],
  },
  {
    name: 'Ortium',
    tagline: 'Sales enablement for marketing agencies',
    url: 'https://app.ortium.ai',
    role: 'Full-Stack Engineer',
    challenge:
      'Marketing agencies spent hours manually researching prospects and writing one-size-fits-all sales materials that failed to convert.',
    solution:
      'Developed a sales enablement platform with a Next.js frontend and Node.js backend, integrating AI and LLM workflows into a Marketing Analysis Agent that researches a prospect’s marketing, customers, and competitors.',
    result:
      'A Sales Microsite Builder gives each prospect a personalised buying experience built from that research.',
    tech: ['Next.js', 'Node.js', 'AI', 'LLM'],
    image: '/projects/ortium.jpeg',
    accent: ['#F59E0B', '#EC4899'],
  },
  {
    name: 'Keyhole',
    tagline: 'Social media analytics & listening platform',
    url: 'https://keyhole.co',
    role: 'Lead Engineer',
    challenge:
      'Brands, agencies, and PR teams needed analytics that go beyond vanity metrics to real decisions.',
    solution:
      'Powered mention, hashtag, influencer, and sentiment tracking across React.js, Node.js, Express.js, CakePHP, and NestJS on MySQL.',
    result:
      'Acquired by Muck Rack in 2024 and now part of its PR and communications suite.',
    tech: ['React', 'Node.js', 'Express', 'CakePHP', 'NestJS', 'MySQL'],
    image: '/projects/keyhole.jpeg',
    accent: ['#EC4899', '#F59E0B'],
  },
  {
    name: 'Ask (Hulul)',
    tagline: 'Event management for the Saudi government',
    url: 'https://hulul.askco.sa',
    role: 'Full-Stack Engineer',
    challenge:
      'A government entity needed an event platform covering setup and publishing through to attendee registration, with strict availability.',
    solution:
      'Delivered the platform with a fast, responsive Next.js frontend and a backend split into NestJS microservices containerized with Docker.',
    result:
      'Deployed on Google Cloud Platform, with scaling, access control, and high availability handled at the infrastructure layer.',
    tech: ['Next.js', 'NestJS', 'Docker', 'GCP'],
    image: '/projects/hulul.jpeg',
    accent: ['#A855F7', '#EC4899'],
  },
  {
    name: 'NanoApply',
    tagline: 'AI job application assistant',
    url: 'https://nanoapply.com',
    role: 'Full-Stack Engineer',
    challenge:
      'Applying to jobs meant re-filling the same forms and rewriting the same answers, over and over.',
    solution:
      'Released a web dashboard and browser extension that fill in repetitive application forms and draft tailored answers from an uploaded resume.',
    result:
      'Multiple role-specific profiles and application history live in one place.',
    tech: ['Next.js', 'LLM', 'Browser Extension'],
    image: '/projects/nanoapply.jpeg',
    accent: ['#22D3EE', '#6366F1'],
  },
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'Java', 'PHP', 'SQL'],
  },
  {
    category: 'AI & LLM',
    items: ['OpenAI API', 'Claude API', 'Vertex AI (Gemini)', 'RAG Pipelines', 'Embeddings', 'Vector Search', 'LLM Workflows', 'Prompt Engineering', 'Streaming Responses'],
  },
  {
    category: 'Frontend',
    items: ['Next.js (App Router)', 'React.js', 'React Native', 'Vue.js', 'Nuxt.js', 'Redux', 'Tailwind CSS', 'Material-UI', 'Figma'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'NestJS', 'Express.js', 'FastAPI', 'Flask', 'Django', 'Laravel', 'tRPC', 'GraphQL', 'REST APIs', 'BullMQ', 'Prisma', 'TypeORM'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Firebase', 'AlloyDB', 'pgvector'],
  },
  {
    category: 'Architecture',
    items: ['Multi-Tenant SaaS', 'Microservices', 'Event-Driven', 'WebSockets', 'SSE', 'Message Queues', 'Serverless (Lambda)'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'GCP (GKE, Cloud Run)', 'Docker', 'Kubernetes', 'Terraform (basics)', 'GitHub Actions', 'CI/CD', 'RabbitMQ', 'Pub/Sub', 'Apache Pulsar', 'Vercel', 'Railway'],
  },
  {
    category: 'Security',
    items: ['OAuth2', 'JWT', 'RBAC', 'Multi-Tenancy', 'Row-Level Security', 'Keycloak SSO'],
  },
  {
    category: 'Integrations',
    items: ['Stripe', 'PayPal', 'Square', 'HelloSign', 'HubSpot', 'Twilio', 'SendGrid', 'LinkedIn API'],
  },
  {
    category: 'Testing & Workflow',
    items: ['Playwright', 'Cypress', 'Selenium', 'Jest', 'Vitest', 'TDD', 'E2E Testing', 'Turborepo', 'Agile'],
  },
  {
    category: 'AI Dev Tools',
    items: ['Cursor', 'Claude Code', 'GitHub Copilot', 'ChatGPT', 'Codex'],
  },
];

export type Metric = {
  value: number;
  suffix: string;
  label: string;
};

// Every figure below is a real number from the resume.
export const metrics: Metric[] = [
  { value: 60, suffix: '%', label: 'less manual report prep with streamed LLM summaries' },
  { value: 45, suffix: '%', label: 'faster API responses after query and caching work' },
  { value: 35, suffix: '%', label: 'quicker dashboard load times' },
  { value: 30, suffix: '%', label: 'faster page loads with React, Redux and Material-UI' },
];

export const education = {
  degree: 'BS, Computer Science',
  school: 'University of Lahore',
  period: '2015 — 2019',
  location: 'Lahore, Pakistan',
} as const;
