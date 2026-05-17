// ─── Services ─────────────────────────────────────────────────────────────
export const services = [
  {
    slug: 'full-stack-development',
    icon: 'Code2',
    title: 'Full-Stack Development',
    short: 'End-to-end web applications built to perform.',
    description: 'We architect and build complete web products — from pixel-perfect frontends to robust, scalable backends. Every line of code is written for performance, maintainability, and growth.',
    features: ['Next.js & React frontends', 'Node.js / NestJS backends', 'PostgreSQL & MongoDB', 'REST & GraphQL APIs', 'Microservices architecture', 'Performance optimisation'],
    tags: ['Next.js', 'React', 'Node.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    slug: 'ai-ml-solutions',
    icon: 'Brain',
    title: 'AI & ML Solutions',
    short: 'Custom intelligence built into your product.',
    description: 'From predictive models to production ML pipelines — we integrate machine learning where it creates real business value, not just buzzwords.',
    features: ['ML pipeline design & deployment', 'Predictive analytics', 'Computer vision systems', 'NLP & text analysis', 'Model optimisation & monitoring', 'Python & PyTorch / TensorFlow'],
    tags: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'AWS SageMaker'],
  },
  {
    slug: 'cloud-devops',
    icon: 'Cloud',
    title: 'Cloud & DevOps',
    short: 'Infrastructure that scales as fast as you do.',
    description: 'We design, build, and manage cloud infrastructure on AWS so your application stays fast, secure, and available — even at peak load.',
    features: ['AWS architecture design', 'Docker containerisation', 'CI/CD pipeline setup', 'Auto-scaling & load balancing', 'Infrastructure as code (Terraform)', 'Cost optimisation'],
    tags: ['AWS', 'Docker', 'Terraform', 'GitHub Actions', 'Kubernetes'],
  },
  {
    slug: 'erp-integrations',
    icon: 'Database',
    title: 'ERP & Enterprise Integrations',
    short: 'Connect your SAP and legacy systems to the modern web.',
    description: 'We build modern API layers, dashboards, and interfaces on top of existing SAP and ERP systems — so your teams get modern tools without replacing the core.',
    features: ['SAP integration & API layers', 'Legacy system modernisation', 'Custom ERP modules', 'Real-time data sync', 'Enterprise middleware', 'Secure data pipelines'],
    tags: ['SAP', 'REST APIs', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    slug: 'data-analytics',
    icon: 'BarChart3',
    title: 'Data Analytics & Dashboards',
    short: 'Turn raw data into decisions.',
    description: 'We build real-time dashboards, data pipelines, and business intelligence tools that give your leadership team the visibility they need to act fast.',
    features: ['Real-time BI dashboards', 'Data pipeline architecture', 'Apache Kafka & Flink', 'Custom reporting tools', 'KPI tracking systems', 'Data warehouse design'],
    tags: ['Python', 'Kafka', 'Flink', 'Pandas', 'AWS', 'Recharts'],
  },
  {
    slug: 'ui-ux-design',
    icon: 'Palette',
    title: 'UI/UX Design',
    short: 'Interfaces your users will actually enjoy.',
    description: 'Design is not decoration — it is function. We create user experiences that reduce friction, increase conversion, and make complex software feel effortless.',
    features: ['User research & wireframing', 'High-fidelity Figma prototypes', 'Design system creation', 'Accessibility (WCAG 2.1)', 'Usability testing', 'Handoff-ready specs'],
    tags: ['Figma', 'Design Systems', 'Prototyping', 'WCAG', 'UX Research'],
  },
  {
    slug: 'mvp-development',
    icon: 'Rocket',
    title: 'MVP Development',
    short: 'Idea to live product in 6–8 weeks.',
    description: 'We help founders validate their ideas fast. Fixed price, defined scope, investor-ready output — so you can test with real users before over-engineering.',
    features: ['6–8 week delivery', 'Fixed-price engagements', 'Investor-ready codebase', 'Full-stack delivery', 'Post-launch support included', 'Starting from $999'],
    tags: ['Next.js', 'Node.js', 'AWS', 'Docker', 'PostgreSQL'],
  },
  {
    slug: 'llm-automation',
    icon: 'Bot',
    title: 'LLM & AI Automation',
    short: 'Language model integrations that save real hours.',
    description: 'We build custom LLM-powered tools — internal chatbots, document intelligence, workflow automation — using the latest open and closed-source language models.',
    features: ['RAG pipeline design', 'Custom AI chatbots', 'Document processing & extraction', 'LangChain integrations', 'OpenAI / Anthropic / Mistral', 'Workflow automation agents'],
    tags: ['LangChain', 'OpenAI', 'Python', 'RAG', 'FastAPI'],
  },
]

// ─── Tech stack ───────────────────────────────────────────────────────────
export const techStack = [
  'Next.js', 'React', 'Node.js', 'Python', 'TypeScript',
  'AWS', 'Docker', 'PostgreSQL', 'MongoDB', 'Redis',
  'SAP', 'TensorFlow', 'LangChain', 'Kubernetes', 'Terraform',
  'Figma', 'FastAPI', 'Flask', 'GitHub Actions', 'Kafka',
]

// ─── Stats ────────────────────────────────────────────────────────────────
// export const stats = [
//   { value: 50, suffix: '+', label: 'Projects Delivered' },
//   { value: 30, suffix: '+', label: 'Happy Clients' },
//   { value: 3,  suffix: '+', label: 'Years Experience' },
//   { value: 100, suffix: '%', label: 'Client Satisfaction' },
// ]

// ─── Testimonials ─────────────────────────────────────────────────────────
export const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'CTO',
    company: 'LogiFlow India',
    vertical: 'Logistics SaaS',
    review: 'Elevare built our entire SAP integration layer in six weeks. What would have taken our internal team six months — they delivered with full documentation, zero-downtime deployment, and a codebase we are genuinely proud of.',
    rating: 5,
  },
  {
    name: 'Priya Krishnamurthy',
    role: 'Founder',
    company: 'DataLens Analytics',
    vertical: 'Data Analytics',
    review: 'The ML pipeline they architected processes our ten million daily records with sub-second latency. They understood our business context from day one — not just the technical requirements. That is rare.',
    rating: 5,
  },
  {
    name: 'Rahul Sharma',
    role: 'Product Manager',
    company: 'HealthOS',
    vertical: 'HealthTech',
    review: 'We came with a vague idea and an eight-week deadline. Elevare scoped, designed, built, and shipped our MVP on time. The LLM-powered document processing alone saved our team forty hours per week.',
    rating: 5,
  },
  {
    name: 'Sneha Iyer',
    role: 'CEO',
    company: 'EduScale',
    vertical: 'EdTech',
    review: 'Their cloud work cut our AWS bill by 35% while doubling our uptime. They treat your product like it is their own — that level of ownership is genuinely hard to find in any agency.',
    rating: 5,
  },
]

