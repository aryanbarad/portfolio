export type ProjectCategory = 'all' | 'backend' | 'ecommerce' | 'realtime';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: 'video-streaming' | 'ecommerce' | 'realtime-chat';
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  domainUrl: string;
  githubUrl: string;
  description: string;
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
    | 'shield'
    | 'cloud';
  accentClass: string;
  summary: string;
  category: string;
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  items: string[];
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

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  university: string;
  location: string;
  period: string;
  focusAreas: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  year: string;
  detail: string;
}

export const PROFILE = {
  name: 'Barad Aryan',
  role: 'Full-Stack MERN Developer',
  email: 'aryanbarad94@gmail.com',
  phone: '+91 7433928608',
  location: 'Junagadh, Gujarat · India',
  linkedinUrl: 'https://linkedin.com/in/aryan-barad',
  linkedinLabel: 'linkedin.com/in/aryan-barad',
  githubUrl: 'https://github.com/aryanbarad',
  githubLabel: 'github.com/aryanbarad',
  resumePdfUrl: '/assets/aistudio/ARYAN_BARAD_RESUME_eba84b2e.pdf',
};

export const HERO_PREVIEW = {
  domain: 'stream.aryanbarad.dev',
  imageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrC45WJaO9ju3CZ4uWzy8b0q5Mn4Q8JtRDsKcRd8oUC94qwepN9QWahysugZms5TxVS0fN-OgZsTlJYasDJPboes1HCV-i-gPLi9UKYqqTs8ZggJ01bYRps4elA6v_tOa1sUtj1h7gQ7Yv-mj4TLzLRDefJifMf57mXrRvqV9vqIHp-DaxgxG-txJ8y4XI1M5PxSYm-0iVHUmOzbtYJzQ0IvgXsvOFV6yNhVPs0-7fKxJ_czrlsQmIBY2s6a',
  imageAlt: 'Barad Aryan MERN portfolio featured build preview',
};

