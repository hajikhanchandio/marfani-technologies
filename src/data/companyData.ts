export interface ProjectItem {
  id: string;
  slug?: string;
  index: string;
  name: string;
  status: 'launched' | 'development';
  url?: string;
  description: string;
  discipline: string;
  monogram: string;
  visualVariant:
    | 'workspace'
    | 'optics'
    | 'exchange'
    | 'intelligence'
    | 'invoice'
    | 'studymate'
    | 'downloader'
    | 'clipgorge'
    | 'tube';
  applicationCategory?: string;
  overviewParagraphs?: readonly string[];
  focusAreas?: readonly string[];
}

export interface ExpertiseItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  capabilities: readonly string[];
  tag: string;
}

export interface VisionPrinciple {
  index: string;
  kicker: string;
  title: string;
  body: string;
}

export const COMPANY_INFO = {
  name: 'Marfani Technologies',
  founder: 'Haji Khan Chandio',
  companyType: 'Independent Technology Company',
  positioningTagline: 'Independent Minds. Extraordinary Technology.',
  heroHeadlineLine1: 'WE BUILD',
  heroHeadlineLine2: "WHAT'S NEXT.",
  heroSupporting:
    'Independent thinking. Bold ideas. Intelligent engineering. Welcome to Marfani Technologies.',
  mainTagline: 'Engineering Ideas Into Reality.',
  secondaryTagline: 'Independent Minds. Extraordinary Technology.',
} as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'marfani-ai-workspace',
    slug: 'marfani-ai-workspace',
    index: '01',
    name: 'Marfani AI Workspace',
    status: 'launched',
    url: 'https://marfani-ai-workspace.vercel.app/',
    description:
      'An intelligent digital workspace uniting focused AI assistance and structured productivity tools inside one cohesive web interface.',
    discipline: 'AI Productivity Environment',
    monogram: 'MW',
    visualVariant: 'workspace',
    applicationCategory: 'ProductivityApplication',
    overviewParagraphs: [
      'Marfani AI Workspace brings intelligent assistance and everyday digital productivity tools together inside a unified browser environment.',
      'Designed around focused workflows rather than scattered tabs, the application explores how structured interfaces make AI-assisted ideation, drafting, and task organization clear and approachable on the web.',
    ],
    focusAreas: [
      'Unified browser-based AI assistance and productivity workspace',
      'Clean interface layout designed for distraction-free drafting and planning',
      'Direct web accessibility without desktop software installation',
    ],
  },
  {
    id: 'marfani-bg-remover',
    slug: 'marfani-bg-remover',
    index: '02',
    name: 'Marfani BG Remover',
    status: 'launched',
    url: 'https://bg-remover-marfani.ai.studio',
    description:
      'An AI-powered visual processing utility designed to isolate subjects cleanly and remove image backgrounds directly on the web.',
    discipline: 'Computer Vision Utility',
    monogram: 'BR',
    visualVariant: 'optics',
    applicationCategory: 'MultimediaApplication',
    overviewParagraphs: [
      'Marfani BG Remover is a focused web utility built to separate foreground subjects from image backgrounds through automated visual processing.',
      'Crafted for creators, builders, and product teams who need transparent subject cutouts quickly in the browser, it prioritizes clarity of controls and straightforward image output.',
    ],
    focusAreas: [
      'Automated foreground subject isolation in the web browser',
      'Streamlined interface built specifically for image background removal',
      'Practical visual utility accessible directly via web link',
    ],
  },
  {
    id: 'marfani-marketplace',
    slug: 'marfani-marketplace',
    index: '03',
    name: 'Marfani Marketplace',
    status: 'launched',
    url: 'https://marfani-marketplace.vercel.app/',
    description:
      'A modern digital marketplace web application crafted for presenting and browsing digital offerings.',
    discipline: 'Digital Commerce Platform',
    monogram: 'MM',
    visualVariant: 'exchange',
    applicationCategory: 'BusinessApplication',
    overviewParagraphs: [
      'Marfani Marketplace is an independent web platform designed for showcasing and browsing digital offerings in a clean storefront layout.',
      'Engineered with modern frontend architecture, the project focuses on legible product discovery, structured categorization, and responsive web presentation across mobile and desktop screens.',
    ],
    focusAreas: [
      'Structured storefront presentation for digital offerings',
      'Responsive browsing layout built with modern web engineering',
      'Clean visual hierarchy prioritizing product clarity',
    ],
  },
  {
    id: 'marfani-ai',
    slug: 'marfani-ai',
    index: '04',
    name: 'Marfani AI',
    status: 'launched',
    url: 'https://marfani.ai.studio/',
    description:
      'An interactive AI assistant project engineered for fast, approachable reasoning and practical everyday problem solving.',
    discipline: 'Applied AI Assistant',
    monogram: 'MA',
    visualVariant: 'intelligence',
    applicationCategory: 'UtilitiesApplication',
    overviewParagraphs: [
      'Marfani AI is an interactive AI assistant web application built to deliver clear, practical answers and reasoning support directly through the browser.',
      'Developed as an independent exploration of approachable AI interfaces, it pairs responsive interaction design with everyday problem-solving assistance.',
    ],
    focusAreas: [
      'Interactive browser-based AI assistant interface',
      'Focused on practical everyday reasoning, writing, and exploration',
      'Lightweight web delivery with straightforward user controls',
    ],
  },
  {
    id: 'marfani-invoice-generator',
    index: '05',
    name: 'Marfani Invoice Generator',
    status: 'development',
    description:
      'A structured billing and document formatting tool currently in development for independent builders and freelancers.',
    discipline: 'Financial Utility',
    monogram: 'IG',
    visualVariant: 'invoice',
  },
  {
    id: 'studymate-ai',
    index: '06',
    name: 'StudyMate AI',
    status: 'development',
    description:
      'An intelligent learning companion initiative exploring guided comprehension and structured study workflows.',
    discipline: 'Learning Technology',
    monogram: 'SM',
    visualVariant: 'studymate',
  },
  {
    id: 'marfani-video-downloader',
    index: '07',
    name: 'Marfani Video Downloader',
    status: 'development',
    description:
      'A streamlined media retrieval utility currently in active engineering and interface design.',
    discipline: 'Media Utility',
    monogram: 'VD',
    visualVariant: 'downloader',
  },
  {
    id: 'marfani-clipgorge',
    index: '08',
    name: 'Marfani Clipgorge',
    status: 'development',
    description:
      'A short-form video clipping and visual workflow concept under early prototyping.',
    discipline: 'Video Tooling',
    monogram: 'CG',
    visualVariant: 'clipgorge',
  },
  {
    id: 'marfanitube',
    index: '09',
    name: 'MarfaniTube',
    status: 'development',
    description:
      'A digital video streaming and publishing interface concept in early architectural exploration.',
    discipline: 'Media Platform Concept',
    monogram: 'MT',
    visualVariant: 'tube',
  },
] as const;