// ─── Blog posts ───────────────────────────────────────────────────────────
export const blogPosts = [
  {
    slug: 'ml-pipelines-aws',
    tag: 'AI & ML',
    title: 'Building Production-Ready ML Pipelines on AWS',
    excerpt: 'From model training to real-time inference — how we architect scalable ML systems that hold up under production load without breaking your budget.',
    readTime: '8 min',
    date: 'May 2025',
  },
  {
    slug: 'sap-api-layer',
    tag: 'ERP Integration',
    title: 'Modernising SAP Without Replacing It: The API Layer Approach',
    excerpt: 'How mid-size companies unlock modern web and mobile interfaces on top of their existing SAP investment — without the costly rip-and-replace.',
    readTime: '6 min',
    date: 'Apr 2025',
  },
  {
    slug: 'rag-vs-fine-tuning',
    tag: 'LLM',
    title: 'RAG vs Fine-Tuning: When to Use Each for Enterprise AI',
    excerpt: 'The practical tradeoffs between retrieval-augmented generation and fine-tuning — and how to choose the right approach for your production use case.',
    readTime: '10 min',
    date: 'Mar 2025',
  },
  {
    slug: 'nextjs-performance',
    tag: 'Web Development',
    title: 'How We Achieved a 96 Lighthouse Score on a Complex SaaS App',
    excerpt: 'A practical walkthrough of the performance optimisations — image strategies, bundle splitting, edge caching — that pushed our client from 40 to 96.',
    readTime: '7 min',
    date: 'Feb 2025',
  },
  {
    slug: 'saas-scaling-mistakes',
    tag: 'SaaS',
    title: 'The 6 Technical Mistakes Early SaaS Founders Make at Scale',
    excerpt: 'Lessons from building 50+ products: the architectural decisions that seem fine at 100 users and become nightmares at 10,000.',
    readTime: '9 min',
    date: 'Jan 2025',
  },
  {
    slug: 'data-dashboard-design',
    tag: 'Data Analytics',
    title: 'Designing Data Dashboards That Executives Actually Use',
    excerpt: 'Most dashboards are ignored. Here is how we approach dashboard design so that the right people look at the right numbers every morning.',
    readTime: '5 min',
    date: 'Dec 2024',
  },
]

