export type ProjectCategory = 'all' | 'frontend' | 'motion' | 'backend';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  domainUrl: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  stack: string[];
  accentColor: string;
  caseStudy: {
    role: string;
    timeline: string;
    challenge: string;
    architecture: string;
    highlights: string[];
    metrics: ProjectMetric[];
  };
}

export interface SkillItem {
  id: string;
  name: string;
  subtitle: string;
  iconName:
    | 'deployed_code'
    | 'bolt'
    | 'dns'
    | 'api'
    | 'database'
    | 'palette'
    | 'view_in_ar'
    | 'animation';
  accentClass: string;
  summary: string;
  yearsLabel: string;
}

export interface AdvantageCard {
  id: string;
  title: string;
  description: string;
  colSpan: string;
  iconName: 'code_blocks' | 'devices' | 'speed' | 'hub' | 'groups' | 'work_history';
  iconWrapperClass: string;
  isWide?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  period: string;
  companyAndLocation: string;
  description: string;
  dotColorClass: string;
  deliverables: string[];
}

export const HERO_PREVIEW = {
  domain: 'cloudpulse.baradaryan.dev',
  imageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrC45WJaO9ju3CZ4uWzy8b0q5Mn4Q8JtRDsKcRd8oUC94qwepN9QWahysugZms5TxVS0fN-OgZsTlJYasDJPboes1HCV-i-gPLi9UKYqqTs8ZggJ01bYRps4elA6v_tOa1sUtj1h7gQ7Yv-mj4TLzLRDefJifMf57mXrRvqV9vqIHp-DaxgxG-txJ8y4XI1M5PxSYm-0iVHUmOzbtYJzQ0IvgXsvOFV6yNhVPs0-7fKxJ_czrlsQmIBY2s6a',
  imageAlt: 'CloudPulse full-stack analytics dashboard running inside a glass browser frame',
};