export const EXPERTISE_ITEMS: readonly ExpertiseItem[] = [
  {
    id: 'ai-development',
    index: '01',
    title: 'Artificial Intelligence Development',
    summary:
      'Building applied AI software systems that bridge reasoning models with purposeful, human-centered interfaces.',
    capabilities: [
      'Applied model orchestration & prompt architecture',
      'Task-specific AI workflows and intelligent utilities',
      'Clean server-side API boundaries and reliability',
    ],
    tag: 'Applied Intelligence',
  },
  {
    id: 'full-stack-web',
    index: '02',
    title: 'Full-Stack Web Development',
    summary:
      'Architecting modern TypeScript web applications from expressive frontend motion to resilient Node.js backends.',
    capabilities: [
      'React, TypeScript & responsive layout systems',
      'REST API design, input validation & data persistence',
      'Performance-tuned WebGL and CSS animations',
    ],
    tag: 'Web Engineering',
  },
  {
    id: 'ai-integration',
    index: '03',
    title: 'AI Integration',
    summary:
      'Connecting modern intelligence capabilities into web products cleanly without sacrificing speed or security.',
    capabilities: [
      'Server-side secret isolation and proxy routing',
      'Multimodal vision, text & structured output pipelines',
      'Graceful fallbacks and responsive loading states',
    ],
    tag: 'System Connectivity',
  },
  {
    id: 'custom-software',
    index: '04',
    title: 'Custom Software Development',
    summary:
      'Crafting focused software tools built around real operational workflows rather than bloated generic templates.',
    capabilities: [
      'Modular TypeScript architecture & maintainability',
      'Utility-first digital tools and specialized web apps',
      'Accessible keyboard and screen-reader foundations',
    ],
    tag: 'Bespoke Systems',
  },
  {
    id: 'digital-product-engineering',
    index: '05',
    title: 'Digital Product Engineering',
    summary:
      'Guiding independent digital products from initial visual identity and interactive prototype to public web release.',
    capabilities: [
      'Art-directed brand identity & design systems',
      'Interactive prototyping & usability refinement',
      'SEO metadata, Open Graph & production readiness',
    ],
    tag: 'Product Craft',
  },
  {
    id: 'intelligent-automation',
    index: '06',
    title: 'Intelligent Automation',
    summary:
      'Streamlining repetitive digital tasks into clear, dependable software pipelines that save time and effort.',
    capabilities: [
      'Automated visual and document processing flows',
      'Validation-driven backend webhooks and routing',
      'Low-friction user experiences for complex tasks',
    ],
    tag: 'Workflow Precision',
  },
] as const;

