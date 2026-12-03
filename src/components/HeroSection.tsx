import { useState } from 'react';
import { ArrowRight, Play, ShoppingBag, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { AGENCY_BRAND } from '../data/agencyData';

const HERO_PREVIEWS = [
  {
    id: 'shopify',
    index: '01',
    label: 'Shopify Storefronts',
    caption: 'Custom Online Store 2.0 Architecture',
    imageUrl: '/src/assets/images/service_shopify_store_1796223780191.jpg',
    imageAlt: 'Minimalist luxury Shopify storefront mockup on desktop and smartphone',
    icon: ShoppingBag,
  },
  {
    id: 'youtube',
    index: '02',
    label: 'YouTube Automation',
    caption: 'Faceless Documentary & Content Systems',
    imageUrl: '/src/assets/images/service_youtube_studio_1796223779928.jpg',
    imageAlt: 'YouTube automation post-production suite and timeline display',
    icon: Play,
  },
  {
    id: 'aivideo',
    index: '03',
    label: 'AI Video Production',
    caption: 'Cinematic Commercials & Product Ads',
    imageUrl: '/src/assets/images/service_ai_video_1796223780889.jpg',
    imageAlt: 'Cinematic AI product commercial still of luxury fragrance bottle',
    icon: Sparkles,
  },
] as const;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePreview = HERO_PREVIEWS[activeIndex];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#040710] border-b border-white/10"
      style={{
        backgroundImage:
          'radial-gradient(65% 55% at 78% 18%, rgba(37, 99, 235, 0.16) 0%, rgba(4, 7, 16, 0) 70%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Agency Thesis & Conversion Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-sm font-medium text-blue-400 tracking-wide mb-5">
                Founded by {AGENCY_BRAND.founder}
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.1vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-white headline-balance">
                We Build Digital Stores, Automate YouTube Channels &amp; Create AI-Powered Videos That Grow Brands.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                I help businesses, entrepreneurs, and content creators turn ideas into powerful digital experiences through high-converting Shopify &amp; dropshipping stores, faceless YouTube automation, AI video production, graphics design, and email sales funnels.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore My Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Let&apos;s Work Together
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-xs text-slate-400">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-slate-200 font-medium">{AGENCY_BRAND.agencyName}</span>
                <span aria-hidden="true">/</span>
                <span>{AGENCY_BRAND.tagline}</span>
              </div>

              <div className="flex items-center gap-4 text-xs font-medium">
                <a
                  href={AGENCY_BRAND.verifiedProfiles.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                >
                  YouTube Channel
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <a
                  href={AGENCY_BRAND.verifiedProfiles.fiverrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                >
                  Order on Fiverr
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <a
                  href={AGENCY_BRAND.verifiedProfiles.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                >
                  Hire on Upwork
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Agency Studio Stage (Founder Portrait + Live Discipline Switcher) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-3"
          >
            <div className="grid grid-cols-12 gap-3 flex-1 min-h-[360px]">
              {/* Founder Editorial Frame */}
              <div className="col-span-5 relative rounded-xl overflow-hidden border border-white/12 bg-[#091022]">
                <img
                  src={AGENCY_BRAND.founderPortrait}
                  alt="Johnson Rotimi, Founder and Creative Director"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040710]/95 via-[#040710]/60 to-transparent p-3.5">
                  <p className="font-display text-xs sm:text-sm font-semibold text-white">
                    Johnson Rotimi
                  </p>
                  <p className="text-[11px] text-slate-300">Agency Founder</p>
                </div>
              </div>

              {/* Active Discipline Showcase Frame */}
              <div className="col-span-7 relative rounded-xl overflow-hidden border border-white/12 bg-[#091022]">
                <img
                  key={activePreview.id}
                  src={activePreview.imageUrl}
                  alt={activePreview.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-opacity duration-200"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040710]/95 via-[#040710]/65 to-transparent p-4">
                  <p className="font-mono text-[11px] text-blue-400 tabular-nums">
                    {activePreview.index} · ACTIVE DISCIPLINE
                  </p>
                  <p className="mt-0.5 font-display text-sm sm:text-base font-semibold text-white">
                    {activePreview.label}
                  </p>
                  <p className="text-xs text-slate-300">{activePreview.caption}</p>
                </div>
              </div>
            </div>

            {/* Interactive 3-Tab Discipline Selector */}
            <div
              role="tablist"
              aria-label="Preview agency capabilities"
              className="grid grid-cols-3 gap-1.5 p-1.5 rounded-xl bg-[#091022] border border-white/10"
            >
              {HERO_PREVIEWS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Full-Width Editorial Index Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs text-blue-400 tabular-nums">01</span>
            <div>
              <p className="text-sm font-semibold text-white">Shopify &amp; Dropshipping</p>
              <p className="text-xs text-slate-400 mt-0.5">Store design, SEO &amp; optimization</p>
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs text-blue-400 tabular-nums">02</span>
            <div>
              <p className="text-sm font-semibold text-white">YouTube Automation</p>
              <p className="text-xs text-slate-400 mt-0.5">Faceless storytelling &amp; editing</p>
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs text-blue-400 tabular-nums">03</span>
            <div>
              <p className="text-sm font-semibold text-white">AI Video Production</p>
              <p className="text-xs text-slate-400 mt-0.5">Commercials, AI UGC &amp; brand films</p>
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs text-blue-400 tabular-nums">04</span>
            <div>
              <p className="text-sm font-semibold text-white">Graphics Design</p>
              <p className="text-xs text-slate-400 mt-0.5">Brand identity, packaging &amp; ads</p>
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs text-blue-400 tabular-nums">05</span>
            <div>
              <p className="text-sm font-semibold text-white">Email &amp; Sales Funnels</p>
              <p className="text-xs text-slate-400 mt-0.5">Lifecycle flows &amp; conversion pages</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
