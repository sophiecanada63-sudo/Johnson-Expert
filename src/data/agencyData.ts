export type ServiceCategory =
  | 'Shopify Websites'
  | 'YouTube Automation'
  | 'AI Video Production'
  | 'Product Advertisements';

export interface AgencyService {
  id: string;
  number: string;
  tag: string;
  headline: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
  targetFilter: ServiceCategory;
  imageUrl: string;
  imageAlt: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullBrief: string;
  deliverables: string[];
  clientType: string;
  timeline: string;
  imageUrl?: string;
  imageAlt?: string;
  visualVariant?:
    | 'youtube-storyboard'
    | 'ugc-reel'
    | 'shopify-homeware'
    | 'shopify-coffee'
    | 'shopify-watches';
  isSamplePlaceholder: boolean;
  liveUrl?: string;
}

export interface ClientTestimonial {
  id: string;
  clientName: string;
  clientRole: string;
  serviceCategory: string;
  rating: number;
  reviewText: string;
  initials: string;
  isSamplePlaceholder: boolean;
}

export interface WhyWorkItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'compass' | 'award' | 'cpu' | 'message' | 'layers' | 'target';
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const AGENCY_BRAND = {
  founder: 'Johnson Rotimi',
  agencyName: 'Johnson Rotimi Digital Agency',
  positioning: 'Shopify Solutions | YouTube Automation | AI Video Production',
  tagline: 'Building Digital Experiences. Creating Content. Growing Brands.',
  founderPortrait: '/src/assets/images/founder_johnson_portrait_1796223778375.jpg',
  contactEmail: 'info.johnson.expert@gmail.com',
  // Update this WhatsApp number (international format without + or spaces) when ready
  whatsappNumber: '2348000000000',
  whatsappPrefill:
    'Hello Johnson, I visited your portfolio and would like to discuss a project.',
  socialLinks: [
    { label: 'YouTube', href: 'https://youtube.com', handle: 'YouTube' },
    { label: 'Instagram', href: 'https://instagram.com', handle: 'Instagram' },
    { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'LinkedIn' },
    { label: 'X', href: 'https://x.com', handle: 'X (Twitter)' },
  ],
};

export const CORE_SERVICES: AgencyService[] = [
  {
    id: 'shopify-expert',
    number: '01',
    tag: 'Shopify Expert',
    headline: 'Shopify Store Design & Development.',
    description:
      'I design, redesign, and optimize professional Shopify stores that deliver exceptional shopping experiences and help businesses turn visitors into customers.',
    deliverables: [
      'Shopify store setup',
      'Custom Shopify website design',
      'Shopify theme customization',
      'Store redesign and migration',
      'Mobile responsiveness',
      'Conversion optimization',
      'Bug fixes and troubleshooting',
    ],
    ctaLabel: 'Explore Shopify Projects',
    targetFilter: 'Shopify Websites',
    imageUrl: '/src/assets/images/service_shopify_store_1796223780191.jpg',
    imageAlt: 'Minimalist luxury Shopify storefront displayed on desktop monitor and mobile device',
  },
  {
    id: 'youtube-automation',
    number: '02',
    tag: 'Faceless YouTube Automation',
    headline: 'Faceless YouTube Content Creation.',
    description:
      'I help creators and businesses build engaging faceless YouTube channels through strategic content production, storytelling, AI visuals, voiceovers, and professional editing.',
    deliverables: [
      'Faceless YouTube video creation',
      'YouTube automation workflows',
      'AI-powered video production',
      'Scriptwriting and storytelling',
      'Professional AI voiceovers',
      'Video editing and optimization',
      'Documentary and educational content',
    ],
    ctaLabel: 'Explore YouTube Projects',
    targetFilter: 'YouTube Automation',
    imageUrl: '/src/assets/images/service_youtube_studio_1796223779928.jpg',
    imageAlt: 'YouTube automation editing suite with documentary timeline and calibrated studio monitors',
  },
  {
    id: 'ai-video-agency',
    number: '03',
    tag: 'AI Video Agency',
    headline: 'AI Video Production & Creative Advertising.',
    description:
      'Transform your ideas and products into captivating video experiences using advanced AI video production techniques.',
    deliverables: [
      'AI UGC video advertisements',
      'Cinematic AI video production',
      'AI product commercials',
      'Social media video advertisements',
      'Realistic AI spokesperson videos',
      'Promotional videos for brands',
      'Short-form video content',
    ],
    ctaLabel: 'Explore AI Video Projects',
    targetFilter: 'AI Video Production',
    imageUrl: '/src/assets/images/service_ai_video_1796223780889.jpg',
    imageAlt: 'Cinematic AI product commercial still featuring luxury matte-black fragrance bottle on wet basalt stone',
  },
];