export const FOUNDER_INFO = {
  name: 'Haji Khan Chandio',
  title: 'Founder & CEO, Marfani Technologies',
  positioning:
    'Independent Technology Founder | AI Enthusiast | Aspiring Full-Stack AI Developer.',
  portraitPath: '/assets/aistudio/main_1997739a.jpg',
  seoSummary:
    'Haji Khan Chandio is an independent technology founder focused on building digital products, exploring artificial intelligence, and developing modern software solutions.',
  quote:
    'Building an independent technology company means treating every line of code and every visual detail as a direct expression of curiosity.',
  bioParagraphs: [
    'Haji Khan Chandio is an independent technology founder focused on building digital products, exploring artificial intelligence, and developing modern software solutions.',
    'Driven by curiosity, creativity, and continuous learning, he leads Marfani Technologies as an independent brand committed to turning original ideas into practical web software and applied AI applications.',
  ],
  profiles: [
    {
      label: 'Portfolio',
      url: 'https://haji-khan-chandio.vercel.app/',
      displayUrl: 'haji-khan-chandio.vercel.app',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/hajikhanchandio',
      displayUrl: 'github.com/hajikhanchandio',
    },
    {
      label: 'Fiverr',
      url: 'https://www.fiverr.com/hajikhanchandio',
      displayUrl: 'fiverr.com/hajikhanchandio',
    },
    {
      label: 'YouTube · Haji Next',
      url: 'https://www.youtube.com/@hajinext',
      displayUrl: 'youtube.com/@hajinext',
    },
  ],
} as const;

export const VISION_PRINCIPLES: readonly VisionPrinciple[] = [
  {
    index: '01',
    kicker: 'Independent Thinking',
    title: 'Originality Over Templates',
    body: 'We build from first principles—rejecting generic software molds in favor of thoughtful architecture, expressive interfaces, and clear utility.',
  },
  {
    index: '02',
    kicker: 'Bold Ideas',
    title: 'Experiments That Ship',
    body: 'From live public releases to active prototypes in development, Marfani Technologies turns focused technical curiosity into tangible web tools.',
  },
  {
    index: '03',
    kicker: 'Intelligent Engineering',
    title: 'Human-Centered AI Craft',
    body: 'Artificial intelligence is most powerful when paired with restraint, clarity, and dependable engineering that respects the people using it.',
  },
] as const;
