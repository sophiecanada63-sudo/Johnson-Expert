export type ServiceCategory =
  | 'Shopify & Dropshipping'
  | 'YouTube Automation'
  | 'AI Video & Ads'
  | 'Graphics Design'
  | 'Email & Funnels';

export interface AgencyService {
  id: string;
  number: string;
  tag: string;
  headline: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
  targetFilter: ServiceCategory;
  imageUrl?: string;
  imageAlt: string;
  visualVariant?: 'service-graphics' | 'service-funnels';
}

export type ProjectVisualVariant =
  | 'youtube-storyboard'
  | 'youtube-proof'
  | 'ugc-reel'
  | 'shopify-homeware'
  | 'shopify-coffee'
  | 'shopify-watches'
  | 'shopify-seo-proof'
  | 'graphics-brand'
  | 'graphics-thumbnails'
  | 'funnel-email'
  | 'funnel-landing';

export interface PortfolioProject {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullBrief: string;
  deliverables: string[];
  proofSummary: string;
  clientType: string;
  timeline: string;
  imageUrl?: string;
  imageAlt?: string;
  videoUrl?: string;
  visualVariant?: ProjectVisualVariant;
  isSamplePlaceholder: boolean;
  liveUrl?: string;
}

export interface ClientTestimonial {
  id: string;
  clientName: string;
  reviewerMeta: string;
  timeAgo: string;
  serviceCategory: string;
  rating: number;
  reviewText: string;
  initials: string;
  avatarColor: string;
  helpfulCount: number;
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
  positioning:
    'Shopify & Dropshipping | YouTube Automation | AI Video | Graphics Design | Email & Funnels',
  tagline: 'Building Digital Experiences. Creating Content. Growing Brands.',
  founderPortrait: '/src/assets/images/johnson_rotimi_portrait_1796337915718.jpg',
  heroShowcaseImage: '/src/assets/images/hero_agency_showcase_1796337179367.jpg',
  contactEmail: 'info.johnson.expert@gmail.com',
  altEmails: ['sophiecanada63@gmail.com', 'jrotimi887@gmail.com'],
  allEmails: [
    'info.johnson.expert@gmail.com',
    'sophiecanada63@gmail.com',
    'jrotimi887@gmail.com',
  ],
  whatsappNumber: '2348124850843',
  whatsappDisplay: '08124850843',
  whatsappPrefill:
    'Hello Johnson, I visited your portfolio and would like to discuss a project.',
  socialLinks: [
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/channel/UCB5avU49K1Op9zRf2O8LESw',
      handle: 'YouTube Channel',
    },
    {
      label: 'Fiverr',
      href: 'https://www.fiverr.com/s/xrEwbll',
      handle: 'Fiverr',
    },
    {
      label: 'Upwork',
      href: 'https://www.upwork.com/freelancers/~01a991236549733b07?mp_source=share',
      handle: 'Upwork',
    },
  ],
  verifiedProfiles: {
    youtubeUrl: 'https://www.youtube.com/channel/UCB5avU49K1Op9zRf2O8LESw',
    fiverrUrl: 'https://www.fiverr.com/s/xrEwbll',
    upworkUrl: 'https://www.upwork.com/freelancers/~01a991236549733b07?mp_source=share',
  },
};