/**
 * Editable Portfolio Projects.
 * Replace any sample concept entries below with your live client work,
 * or edit them directly in the browser via the "Customize Showcase" panel.
 */
export const DEFAULT_PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-aether-botanicals',
    title: 'Aether Botanicals — Skincare Flagship Store',
    category: 'Shopify Websites',
    shortDescription:
      'Editorial Shopify storefront engineered for luxury botanical skincare with fast mobile checkout and guided serum discovery.',
    fullBrief:
      'Designed a calm, editorial Shopify Online Store 2.0 storefront focused on high-intent product storytelling, ingredient transparency, and frictionless mobile cart drawers.',
    deliverables: [
      'Custom Liquid theme sections',
      'Mobile-first product & bundle pages',
      'Slide-out upsell cart drawer',
      'Speed & Core Web Vitals optimization',
    ],
    clientType: 'Direct-to-Consumer Beauty Brand (Sample Concept)',
    timeline: '3 Weeks',
    imageUrl: '/src/assets/images/portfolio_shopify_skincare_1796223781673.jpg',
    imageAlt: 'Aether Botanicals minimalist skincare Shopify storefront mockup',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-atelier-luna',
    title: 'Atelier Luna — Contemporary Fashion Storefront',
    category: 'Shopify Websites',
    shortDescription:
      'Minimalist apparel storefront redesign featuring lookbook merchandising, clean size selection, and international currency support.',
    fullBrief:
      'Full visual architecture and Shopify theme customization crafted to elevate a modern fashion label with high-contrast imagery, clean typography, and streamlined collection filtering.',
    deliverables: [
      'Store redesign & layout architecture',
      'Custom collection filters & mega-menu',
      'Responsive desktop & mobile templates',
      'Checkout & conversion flow refinement',
    ],
    clientType: 'Contemporary Fashion Label (Sample Concept)',
    timeline: '4 Weeks',
    imageUrl: '/src/assets/images/service_shopify_store_1796223780191.jpg',
    imageAlt: 'Atelier Luna fashion Shopify website on desktop and smartphone',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-kanso-living',
    title: 'Kanso Living — Architectural Homeware Store',
    category: 'Shopify Websites',
    shortDescription:
      'High-AOV Shopify storefront for sculptural lighting and ceramic objects featuring room-by-room lookbooks and variant swatches.',
    fullBrief:
      'Crafted a serene, architectural Shopify Online Store 2.0 experience designed for interior buyers, pairing editorial room photography with instant finish swatches and trade-ready cart notes.',
    deliverables: [
      'Custom product page with finish swatches',
      'Shoppable lookbook collection templates',
      'Predictive search & room filtering',
      'Mobile-first checkout optimization',
    ],
    clientType: 'Home & Lighting Studio (Sample Concept)',
    timeline: '4 Weeks',
    visualVariant: 'shopify-homeware',
    imageAlt: 'Kanso Living Shopify homeware storefront UI preview',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-roast-ritual',
    title: 'Roast & Ritual — Coffee Subscription Storefront',
    category: 'Shopify Websites',
    shortDescription:
      'Recurring-revenue Shopify coffee store built with grind-size selectors, roast level guides, and one-click subscription toggles.',
    fullBrief:
      'Engineered a conversion-focused specialty coffee storefront designed to maximize recurring subscriptions through an intuitive two-step frequency selector and transparent roast freshness indicators.',
    deliverables: [
      'Subscription & one-time purchase toggle UI',
      'Custom grind & bag-size variant selectors',
      'Slide-out cart with free-shipping meter',
      'Lightweight Liquid sections for fast mobile load',
    ],
    clientType: 'Specialty Coffee Roaster (Sample Concept)',
    timeline: '3 Weeks',
    visualVariant: 'shopify-coffee',
    imageAlt: 'Roast & Ritual specialty coffee Shopify storefront UI preview',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-vespera-horology',
    title: 'Vespera Horology — Luxury Timepiece Boutique',
    category: 'Shopify Websites',
    shortDescription:
      'Dark-mode Shopify flagship boutique for mechanical watches featuring high-contrast spec tables and collector edition pre-orders.',
    fullBrief:
      'Designed an atmospheric dark-canvas Shopify storefront for boutique mechanical watches, highlighting movement specifications, wrist-fit dimensions, and seamless international currency switching.',
    deliverables: [
      'Bespoke dark luxury Shopify theme styling',
      'Interactive dial finish & strap switcher',
      'Structured technical specification grid',
      'Global multi-currency header & checkout setup',
    ],
    clientType: 'Independent Watch Brand (Sample Concept)',
    timeline: '5 Weeks',
    visualVariant: 'shopify-watches',
    imageAlt: 'Vespera Horology luxury watch Shopify storefront UI preview',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-echoes-wild',
    title: 'Echoes of the Wild — Faceless Documentary Channel',
    category: 'YouTube Automation',
    shortDescription:
      'End-to-end faceless YouTube production pipeline combining narrative scripting, bespoke AI scenes, voice synthesis, and pacing.',
    fullBrief:
      'Built a repeatable weekly documentary production workflow covering topic research, retention-structured scripts, atmospheric sound design, custom thumbnails, and AI-assisted B-roll.',
    deliverables: [
      'Long-form documentary scripting',
      'AI scene generation & visual direction',
      'Studio-grade voiceover & sound mix',
      'High-CTR thumbnail system',
    ],
    clientType: 'Educational Media Channel (Sample Concept)',
    timeline: 'Ongoing Weekly Retainer',
    imageUrl: '/src/assets/images/service_youtube_studio_1796223779928.jpg',
    imageAlt: 'Documentary video editing workstation and YouTube production layout',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-nero-aqua',
    title: 'Nero Aqua — Cinematic Fragrance AI Film',
    category: 'AI Video Production',
    shortDescription:
      'Atmospheric 30-second AI commercial blending photorealistic product lighting, liquid motion, and luxury sound design.',
    fullBrief:
      'Produced a commercial-grade brand film without physical studio overhead, using AI visual generation, consistent bottle framing, dynamic camera movement, and editorial color grading.',
    deliverables: [
      'Creative storyboard & shot list',
      'Photorealistic AI product sequences',
      'Cinematic color grade & pacing',
      '16:9 hero & 9:16 social cutdowns',
    ],
    clientType: 'Luxury Fragrance Launch (Sample Concept)',
    timeline: '10 Days',
    imageUrl: '/src/assets/images/service_ai_video_1796223780889.jpg',
    imageAlt: 'Nero Aqua luxury matte-black fragrance bottle in dramatic studio lighting',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-kinetix-audio',
    title: 'Kinetix Studio — Wireless Headphone Ad Suite',
    category: 'Product Advertisements',
    shortDescription:
      'High-contrast product launch commercials engineered for Meta, TikTok, and YouTube Shorts paid acquisition campaigns.',
    fullBrief:
      'Created a multi-variant video ad creative pack featuring dramatic hardware renders, hook variations for the first 3 seconds, and crisp benefit callouts designed for paid social.',
    deliverables: [
      '3 scroll-stopping hook variations',
      'AI-powered studio lighting commercials',
      '9:16 Reels/TikTok & 1:1 feed formats',
      'Motion graphics & caption pacing',
    ],
    clientType: 'Consumer Tech Brand (Sample Concept)',
    timeline: '2 Weeks',
    imageUrl: '/src/assets/images/portfolio_ai_headphones_1796223781661.jpg',
    imageAlt: 'Kinetix Studio wireless headphones suspended in cobalt studio lighting',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-chronicle-wealth',
    title: 'Chronicle Brief — Automated Finance Storytelling',
    category: 'YouTube Automation',
    shortDescription:
      'Structured faceless video system turning complex business case studies into crisp, high-retention visual essays.',
    fullBrief:
      'Established a complete channel production architecture from script templates and custom motion graphics overlays to narration pacing and metadata optimization.',
    deliverables: [
      'Channel positioning & visual identity',
      'Narrative essay scriptwriting',
      'Motion infographic editing system',
      'Title & thumbnail A/B concepts',
    ],
    clientType: 'Business & Finance Channel (Sample Concept)',
    timeline: '3 Weeks Setup',
    visualVariant: 'youtube-storyboard',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-veloce-ugc',
    title: 'Veloce Labs — AI UGC & Spokesperson Ad Pack',
    category: 'Product Advertisements',
    shortDescription:
      'Conversion-focused AI spokesperson and UGC-style product ads built to test creative angles quickly at scale.',
    fullBrief:
      'Engineered realistic AI spokesperson hooks paired with tight product demonstrations and clean subtitles to accelerate creative testing for e-commerce brands.',
    deliverables: [
      'Direct-response ad scriptwriting',
      'Realistic AI spokesperson delivery',
      'Product demonstration overlays',
      'Multi-hook paid social deliverables',
    ],
    clientType: 'E-Commerce Growth Brand (Sample Concept)',
    timeline: '1 Week',
    visualVariant: 'ugc-reel',
    isSamplePlaceholder: true,
  },
];