export const FILTER_OPTIONS: {
  id: ProjectCategory;
  label: string;
  swatchClass: string;
}[] = [
  { id: 'all', label: 'Silver · All', swatchClass: 'bg-[#D2D2D7]' },
  { id: 'backend', label: 'Indigo · Video & API', swatchClass: 'bg-[#5E5CE6]' },
  { id: 'ecommerce', label: 'Blush · E-Commerce', swatchClass: 'bg-[#F4C6D0]' },
  { id: 'realtime', label: 'Citrus · Real-Time', swatchClass: 'bg-[#E8E36A]' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'video-streaming',
    title: 'Video Streaming Platform (YouTube Clone)',
    category: 'backend',
    categoryLabel: 'Video & REST API',
    domainUrl: 'video-stream.aryanbarad.dev',
    githubUrl: 'https://github.com/aryanbarad',
    description:
      'Full-stack video streaming backend and media platform built with JavaScript, Node.js, Express.js, MongoDB, Cloudinary storage, and JWT refresh-token authentication.',
    stack: ['JavaScript', 'MongoDB', 'Express.js', 'Node.js', 'Cloudinary', 'JWT'],
    accentColor: '#5E5CE6',
    caseStudy: {
      role: 'Full-Stack MERN Developer',
      timeline: 'Personal Project · Media & Auth Architecture',
      challenge:
        'Handling video and thumbnail uploads reliably while protecting private creator routes, subscriptions, and watch-history endpoints under scalable REST patterns.',
      architecture:
        'Structured an MVC Express.js and Node.js backend connected to MongoDB/Mongoose aggregation pipelines, offloading video and thumbnail assets to Cloudinary with JWT access and refresh-token rotation.',
      highlights: [
        'Implemented secure authentication using JWT and refresh tokens with protected routes.',
        'Integrated Cloudinary for media storage and optimized API performance.',
        'Built scalable RESTful APIs using Node.js and Express.js with MongoDB database.',
      ],
      metrics: [
        { label: 'Auth Flow', value: 'JWT + Refresh' },
        { label: 'Media CDN', value: 'Cloudinary' },
        { label: 'Architecture', value: 'MVC REST' },
      ],
    },
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Web Application',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce',
    domainUrl: 'shop.aryanbarad.dev',
    githubUrl: 'https://github.com/aryanbarad',
    description:
      'Full-stack MERN commerce application supporting product browsing, Redux Toolkit cart state, secure Stripe/Razorpay payments, and an admin dashboard for products and orders.',
    stack: ['MERN', 'Redux Toolkit', 'Stripe / Razorpay', 'Tailwind CSS'],
    accentColor: '#F4C6D0',
    caseStudy: {
      role: 'Full-Stack MERN Developer',
      timeline: 'Personal Project · Commerce & Admin Suite',
      challenge:
        'Synchronizing multi-item shopping cart updates, online payment verification, and inventory management cleanly across customer and administrator workflows.',
      architecture:
        'Built a responsive React.js storefront backed by Redux Toolkit slices, Express.js order/product APIs, MongoDB schemas, and integrated Stripe/Razorpay checkout with role-based admin controls.',
      highlights: [
        'Built a full-stack e-commerce platform using MERN stack supporting product browsing, cart management, and order processing.',
        'Implemented secure payment gateway integration (Stripe/Razorpay) for online transactions.',
        'Designed admin dashboard for product and order management.',
      ],
      metrics: [
        { label: 'State Store', value: 'Redux Toolkit' },
        { label: 'Payments', value: 'Stripe / Razorpay' },
        { label: 'Access Control', value: 'RBAC Admin' },
      ],
    },
  },
  {
    id: 'realtime-chat',
    title: 'Real-Time Chat Application',
    category: 'realtime',
    categoryLabel: 'Real-Time',
    domainUrl: 'chat.aryanbarad.dev',
    githubUrl: 'https://github.com/aryanbarad',
    description:
      'Instant messaging platform built with MERN and Socket.io featuring JWT-protected routes, real-time notifications, online user tracking, and scalable Express.js APIs.',
    stack: ['MERN', 'Socket.io', 'JWT', 'Express.js', 'MongoDB'],
    accentColor: '#E8E36A',
    caseStudy: {
      role: 'Full-Stack MERN Developer',
      timeline: 'Personal Project · WebSockets & Presence',
      challenge:
        'Delivering low-latency direct messages, unread notifications, and accurate online presence across multiple active client sessions without polling overhead.',
      architecture:
        'Paired a React.js messaging client with Socket.io bi-directional event rooms, JWT handshake verification, and MongoDB message persistence exposed through Express.js REST APIs.',
      highlights: [
        'Implemented JWT based authentication and protected routes.',
        'Developed a real-time chat application using MERN stack and Socket.io for instant messaging.',
        'Enabled real-time notifications and online user tracking.',
        'Built scalable backend APIs with Node.js and Express.js.',
      ],
      metrics: [
        { label: 'Transport', value: 'Socket.io' },
        { label: 'Route Guard', value: 'JWT Auth' },
        { label: 'Presence', value: 'Live Tracking' },
      ],
    },
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'react',
    name: 'React.js',
    subtitle: 'Component UI & Hooks',
    iconName: 'deployed_code',
    accentClass: 'text-[#0071E3]',
    summary:
      'Building modular, responsive single-page applications with React.js, Context API, and reusable UI architecture.',
    category: 'Frontend Development',
  },
  {
    id: 'redux',
    name: 'Redux Toolkit',
    subtitle: 'State Management',
    iconName: 'bolt',
    accentClass: 'text-[#5E5CE6]',
    summary:
      'Managing predictable global application state, shopping carts, and async API thunks with Redux Toolkit and Context API.',
    category: 'Frontend Development',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    subtitle: 'Backend Runtime',
    iconName: 'dns',
    accentClass: 'text-[#2E3642]',
    summary:
      'Engineering scalable server-side logic, real-time Socket.io rooms, and asynchronous I/O workflows in Node.js.',
    category: 'Backend Development',
  },
  {
    id: 'express',
    name: 'Express.js',
    subtitle: 'REST APIs & MVC',
    iconName: 'api',
    accentClass: 'text-[#5E5CE6]',
    summary:
      'Designing clean RESTful APIs using MVC architecture, middleware guards, and Swagger API documentation.',
    category: 'Backend Development',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    subtitle: 'Mongoose & Aggregation',
    iconName: 'database',
    accentClass: 'text-[#2E3642]',
    summary:
      'Handling schema design, CRUD operations, indexing, and aggregation pipelines with MongoDB and Mongoose.',
    category: 'Databases',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    subtitle: 'Responsive Styling',
    iconName: 'palette',
    accentClass: 'text-[#0071E3]',
    summary:
      'Crafting responsive interfaces across mobile and desktop using Tailwind CSS, Bootstrap, HTML5, and CSS3.',
    category: 'Frontend Development',
  },
  {
    id: 'security',
    name: 'JWT & OAuth',
    subtitle: 'Auth, bcrypt & RBAC',
    iconName: 'shield',
    accentClass: 'text-[#1D1D1F]',
    summary:
      'Securing protected routes with JWT access/refresh tokens, OAuth flows, bcrypt password hashing, and Role-Based Access Control.',
    category: 'Authentication & Security',
  },
  {
    id: 'tools',
    name: 'Cloudinary & Docker',
    subtitle: 'Git, Postman & Cloud',
    iconName: 'cloud',
    accentClass: 'text-[#0071E3]',
    summary:
      'Managing media storage on Cloudinary, API testing in Postman, version control with Git/GitHub, and basic Docker workflows.',
    category: 'Tools',
  },
];

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: [
      'React.js',
      'Redux Toolkit',
      'Context API',
      'Tailwind CSS',
      'Bootstrap',
      'Responsive Web Design',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    items: ['Node.js', 'Express.js', 'RESTful API Development', 'MVC Architecture'],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['MongoDB', 'Mongoose'],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Cloudinary', 'Docker (basic)'],
  },
  {
    id: 'auth',
    title: 'Authentication & Security',
    items: ['JWT Authentication', 'OAuth', 'bcrypt', 'Role-Based Access Control'],
  },
];

