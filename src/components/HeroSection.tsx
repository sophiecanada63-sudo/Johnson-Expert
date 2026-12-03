import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { AGENCY_BRAND } from '../data/agencyData';

export function HeroSection() {

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#040710] border-b border-white/10"
      style={{
        backgroundImage:
          'radial-gradient(60% 55% at 75% 22%, rgba(37, 99, 235, 0.16) 0%, rgba(4, 7, 16, 0) 70%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: High-Converting Agency Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-1"
          >
            <div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-blue-400 mb-4">
                {AGENCY_BRAND.agencyName} · Founded by {AGENCY_BRAND.founder}
              </p>

              <h1 className="font-display text-[clamp(2.2rem,3.9vw,3.55rem)] font-bold leading-[1.07] tracking-tight text-white headline-balance">
                We Build High-Converting Shopify Stores, Automated YouTube Channels &amp; AI Video Ads.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Turn visitors into customers and views into revenue with conversion-engineered Shopify &amp; dropshipping stores, faceless YouTube automation, AI product commercials, graphics design, and automated email sales funnels.
              </p>

              {/* Key Conversion Outcomes */}
              <ul className="mt-6 space-y-2 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <span>Conversion-focused Shopify store design, SEO &amp; dropshipping setup</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <span>End-to-end faceless YouTube production, graphics &amp; AI video ads</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <span>Automated Klaviyo email flows &amp; high-converting sales funnels</span>
                </li>
              </ul>

              {/* Primary & Secondary Conversion CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  View Proof &amp; Samples
                </a>
              </div>
            </div>

            {/* Verified Platform Trust Links */}
            <div className="mt-9 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="text-slate-300 font-medium">Order or Verify Work:</span>
              <a
                href={AGENCY_BRAND.verifiedProfiles.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap"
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
                className="text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap"
              >
                Hire on Upwork
              </a>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <a
                href={AGENCY_BRAND.verifiedProfiles.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap"
              >
                YouTube Channel
              </a>
            </div>
          </motion.div>

          {/* Right Column: Standard Executive Agency Visual Composition */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-4"
          >
            <div className="relative flex-1 min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-white/12 bg-[#091022]">
              <img
                src={AGENCY_BRAND.heroShowcaseImage}
                alt="Johnson Rotimi Digital Agency studio workspace displaying luxury Shopify storefront and mobile commercial video"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040710]/95 via-[#040710]/70 to-transparent p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-blue-400">
                    Agency Studio Showcase
                  </p>
                  <p className="mt-1 font-display text-base sm:text-lg font-semibold text-white">
                    Storefronts, Channels, Ads &amp; Funnels Engineered to Convert
                  </p>
                </div>
              </div>
            </div>

            {/* Executive Founder Attribution Strip */}
            <div className="rounded-xl border border-white/10 bg-[#091022] p-3.5 sm:p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={AGENCY_BRAND.founderPortrait}
                  alt="Johnson Rotimi executive portrait"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-lg object-cover object-top border border-white/15 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-white truncate">
                    {AGENCY_BRAND.founder}
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    Shopify Expert · YouTube Automation · AI Video &amp; Funnels
                  </p>
                </div>
              </div>

              <a
                href="#about"
                className="px-3.5 py-2 text-xs font-semibold text-white bg-white/[0.06] hover:bg-blue-600 border border-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                About Founder
              </a>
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