/**
 * Editable Client Testimonials (Sample Placeholders).
 * Replace these sample placeholders with verified client reviews as projects complete.
 */
export const DEFAULT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'test-shopify',
    clientName: 'Client Name (Sample Placeholder)',
    clientRole: 'E-Commerce Brand Founder · Editable Review Slot',
    serviceCategory: 'Shopify Store Design',
    rating: 5,
    reviewText:
      'Sample placeholder for Shopify Store Design feedback: "Johnson redesigned our storefront from the ground up with clean navigation, faster mobile product pages, and a noticeably smoother checkout experience."',
    initials: 'SP',
    isSamplePlaceholder: true,
  },
  {
    id: 'test-youtube',
    clientName: 'Creator Name (Sample Placeholder)',
    clientRole: 'Faceless Channel Owner · Editable Review Slot',
    serviceCategory: 'Faceless YouTube Video Production',
    rating: 5,
    reviewText:
      'Sample placeholder for Faceless YouTube Production feedback: "From cohesive storytelling scripts to crisp voiceovers and dynamic editing, our weekly faceless videos now look and sound like a dedicated studio production."',
    initials: 'YT',
    isSamplePlaceholder: true,
  },
  {
    id: 'test-ai-video',
    clientName: 'Brand Lead (Sample Placeholder)',
    clientRole: 'Marketing Director · Editable Review Slot',
    serviceCategory: 'AI Video Advertisements',
    rating: 5,
    reviewText:
      'Sample placeholder for AI Video Advertisements feedback: "The AI product commercials and UGC hooks gave our campaign studio-level visuals in a fraction of traditional production timelines."',
    initials: 'AI',
    isSamplePlaceholder: true,
  },
];