export const FILTER_OPTIONS: {
  id: ProjectCategory;
  label: string;
  swatchClass: string;
}[] = [
  { id: 'all', label: 'Silver · All', swatchClass: 'bg-[#D2D2D7]' },
  { id: 'frontend', label: 'Blush · Frontend', swatchClass: 'bg-[#F4C6D0]' },
  { id: 'motion', label: 'Citrus · 3D & Motion', swatchClass: 'bg-[#E8E36A]' },
  { id: 'backend', label: 'Indigo · Backend & API', swatchClass: 'bg-[#5E5CE6]' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cloudpulse',
    title: 'CloudPulse Telemetry',
    category: 'backend',
    categoryLabel: 'Backend & API',
    domainUrl: 'cloudpulse.baradaryan.dev',
    description:
      'Sub-second infrastructure metrics platform handling 15k events/min via WebSockets and MongoDB time-series collections.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBec2sfC6IC0sPPDBdDoUkeDm0m7LT56dmuDGjzYrisp3OxpZWi6aNt3A4M9GJkdS79xhNUpezwDpSjYslO6HEQQTCH6GNNGb3wYMSQ_hljewxrlQRwXEi3grjOLzZfQW8deV1tB8q7jiK3Hhpp_JLrrf4oNTQGRn-kU45HDuw7Lnk2QE1MK9lp_-rWjM6SRjdxyuRGRWEqgxJCJMGnmi2BDlbmrPhlveIv5AJlxBuL0l7_46_3D6VcR6SI',
    imageAlt: 'CloudPulse real-time telemetry dashboard',
    stack: ['Next.js', 'Node.js', 'MongoDB'],
    accentColor: '#5E5CE6',
    caseStudy: {
      role: 'Lead Full-Stack Architect',
      timeline: '8 weeks · Production SaaS Build',
      challenge:
        'Engineering teams needed live cluster visibility without waiting on 30-second polling intervals or overwhelming browser memory with unbatched WebSocket payloads.',
      architecture:
        'Built an ingestion worker in Node.js that batches incoming node metrics into 250ms ring buffers, persists compressed buckets in MongoDB time-series collections, and broadcasts delta frames over Socket.io to a Next.js App Router workspace.',
      highlights: [
        'MongoDB time-series collections with TTL compaction policies',
        'Sliding-window anomaly threshold alerts with Slack & webhook triggers',
        'Role-based multi-tenant workspace isolation via signed JWTs',
      ],
      metrics: [
        { label: 'Event Throughput', value: '15,000 / min' },
        { label: 'Stream Latency', value: '180 ms p95' },
        { label: 'Query Speedup', value: '4.2x faster' },
      ],
    },
  },
  {
    id: 'veloce',
    title: 'Veloce Headless Store',
    category: 'frontend',
    categoryLabel: 'Frontend',
    domainUrl: 'veloce.baradaryan.dev',
    description:
      'Minimalist commerce storefront with optimistic cart state, Stripe webhooks, and 99 Lighthouse performance score.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAq7573-9xqB9J0bbq3o3OO0E3R24_PYdtTTbPs8g0kfHeTraSpsWpY5xa-3Z5c9zRMgqVqN1etZUrsLDms7kJaoHP75KxCAJJsie7_vnv_KH56AzBGBS7yL9pI3L5Rs0Yge_9IhwiU0njLjIzEWG_bjuA9wFj1zCt2BY47cMfXVobPFcWg5KDJO1_dzLDu4ZKo8DgavnoKGHFVK7ysMr7yfI52wG7R5RfsTf4WGqKPn7rjj_r8BYaweCzKY6R2NIw',
    imageAlt: 'Veloce headless commerce storefront',
    stack: ['React 19', 'Express', 'Tailwind'],
    accentColor: '#F4C6D0',
    caseStudy: {
      role: 'Frontend & Checkout Engineer',
      timeline: '6 weeks · Commerce Platform',
      challenge:
        'Traditional monolithic storefronts suffered from slow cart mutations and layout shifts during variant switching on mobile connections.',
      architecture:
        'Engineered a zero-jank React 19 storefront with optimistic cart state synchronized against an Express + MongoDB inventory service and idempotent Stripe webhook fulfillment.',
      highlights: [
        'Optimistic add-to-cart and quantity mutations with rollback on inventory lock',
        'Idempotent Stripe checkout sessions and signed webhook verification',
        'Keyboard-accessible drawer cart, size matrix, and instant facet filtering',
      ],
      metrics: [
        { label: 'Lighthouse Score', value: '99 / 100' },
        { label: 'First Contentful Paint', value: '0.6 s' },
        { label: 'Checkout Conversion', value: '+28%' },
      ],
    },
  },
  {
    id: 'orbit',
    title: 'Orbit Spatial Canvas',
    category: 'motion',
    categoryLabel: '3D & Motion',
    domainUrl: 'orbit.baradaryan.dev',
    description:
      'Interactive 3D product configurator and multiplayer whiteboard powered by Three.js, GSAP timelines, and Socket.io.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBwT5zKAVkM55Jj1nZH368dx-IN5xeTzAKRgctYxIMBf_tHT3VNjxPv-ZCdjqnTJqLjAJ81SJzJpqLimHoO8itbVtIEMdTr2WsUmozTg72QOhGTgg_z2ZnjVkiN3uXlBge7NaDTvDwdeXJsCqKSCNrLGqolGhtvTcoHPoapfWwoWcfHCLXk3DKhq1REcMYivKljv5GQWvkRi6iFZuSJOPMcXfSFYY6SxeZuqfKoG0GkDl6udcQi4OhQoMb0-Mg',
    imageAlt: 'Orbit 3D collaborative spatial canvas',
    stack: ['Three.js', 'GSAP', 'React'],
    accentColor: '#E8E36A',
    caseStudy: {
      role: 'Creative & Spatial Engineer',
      timeline: '5 weeks · Interactive WebGL Tool',
      challenge:
        'Design teams reviewing hardware prototypes remotely needed synchronized camera presets, live material swaps, and smooth 60fps transitions across devices.',
      architecture:
        'Combined a custom Three.js PBR material pipeline with GSAP camera-rail timelines and lightweight cursor/annotation presence rooms.',
      highlights: [
        'Physically based aluminum, anodized glass, and matte polymer shaders',
        'Interpolated GSAP camera waypoints for guided product tours',
        'Throttled 30Hz multiplayer spatial pins and real-time comments',
      ],
      metrics: [
        { label: 'Frame Budget', value: '60 fps' },
        { label: 'Asset Bundle', value: '1.4 MB gzipped' },
        { label: 'Sync Drift', value: '< 45 ms' },
      ],
    },
  },
  {
    id: 'monarch',
    title: 'Monarch API Gateway',
    category: 'backend',
    categoryLabel: 'Backend & API',
    domainUrl: 'monarch.baradaryan.dev',
    description:
      'Rate-limited developer gateway with JWT rotation, Redis caching, and automated MongoDB query latency profiling.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDo914ic7kmyNHyuK0n0cWWP1zEMUwn1DtmBP5ivwrnxT2AEF3ipr1EyWscMHIcZOQ7Q50uC0HTRBLMTECsrTDL_FfE2hU35-zug6s4GE5bfsiVk3P2b5aTQEKN3Tzszn5ALHThf7Qrc_QeIMMCF_KMLPKs1YBsTMOa5J4_0hdUWoW6y2vTL2czF87h1-YHAPCJpn-IGQvq7px2FiUAMip8zuQr7AuSlm5Q3TztJvPnQ6ldTHXCxASYuIHS43Y',
    imageAlt: 'Monarch API gateway and query profiler',
    stack: ['Express', 'MongoDB', 'Node.js'],
    accentColor: '#5E5CE6',
    caseStudy: {
      role: 'Backend Systems Developer',
      timeline: '7 weeks · Developer Infrastructure',
      challenge:
        'Internal microservices lacked unified token-bucket rate limiting, rotating refresh tokens, and visibility into slow MongoDB aggregation stages.',
      architecture:
        'Designed an Express edge proxy with sliding-window Redis rate limiters, asymmetric RS256 JWT rotation, and an automated slow-query explain analyzer.',
      highlights: [
        'Token-bucket rate limiting per API key and IP CIDR range',
        'Zero-downtime JWKS key rotation with reuse detection',
        'Automated index recommendation engine for slow MongoDB pipelines',
      ],
      metrics: [
        { label: 'Proxy Overhead', value: '2.1 ms' },
        { label: 'Cache Hit Ratio', value: '94.6%' },
        { label: 'p95 Latency Drop', value: '-41%' },
      ],
    },
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'react',
    name: 'React',
    subtitle: 'UI Architecture',
    iconName: 'deployed_code',
    accentClass: 'text-[#0071E3]',
    summary: 'Concurrent rendering, custom hooks, optimistic state, and accessible component primitives.',
    yearsLabel: '3+ yrs',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    subtitle: 'SSR & App Router',
    iconName: 'bolt',
    accentClass: 'text-[#1D1D1F]',
    summary: 'Server Components, streaming Suspense boundaries, route handlers, and edge caching.',
    yearsLabel: '2.5+ yrs',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    subtitle: 'Async Runtime',
    iconName: 'dns',
    accentClass: 'text-[#2E3642]',
    summary: 'Event-driven workers, streams, WebSocket servers, and graceful process lifecycle handling.',
    yearsLabel: '3+ yrs',
  },
  {
    id: 'express',
    name: 'Express',
    subtitle: 'REST & Middleware',
    iconName: 'api',
    accentClass: 'text-[#5E5CE6]',
    summary: 'Typed middleware pipelines, Zod request validation, rate limiting, and webhook receivers.',
    yearsLabel: '3+ yrs',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    subtitle: 'Schema & Aggregation',
    iconName: 'database',
    accentClass: 'text-[#2E3642]',
    summary: 'Compound indexing, time-series collections, aggregation pipelines, and Mongoose modeling.',
    yearsLabel: '2.5+ yrs',
  },
  {
    id: 'tailwind',
    name: 'Tailwind',
    subtitle: 'Design Systems',
    iconName: 'palette',
    accentClass: 'text-[#0071E3]',
    summary: 'Tokenized scales, responsive bento grids, translucent glass surfaces, and dark contrast tuning.',
    yearsLabel: '3+ yrs',
  },
  {
    id: 'threejs',
    name: 'Three.js',
    subtitle: 'WebGL Scenes',
    iconName: 'view_in_ar',
    accentClass: 'text-[#5E5CE6]',
    summary: 'PBR materials, lighting rigs, camera rails, and smooth interactive 3D product viewers.',
    yearsLabel: '1.5+ yrs',
  },
  {
    id: 'gsap',
    name: 'GSAP',
    subtitle: 'Scroll & Motion',
    iconName: 'animation',
    accentClass: 'text-[#1D1D1F]',
    summary: 'Timeline choreography, ScrollTrigger storytelling, and reduced-motion-safe transitions.',
    yearsLabel: '2+ yrs',
  },
];