export const CORE_SERVICES: AgencyService[] = [
  {
    id: 'shopify-expert',
    number: '01',
    tag: 'Shopify, SEO & Dropshipping',
    headline: 'Shopify Store Design, SEO, Product Optimizing & Dropshipping.',
    description:
      'I build and optimize high-converting Shopify stores—covering custom theme design, technical and on-page SEO, persuasive product page optimization, and turnkey product dropshipping workflows.',
    deliverables: [
      'Custom Shopify store design & redesign',
      'Shopify technical & on-page SEO setup',
      'Product page & listing optimization',
      'Winning product dropshipping setup',
      'Theme customization & mobile speed tuning',
      'Supplier sync, shipping & tax configuration',
      'Conversion optimization & bug troubleshooting',
    ],
    ctaLabel: 'Explore Shopify & Dropshipping Proof',
    targetFilter: 'Shopify & Dropshipping',
    imageUrl: '/src/assets/images/service_shopify_store_1796223780191.jpg',
    imageAlt: 'Minimalist luxury Shopify storefront displayed on desktop monitor and mobile device',
  },
  {
    id: 'youtube-automation',
    number: '02',
    tag: 'Faceless YouTube Automation',
    headline: 'Faceless YouTube Content Creation.',
    description:
      'I help creators and businesses build engaging faceless YouTube channels through strategic content production, storytelling, AI visuals, voiceovers, and retention-focused editing.',
    deliverables: [
      'Faceless YouTube video creation',
      'YouTube automation workflows',
      'AI-powered video production',
      'Scriptwriting and storytelling',
      'Professional AI voiceovers',
      'Video editing and retention pacing',
      'Documentary and educational content',
    ],
    ctaLabel: 'Explore YouTube Proof Samples',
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
      'Transform your ideas and products into captivating video experiences using advanced AI video production techniques built for paid social and brand storytelling.',
    deliverables: [
      'AI UGC video advertisements',
      'Cinematic AI video production',
      'AI product commercials',
      'Social media video advertisements',
      'Realistic AI spokesperson videos',
      'Promotional videos for brands',
      'Short-form video content',
    ],
    ctaLabel: 'Explore AI Video Proof',
    targetFilter: 'AI Video & Ads',
    imageUrl: '/src/assets/images/service_ai_video_1796223780889.jpg',
    imageAlt: 'Cinematic AI product commercial still featuring luxury matte-black fragrance bottle on wet basalt stone',
  },
  {
    id: 'graphics-design',
    number: '04',
    tag: 'Graphics Design',
    headline: 'Brand Identity, Packaging & Conversion Graphics Design.',
    description:
      'Cohesive visual systems that make your brand look established across every touchpoint—from custom logos and product packaging to scroll-stopping ad creatives and high-CTR thumbnails.',
    deliverables: [
      'Brand identity, logos & typography systems',
      'High-CTR YouTube thumbnail design',
      'Social media ad banners & carousel graphics',
      'Product packaging, labels & mockups',
      'E-commerce hero banners & store graphics',
      'Brand style guides & print-ready assets',
    ],
    ctaLabel: 'Explore Graphics Design Proof',
    targetFilter: 'Graphics Design',
    visualVariant: 'service-graphics',
    imageAlt: 'Graphics design studio board showcasing brand identity, packaging, and thumbnail deliverables',
  },
  {
    id: 'email-funnels',
    number: '05',
    tag: 'Email Marketing & Sales Funnels',
    headline: 'Email Marketing Automation & High-Converting Sales Funnels.',
    description:
      'Turn traffic into repeat revenue with automated email lifecycle flows, persuasive copywriting, lead-capture landing pages, and full-funnel conversion systems tailored to your store or offer.',
    deliverables: [
      'Klaviyo & Mailchimp automation setup',
      'Welcome, abandoned cart & post-purchase flows',
      'High-converting sales & landing page funnels',
      'Lead magnet & opt-in capture architecture',
      'Campaign calendar, copywriting & design',
      'Order bump, upsell & retention optimization',
    ],
    ctaLabel: 'Explore Email & Funnel Proof',
    targetFilter: 'Email & Funnels',
    visualVariant: 'service-funnels',
    imageAlt: 'Email marketing lifecycle automation and sales funnel architecture preview',
  },
];