// ─── Team ─────────────────────────────────────────────────────────────────
export const team = [
  {
    name: 'Founder & Full-Stack Engineer',
    role: 'ML · Cloud · Full-Stack',
    bio: 'Leads product architecture and ML pipeline design. Specialises in AWS infrastructure, Python backends, and end-to-end delivery.',
    skills: ['Python', 'AWS', 'Next.js', 'Flask', 'Docker', 'ML Pipelines'],
  },
  {
    name: 'SAP & Full-Stack Engineer',
    role: 'SAP · Backend · LLM',
    bio: 'Deep expertise in SAP integrations and enterprise systems, combined with modern full-stack and LLM engineering capabilities.',
    skills: ['SAP', 'Node.js', 'LangChain', 'React', 'REST APIs', 'PostgreSQL'],
  },
  {
    name: 'Design & Full-Stack Engineer',
    role: 'UI/UX · SAP · Frontend',
    bio: 'Bridges design and engineering. Creates high-fidelity interfaces and design systems, while contributing to frontend and SAP development.',
    skills: ['Figma', 'React', 'Tailwind CSS', 'SAP', 'TypeScript', 'Design Systems'],
  },
]

// ─── Portfolio ────────────────────────────────────────────────────────────
export const projects = [
  {
    title: 'Enterprise Analytics Platform',
    category: 'Data Analytics · AWS · React',
    description: 'Real-time BI dashboard with ML-powered forecasting for a manufacturing firm. Processes 10M+ events per day with sub-second query response.',
    tech: ['Next.js', 'Python', 'AWS', 'Kafka', 'PostgreSQL'],
    color: 'from-teal-600 to-teal-500',
  },
  {
    title: 'SAP Integration API Layer',
    category: 'ERP · SAP · Node.js',
    description: 'Modern REST API built over a legacy SAP ERP system, enabling mobile apps and third-party tools to connect without touching the core system.',
    tech: ['Node.js', 'SAP', 'Docker', 'PostgreSQL', 'Redis'],
    color: 'from-slate-600 to-teal-700',
  },
  {
    title: 'AI Document Intelligence',
    category: 'LLM · RAG · Python',
    description: 'LLM-powered document processing system that extracts, classifies, and summarises enterprise documents with 95%+ accuracy.',
    tech: ['LangChain', 'OpenAI', 'FastAPI', 'Redis', 'AWS'],
    color: 'from-teal-700 to-teal-600',
  },
  {
    title: 'Logistics SaaS MVP',
    category: 'SaaS · Full-Stack · DevOps',
    description: 'Full-stack logistics management SaaS delivered in seven weeks — from wireframes to live production on AWS with a CI/CD pipeline.',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
    color: 'from-teal-700 to-slate-600',
  },
]