export const ADVANTAGE_CARDS: AdvantageCard[] = [
  {
    id: 'clean-code',
    title: 'Clean Code',
    description:
      'Predictable folder structures, typed API contracts, and modular React hooks that any teammate can read and extend on day one.',
    colSpan: 'col-span-12 lg:col-span-7',
    iconName: 'code_blocks',
    iconWrapperClass: 'bg-[#0071E3]/10 text-[#0071E3]',
  },
  {
    id: 'responsive-design',
    title: 'Responsive Design',
    description:
      'Fluid CSS Grid layouts and touch-ready controls crafted with equal care for 390px mobile and 1440px desktop.',
    colSpan: 'col-span-12 lg:col-span-5',
    iconName: 'devices',
    iconWrapperClass: 'bg-[#F4C6D0]/50 text-[#1D1D1F]',
  },
  {
    id: 'fast-performance',
    title: 'Fast Performance',
    description:
      'Code-splitting, indexed MongoDB queries, and lean bundle budgets for sub-second First Contentful Paint.',
    colSpan: 'col-span-12 md:col-span-4',
    iconName: 'speed',
    iconWrapperClass: 'bg-[#E8E36A]/50 text-[#1D1D1F]',
  },
  {
    id: 'api-design',
    title: 'API Design',
    description:
      'RESTful Node & Express endpoints with schema validation, JWT auth, and clear error semantics.',
    colSpan: 'col-span-12 md:col-span-4',
    iconName: 'hub',
    iconWrapperClass: 'bg-[#5E5CE6]/15 text-[#5E5CE6]',
  },
  {
    id: 'teamwork',
    title: 'Teamwork',
    description:
      'Async-friendly PR reviews, clear commit history, and close pairing with designers and product leads.',
    colSpan: 'col-span-12 md:col-span-4',
    iconName: 'groups',
    iconWrapperClass: 'bg-[#8EC5F0]/40 text-[#1D1D1F]',
  },
  {
    id: 'internship-experience',
    title: 'Internship Experience',
    description:
      'Shipped production features in agile sprints—reducing API response times by 38% and building reusable React component libraries used across 3 client apps.',
    colSpan: 'col-span-12',
    iconName: 'work_history',
    iconWrapperClass: 'bg-[#1D1D1F] text-white',
    isWide: true,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'nexastack',
    role: 'Full-Stack MERN Developer Intern',
    period: 'May 2025 – Nov 2025',
    companyAndLocation: 'NexaStack Labs · Remote',
    description:
      'Built multi-tenant analytics dashboards in Next.js and Express, optimized MongoDB aggregation pipelines, and cut p95 endpoint latency by 38%.',
    dotColorClass: 'bg-[#0071E3]',
    deliverables: [
      'Refactored 14 MongoDB aggregation queries using covered compound indexes',
      'Built typed Next.js dashboard tables with streaming server data',
      'Automated integration tests in CI covering auth and billing webhooks',
    ],
  },
  {
    id: 'studiokite',
    role: 'Frontend Engineering Intern',
    period: 'Dec 2024 – Apr 2025',
    companyAndLocation: 'StudioKite Digital · Bengaluru',
    description:
      'Delivered interactive product showcases using React, Tailwind CSS, and GSAP scroll choreography while maintaining 98+ Lighthouse accessibility scores.',
    dotColorClass: 'bg-[#2E3642]',
    deliverables: [
      'Authored a reusable 24-component Tailwind + React UI library across 3 client apps',
      'Implemented reduced-motion-aware GSAP timelines and keyboard focus traps',
      'Reduced bundle size by 31% through route-level dynamic imports',
    ],
  },
  {
    id: 'freelance',
    role: 'Freelance Full-Stack Developer',
    period: '2023 – 2024',
    companyAndLocation: 'Independent · India',
    description:
      'Designed and deployed 6 custom MERN web applications for early-stage founders, integrating Stripe billing, OAuth, and automated CI/CD.',
    dotColorClass: 'bg-[#D2D2D7]',
    deliverables: [
      'Shipped end-to-end MVPs from Figma wireframes to production VPS/Vercel deploys',
      'Integrated Stripe subscriptions, OAuth 2.0 login, and transactional email flows',
      'Maintained 99.9% uptime across client portals with structured error monitoring',
    ],
  },
];