export const DEFAULT_PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-aether-botanicals',
    title: 'Aether Botanicals — Skincare Flagship Store',
    category: 'Shopify & Dropshipping',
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
    proofSummary: 'Sample Proof: Mobile-first PDP + Slide-out bundle cart + Schema SEO',
    clientType: 'Direct-to-Consumer Beauty Brand (Sample Concept)',
    timeline: '3 Weeks',
    imageUrl: '/src/assets/images/portfolio_shopify_skincare_1796223781673.jpg',
    imageAlt: 'Aether Botanicals minimalist skincare Shopify storefront mockup',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-nordic-seo-dropship',
    title: 'Nordic Gear Co. — Shopify SEO, Product Optimization & Dropshipping',
    category: 'Shopify & Dropshipping',
    shortDescription:
      'End-to-end dropshipping store setup with keyword-optimized product titles, structured JSON-LD SEO, and automated supplier fulfillment.',
    fullBrief:
      'Built a clean single-niche dropshipping store paired with technical SEO foundations, rewritten benefit-driven product copy, compressed WebP imagery, and automated order routing.',
    deliverables: [
      'Supplier integration & automated order sync',
      'Product title, meta & alt-text SEO rewrite',
      'Benefit-focused PDP layout & trust blocks',
      'Shipping tiers & checkout upsell configuration',
    ],
    proofSummary: 'Sample Proof: 96 Mobile Speed · Structured Product Schema · Auto-Fulfill',
    clientType: 'Outdoor & Everyday Carry Store (Sample Concept)',
    timeline: '2 Weeks',
    visualVariant: 'shopify-seo-proof',
    imageAlt: 'Shopify SEO audit, product page optimization, and dropshipping fulfillment proof dashboard',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-kanso-living',
    title: 'Kanso Living — Architectural Homeware Store',
    category: 'Shopify & Dropshipping',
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
    proofSummary: 'Sample Proof: Variant finish swatches + Shoppable room lookbook',
    clientType: 'Home & Lighting Studio (Sample Concept)',
    timeline: '4 Weeks',
    visualVariant: 'shopify-homeware',
    imageAlt: 'Kanso Living Shopify homeware storefront UI preview',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-roast-ritual',
    title: 'Roast & Ritual — Coffee Subscription Storefront',
    category: 'Shopify & Dropshipping',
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
    proofSummary: 'Sample Proof: Subscribe & Save UI + Custom grind selector + Shipping bar',
    clientType: 'Specialty Coffee Roaster (Sample Concept)',
    timeline: '3 Weeks',
    visualVariant: 'shopify-coffee',
    imageAlt: 'Roast & Ritual specialty coffee Shopify storefront UI preview',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-vespera-horology',
    title: 'Vespera Horology — Luxury Timepiece Boutique',
    category: 'Shopify & Dropshipping',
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
    proofSummary: 'Sample Proof: Multi-currency boutique + Spec comparison grid',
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
    proofSummary: 'Sample Proof: Weekly 4K documentary workflow + Voice + Thumbnail CTR kit',
    clientType: 'Educational Media Channel (Sample Concept)',
    timeline: 'Ongoing Weekly Retainer',
    imageUrl: '/src/assets/images/service_youtube_studio_1796223779928.jpg',
    imageAlt: 'Documentary video editing workstation and YouTube production layout',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-history-unfolded-proof',
    title: 'History Unfolded — Retention & CTR Production Proof',
    category: 'YouTube Automation',
    shortDescription:
      'YouTube automation case sample demonstrating 30-second intro hook restructuring, visual pacing, and split-tested thumbnail concepts.',
    fullBrief:
      'Rebuilt the opening 45 seconds with visual pattern interrupts and tighter voiceover pacing, paired with high-contrast thumbnail A/B variants designed to lift browse-feature click-through rates.',
    deliverables: [
      'Retention curve audit & hook rewrite',
      'Dynamic motion B-roll & SFX timeline',
      '2-variant thumbnail A/B test pack',
      'Title & keyword metadata optimization',
    ],
    proofSummary: 'Sample Proof: Retention curve structure + Thumbnail A/B split system',
    clientType: 'Faceless Documentary Channel (Sample Concept)',
    timeline: '2 Weeks',
    visualVariant: 'youtube-proof',
    imageAlt: 'YouTube audience retention curve and thumbnail A/B proof preview',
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
    proofSummary: 'Sample Proof: Multi-track timeline + Motion graphic essay system',
    clientType: 'Business & Finance Channel (Sample Concept)',
    timeline: '3 Weeks Setup',
    visualVariant: 'youtube-storyboard',
    imageAlt: 'Chronicle Brief YouTube storyboard and timeline proof',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-ethra-helios-ai-video',
    title: 'Ethra Helios — AI UGC Fragrance Commercial',
    category: 'AI Video & Ads',
    shortDescription:
      'Conversational 9:16 AI UGC fragrance ad filmed in-car with synchronized voice, dynamic captions, product close-ups, and brand end-card.',
    fullBrief:
      'Produced a high-retention vertical AI UGC commercial for Ethra Helios Eau de Parfum—combining natural creator delivery, realistic wrist-spray and bottle close-up sequences, timed word-by-word captions, and a clean brand outro.',
    deliverables: [
      'AI creator script & conversational pacing',
      'Consistent product bottle integration',
      'Timed social captions & sound mix',
      '9:16 Reels, TikTok & Shorts master',
    ],
    proofSummary: 'Real AI Video Sample · 9:16 UGC Fragrance Ad + Brand Outro',
    clientType: 'Ethra Fragrance (AI Video Agency Sample)',
    timeline: '00:26 Reel',
    videoUrl: '/assets/aistudio/iidy5lh2eiu60rsnccqu_26d696cf.mp4',
    imageAlt: 'Ethra Helios AI UGC perfume commercial video sample',
    isSamplePlaceholder: false,
  },
  {
    id: 'proj-garnier-vitc-ai-video',
    title: 'Garnier Vitamin C — AI UGC & Product Visualization Ad',
    category: 'AI Video & Ads',
    shortDescription:
      'Direct-response skincare video ad blending AI spokesperson hooks, 3D serum studio visuals, skin-layer CGI animation, and animated callouts.',
    fullBrief:
      'Engineered a conversion-focused skincare ad pairing a scroll-stopping opening hook with photorealistic studio serum renders, animated ingredient demonstrations, and clean mobile captions.',
    deliverables: [
      'Direct-response hook & CTA scripting',
      'AI spokesperson + 3D serum product scenes',
      'Animated skincare mechanism sequence',
      'Dynamic highlight captions for paid social',
    ],
    proofSummary: 'Real AI Video Sample · 9:16 Direct-Response Skincare Ad',
    clientType: 'Skincare Commercial (AI Video Agency Sample)',
    timeline: '00:32 Reel',
    videoUrl: '/assets/aistudio/d6yr0jdwi4pwgfzovwwb_37665505.mp4',
    imageAlt: 'Garnier Vitamin C AI UGC and product visualization video sample',
    isSamplePlaceholder: false,
  },
  {
    id: 'proj-azure-lanesborough-ai-video',
    title: 'Azure Outdoor Living — Architectural Hospitality Brand Reel',
    category: 'AI Video & Ads',
    shortDescription:
      'Editorial hospitality showcase reel highlighting The Lanesborough London retractable terrace, smooth architectural transitions, and brand lockup.',
    fullBrief:
      'Crafted a refined vertical showcase reel for Azure Outdoor Living featuring architectural exterior-to-interior pacing, sunlit garden room sequences, music synchronization, and an animated logo outro.',
    deliverables: [
      'Architectural storyboard & beat-synced cut',
      'Color-graded hospitality visual sequence',
      'Music pacing & smooth transition flow',
      'Animated Azure Outdoor Living end-card',
    ],
    proofSummary: 'Real AI Video Sample · 9:16 Architectural Brand Showcase',
    clientType: 'Azure Outdoor Living (AI Video Agency Sample)',
    timeline: '00:30 Reel',
    videoUrl: '/assets/aistudio/lisxahr6q0vsutsu6lc9_0109c5ea.mp4',
    imageAlt: 'Azure Outdoor Living architectural hospitality video reel sample',
    isSamplePlaceholder: false,
  },
  {
    id: 'proj-nero-aqua',
    title: 'Nero Aqua — Cinematic Fragrance AI Film',
    category: 'AI Video & Ads',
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
    proofSummary: 'Sample Proof: 30s Cinema Brand Film + 9:16 Social Cutdowns',
    clientType: 'Luxury Fragrance Launch (Sample Concept)',
    timeline: '10 Days',
    imageUrl: '/src/assets/images/service_ai_video_1796223780889.jpg',
    imageAlt: 'Nero Aqua luxury matte-black fragrance bottle in dramatic studio lighting',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-kinetix-audio',
    title: 'Kinetix Studio — Wireless Headphone Ad Suite',
    category: 'AI Video & Ads',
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
    proofSummary: 'Sample Proof: 3 Paid Social Hooks + Studio AI Product Renders',
    clientType: 'Consumer Tech Brand (Sample Concept)',
    timeline: '2 Weeks',
    imageUrl: '/src/assets/images/portfolio_ai_headphones_1796223781661.jpg',
    imageAlt: 'Kinetix Studio wireless headphones suspended in cobalt studio lighting',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-monarch-graphics',
    title: 'Monarch Atelier — Brand Identity & Packaging Design',
    category: 'Graphics Design',
    shortDescription:
      'Complete visual brand system featuring bespoke monogram logo, packaging label architecture, color palette, and typography rules.',
    fullBrief:
      'Developed an enduring visual identity for a modern grooming and lifestyle brand—delivering vector logos, minimalist product packaging layouts, and reusable social media templates.',
    deliverables: [
      'Primary wordmark & monogram system',
      'Print-ready bottle & box packaging dielines',
      'Brand color & typography guidelines',
      'Social media launch template pack',
    ],
    proofSummary: 'Sample Proof: Logo System + Packaging Label + Brand Style Board',
    clientType: 'Lifestyle & Grooming Brand (Sample Concept)',
    timeline: '2 Weeks',
    visualVariant: 'graphics-brand',
    imageAlt: 'Monarch Atelier brand identity, typography, and packaging graphics proof board',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-apex-thumbnails',
    title: 'Apex Creators — High-CTR Thumbnails & Ad Graphics',
    category: 'Graphics Design',
    shortDescription:
      'Visual graphics suite built for YouTube channels and Meta ad campaigns focusing on clarity, contrast, and focal hierarchy.',
    fullBrief:
      'Created a high-impact graphic system covering documentary YouTube thumbnails, store promo banners, and static paid-social comparison creatives built to stop the feed scroll.',
    deliverables: [
      'Custom YouTube thumbnail templates',
      'Static Meta & Instagram ad banners',
      'Shopify storefront promotional hero graphics',
      'Consistent visual framing & typography rules',
    ],
    proofSummary: 'Sample Proof: 3-Second Visual Hierarchy + Ad Banner & Thumbnail Kit',
    clientType: 'Creator & E-Commerce Brands (Sample Concept)',
    timeline: '1 Week',
    visualVariant: 'graphics-thumbnails',
    imageAlt: 'High-CTR thumbnail and social ad graphics design showcase',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-solstice-email',
    title: 'Solstice Skincare — Klaviyo Email Flows & Lifecycle System',
    category: 'Email & Funnels',
    shortDescription:
      'Automated e-commerce email architecture spanning welcome series, browse abandonment, cart recovery, and VIP post-purchase retention.',
    fullBrief:
      'Architected a full-lifecycle Klaviyo email system with segmented triggers, clean mobile-first HTML templates, and persuasive plain-text follow-ups tailored to each stage of the buyer journey.',
    deliverables: [
      '4-part Welcome & First-Order Sequence',
      'Abandoned Cart & Checkout Recovery Flows',
      'Post-Purchase Cross-Sell & Review Request',
      'Branded email templates & deliverability setup',
    ],
    proofSummary: 'Sample Proof: 4 Automated Lifecycle Flows + Mobile Email Template',
    clientType: 'Skincare E-Commerce Store (Sample Concept)',
    timeline: '2 Weeks',
    visualVariant: 'funnel-email',
    imageAlt: 'Klaviyo automated email marketing lifecycle flow and template proof',
    isSamplePlaceholder: true,
  },
  {
    id: 'proj-launchpad-funnel',
    title: 'LaunchPad Digital — Lead Magnet & Sales Funnel Architecture',
    category: 'Email & Funnels',
    shortDescription:
      'End-to-end conversion funnel connecting high-intent opt-in pages, video sales letters, order bumps, and automated email follow-up.',
    fullBrief:
      'Built a clean, distraction-free sales funnel engineered for clarity and speed—moving visitors seamlessly from free resource opt-in to core offer checkout with one-click order bumps.',
    deliverables: [
      'Opt-in landing page & lead magnet delivery',
      'Long-form VSL & offer checkout page',
      'Order bump & one-click upsell architecture',
      'Tag-based email nurture & follow-up sequence',
    ],
    proofSummary: 'Sample Proof: Opt-In -> Offer Page -> Order Bump -> Follow-Up Flow',
    clientType: 'Digital Product & Coaching Brand (Sample Concept)',
    timeline: '2 Weeks',
    visualVariant: 'funnel-landing',
    imageAlt: 'Conversion sales funnel architecture and checkout flow proof',
    isSamplePlaceholder: true,
  },
];