export const WHY_WORK_ITEMS: WhyWorkItem[] = [
  {
    id: 'strategic',
    title: 'Creative and strategic approach',
    description:
      'Every storefront, script, and commercial frame is built around audience psychology and clear brand positioning rather than templates.',
    iconKey: 'compass',
  },
  {
    id: 'quality',
    title: 'Professional-quality delivery',
    description:
      'Clean code, refined visual polish, and broadcast-grade audio and color standards across every deliverable.',
    iconKey: 'award',
  },
  {
    id: 'ai-production',
    title: 'Modern AI-powered production',
    description:
      'Leveraging leading generative video, voice, and automation pipelines to produce high-impact assets quickly and cost-effectively.',
    iconKey: 'cpu',
  },
  {
    id: 'communication',
    title: 'Clear communication',
    description:
      'Structured milestones, proactive updates, and transparent collaboration from initial discovery through final launch.',
    iconKey: 'message',
  },
  {
    id: 'detail',
    title: 'Attention to detail',
    description:
      'Disciplined spacing, responsive mobile breakpoints, pacing, sound design, and conversion friction checks on every pixel and frame.',
    iconKey: 'layers',
  },
  {
    id: 'tailored',
    title: 'Solutions tailored to business goals',
    description:
      'Whether launching a flagship Shopify store, scaling YouTube watch time, or testing paid video ads, execution aligns with measurable outcomes.',
    iconKey: 'target',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discovery',
    description: 'Understanding your business, vision, and goals.',
  },
  {
    stepNumber: '02',
    title: 'Strategy',
    description: 'Developing the right creative and technical approach.',
  },
  {
    stepNumber: '03',
    title: 'Production',
    description: 'Designing, building, and creating your project.',
  },
  {
    stepNumber: '04',
    title: 'Delivery',
    description: 'Delivering polished work and supporting your next steps.',
  },
];
