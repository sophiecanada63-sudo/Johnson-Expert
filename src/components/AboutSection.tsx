import { ArrowUpRight, Check } from 'lucide-react';
import { AGENCY_BRAND } from '../data/agencyData';

interface AboutSectionProps {
  onOpenDossier: () => void;
}

const EXPERTISE_HIGHLIGHTS = [
  'Shopify store design, SEO, product optimization & dropshipping.',
  'Faceless YouTube channel automation and content production.',
  'AI-powered cinematic videos and product advertisements.',
  'Graphics design, brand identity, packaging & thumbnails.',
  'Email marketing automation & high-converting sales funnels.',
  'Full-stack digital branding and creative growth systems.',
];

export function AboutSection({ onOpenDossier }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white text-[#091124] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: High-Contrast Editorial Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[400px] rounded-2xl overflow-hidden bg-[#060914] border border-slate-200">
              <img
                src={AGENCY_BRAND.founderPortrait}
                alt="Johnson Rotimi portrait in agency studio"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between gap-4 text-xs">
              <span className="font-semibold text-[#091124]">Johnson Rotimi</span>
              <span className="text-slate-600">{AGENCY_BRAND.positioning}</span>
            </div>
          </div>

          {/* Right: Editorial Narrative & Hairline Expertise Grid */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700 mb-3">
              About The Founder
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-[#091124] headline-balance">
              The Creative Mind Behind Digital Growth.
            </h2>

            <p className="mt-6 text-base sm:text-lg text-slate-700 leading-relaxed">
              Johnson Rotimi is a digital entrepreneur and creative technology specialist passionate about helping brands establish a commanding online presence. By combining e-commerce engineering, scalable content automation, and generative AI filmmaking, the agency builds digital systems designed for real commercial momentum.
            </p>

            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Every project brings together clean visual hierarchy, audience-first storytelling, and modern AI workflows—so founders and creators move faster without sacrificing craft.
            </p>

            <div className="mt-8 pt-7 border-t border-slate-200">
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500 mb-4">
                Core Specializations
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {EXPERTISE_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#091124]">
                    <span className="mt-0.5 w-5 h-5 rounded-md bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenDossier}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#091124] hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>More About Me</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#091124] hover:text-blue-700 border border-slate-300 hover:border-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore Selected Work
              </a>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
              <span className="text-slate-500">Verified Profiles:</span>
              <a
                href={AGENCY_BRAND.verifiedProfiles.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#091124] hover:text-blue-700 underline-offset-4 hover:underline transition-colors"
              >
                YouTube Channel
              </a>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <a
                href={AGENCY_BRAND.verifiedProfiles.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#091124] hover:text-blue-700 underline-offset-4 hover:underline transition-colors"
              >
                Fiverr Profile
              </a>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <a
                href={AGENCY_BRAND.verifiedProfiles.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#091124] hover:text-blue-700 underline-offset-4 hover:underline transition-colors"
              >
                Upwork Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