/**
 * Editable Google Review Templates.
 * Styled as authentic Google Business Profile reviews with natural human phrasing.
 * Replace with verified customer Google reviews as engagements wrap up.
 */
export const DEFAULT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'rev-shopify',
    clientName: 'David Adeyemi',
    reviewerMeta: 'Local Guide · 14 reviews',
    timeAgo: '2 weeks ago',
    serviceCategory: 'Shopify, SEO & Dropshipping',
    rating: 5,
    reviewText:
      'Brought Johnson in to rebuild our Shopify store and clean up our product pages and SEO. The layout feels way cleaner on mobile now, checkout flows smoothly, and he even helped organize our supplier fulfillment without any fuss. Super easy to work with.',
    initials: 'DA',
    avatarColor: '#1A73E8',
    helpfulCount: 11,
    isSamplePlaceholder: true,
  },
  {
    id: 'rev-youtube',
    clientName: 'Sarah Jenkins',
    reviewerMeta: '8 reviews',
    timeAgo: '1 month ago',
    serviceCategory: 'Faceless YouTube Automation',
    rating: 5,
    reviewText:
      'Johnson manages our weekly faceless YouTube videos from script and voiceover to the final edit and thumbnail. Consistency used to be our biggest bottleneck, and now every video lands on schedule with tight pacing that actually keeps viewers watching.',
    initials: 'SJ',
    avatarColor: '#0F9D58',
    helpfulCount: 9,
    isSamplePlaceholder: true,
  },
  {
    id: 'rev-ai-video',
    clientName: 'Marcus Vance',
    reviewerMeta: 'Local Guide · 21 reviews',
    timeAgo: '3 weeks ago',
    serviceCategory: 'AI Video Production',
    rating: 5,
    reviewText:
      'We needed sharp product commercials for a launch campaign without the cost of booking a studio crew. Johnson delivered 3 different hook variations plus a clean 30-second brand cut in under a week. Looked great on both Reels and TikTok.',
    initials: 'MV',
    avatarColor: '#7B1FA2',
    helpfulCount: 14,
    isSamplePlaceholder: true,
  },
  {
    id: 'rev-graphics',
    clientName: 'Elena Rostova',
    reviewerMeta: '6 reviews',
    timeAgo: '1 month ago',
    serviceCategory: 'Graphics Design',
    rating: 5,
    reviewText:
      'Hired him for our brand identity, packaging labels, and ad banners. Before this our visuals looked mismatched everywhere—now our store, social posts, and packaging all look like one cohesive brand. Fast revisions too.',
    initials: 'ER',
    avatarColor: '#D93025',
    helpfulCount: 7,
    isSamplePlaceholder: true,
  },
  {
    id: 'rev-email-funnel',
    clientName: 'Tobi Okafor',
    reviewerMeta: '12 reviews',
    timeAgo: '3 weeks ago',
    serviceCategory: 'Email Marketing & Funnels',
    rating: 5,
    reviewText:
      'He set up our welcome flow, abandoned cart emails, and lead capture funnel in Klaviyo. Everything was explained clearly, tested before launch, and started recovering carts right away. Definitely recommend if you want zero tech headaches.',
    initials: 'TO',
    avatarColor: '#E37400',
    helpfulCount: 10,
    isSamplePlaceholder: true,
  },
];

export const WHY_WORK_ITEMS: WhyWorkItem[] = [
  {
    id: 'strategic',
    title: 'Creative and strategic approach',
    description:
      'Every storefront, funnel, thumbnail, and commercial frame is built around buyer psychology and clear brand positioning.',
    iconKey: 'compass',
  },
  {
    id: 'quality',
    title: 'Professional-quality delivery',
    description:
      'Clean code, refined visual polish, and broadcast-grade audio, graphics, and color standards across every deliverable.',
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
      'Disciplined spacing, responsive mobile breakpoints, SEO structure, email deliverability, and conversion friction checks.',
    iconKey: 'layers',
  },
  {
    id: 'tailored',
    title: 'Solutions tailored to business goals',
    description:
      'Whether launching a Shopify dropshipping brand, scaling YouTube watch time, or automating email sales, execution aligns with measurable outcomes.',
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