export const ADVANTAGE_CARDS: AdvantageCard[] = [
  {
    id: 'clean-code',
    title: 'MVC & Clean Architecture',
    description:
      'Structured Express.js controllers, Mongoose models, and modular React.js components with Swagger-documented APIs.',
    colSpan: 'col-span-12 lg:col-span-7',
    iconName: 'code_blocks',
    iconWrapperClass: 'bg-[#0071E3]/10 text-[#0071E3]',
  },
  {
    id: 'responsive-design',
    title: 'Responsive Design',
    description:
      'Fluid Tailwind CSS and Bootstrap interfaces crafted for seamless browsing across mobile and desktop viewports.',
    colSpan: 'col-span-12 lg:col-span-5',
    iconName: 'devices',
    iconWrapperClass: 'bg-[#F4C6D0]/50 text-[#1D1D1F]',
  },
  {
    id: 'security-first',
    title: 'Auth & Security',
    description:
      'JWT access/refresh tokens, OAuth, bcrypt hashing, and Role-Based Access Control baked into every protected route.',
    colSpan: 'col-span-12 md:col-span-4',
    iconName: 'speed',
    iconWrapperClass: 'bg-[#E8E36A]/50 text-[#1D1D1F]',
  },
  {
    id: 'api-design',
    title: 'Scalable REST & Real-Time APIs',
    description:
      'Node.js and Express.js endpoints paired with MongoDB aggregations, Socket.io events, and Stripe/Razorpay payments.',
    colSpan: 'col-span-12 md:col-span-4',
    iconName: 'hub',
    iconWrapperClass: 'bg-[#5E5CE6]/15 text-[#5E5CE6]',
  },
  {
    id: 'cloud-media',
    title: 'Cloud & Dev Tooling',
    description:
      'Cloudinary media pipelines, Git/GitHub collaboration, Postman testing, Swagger docs, and AWS Cloud Practitioner fundamentals.',
    colSpan: 'col-span-12 md:col-span-4',
    iconName: 'groups',
    iconWrapperClass: 'bg-[#8EC5F0]/40 text-[#1D1D1F]',
  },
  {
    id: 'education-highlight',
    title: 'B.E. in Computer Engineering · GTU (2023 – 2027)',
    description:
      'Pursuing Bachelor of Engineering at OM Engineering College, Gujarat Technological University (Junagadh) while shipping production MERN applications and earning AWS Cloud Practitioner certification.',
    colSpan: 'col-span-12',
    iconName: 'work_history',
    iconWrapperClass: 'bg-[#1D1D1F] text-white',
    isWide: true,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'om-engineering-gtu',
    degree: 'Bachelor of Engineering (B.E.) in Computer Engineering',
    institution: 'OM Engineering College',
    university: 'Gujarat Technological University (GTU)',
    location: 'Junagadh',
    period: '2023 – 2027',
    focusAreas: [
      'Data Structures & Algorithms',
      'Database Management Systems (MongoDB / SQL)',
      'Web & Full-Stack Software Engineering',
      'Computer Networks & Security',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'mern-personal-projects',
    role: 'Full Stack Developer (MERN)',
    period: '2024 – Present',
    companyAndLocation: 'Personal Projects',
    description:
      'Developed full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js) with scalable REST APIs, JWT security, and third-party cloud integrations.',
    dotColorClass: 'bg-[#0071E3]',
    deliverables: [
      'Developed full-stack web applications using MERN stack (MongoDB, Express.js, React.js, Node.js) with scalable REST APIs.',
      'Designed REST APIs and implemented backend logic using Node.js and Express.js.',
      'Implemented user authentication, JWT security, and role-based access control.',
      'Managed database operations including CRUD operations, aggregation, and schema design using MongoDB.',
      'Integrated third-party services such as Cloudinary for media storage and Swagger for API documentation.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'summer-of-code',
    title: 'Summer of Code Finalist',
    year: '2022',
    detail: 'Selected as a Finalist for Summer of Code 2022.',
  },
  {
    id: 'hackathon-winner',
    title: '1st Place — Hackathon Winner',
    year: '2021',
    detail: 'Won 1st Place at Hackathon 2021 for a blockchain-based voting system.',
  },
  {
    id: 'aws-certified',
    title: 'AWS Certified Cloud Practitioner',
    year: 'Certified',
    detail: 'Earned AWS Certified Cloud Practitioner certification.',
  },
  {
    id: 'competitive-coding',
    title: 'Top 1% Competitive Programmer',
    year: 'Top 1%',
    detail: 'Ranked in the top 1% on competitive coding platform.',
  },
];
