import { useState } from 'react';
import { Film, Play, ShoppingBag, Sparkles } from 'lucide-react';
import type { ServiceCategory } from '../data/agencyData';

interface ProjectVisualProps {
  title: string;
  category: ServiceCategory;
  imageUrl?: string;
  imageAlt?: string;
  visualVariant?:
    | 'youtube-storyboard'
    | 'ugc-reel'
    | 'shopify-homeware'
    | 'shopify-coffee'
    | 'shopify-watches';
  className?: string;
}

export function ProjectVisual({
  title,
  category,
  imageUrl,
  imageAlt,
  visualVariant,
  className = '',
}: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (visualVariant === 'shopify-homeware') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#ECE9E2] text-[#171717] p-4 sm:p-5 flex flex-col justify-between select-none ${className}`}
        aria-label={imageAlt || title}
      >
        {/* Browser Chrome & Store Header */}
        <div className="rounded-xl bg-[#FAF8F4] border border-stone-300/80 shadow-sm h-full flex flex-col overflow-hidden">
          <div className="px-3.5 py-2 border-b border-stone-200 flex items-center justify-between text-[10px]">
            <span className="font-display font-bold tracking-[0.14em] uppercase text-stone-900">
              KANSO LIVING
            </span>
            <div className="hidden sm:flex items-center gap-3 text-stone-500">
              <span>Lighting</span>
              <span>Ceramics</span>
              <span>Objects</span>
            </div>
            <span className="font-mono text-[10px] text-stone-800">BAG (2)</span>
          </div>

          <div className="flex-1 grid grid-cols-12 gap-3 p-3.5 items-stretch">
            <div className="col-span-6 rounded-lg bg-[#E4DFD5] p-3 flex flex-col justify-between">
              <div>
                <p className="text-[9px] uppercase tracking-[0.12em] text-stone-600">
                  Autumn Collection
                </p>
                <p className="mt-1 font-display text-sm sm:text-base font-bold leading-tight text-stone-900">
                  Sculptural Forms in Travertine
                </p>
              </div>
              <div className="mt-3 inline-flex self-start px-2.5 py-1 bg-stone-900 text-white text-[9px] font-medium rounded">
                Shop Lighting
              </div>
            </div>

            <div className="col-span-6 grid grid-rows-2 gap-2.5">
              <div className="rounded-lg bg-white border border-stone-200/90 p-2.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold text-stone-900 truncate">
                    Alabaster Sconce
                  </p>
                  <p className="text-[9px] text-stone-500">Warm Brass · Ivory</p>
                </div>
                <span className="font-mono text-[10px] font-medium text-stone-900 tabular-nums">
                  $280
                </span>
              </div>
              <div className="rounded-lg bg-white border border-stone-200/90 p-2.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold text-stone-900 truncate">
                    Fluted Stone Vessel
                  </p>
                  <p className="text-[9px] text-stone-500">Hand-turned Ceramic</p>
                </div>
                <span className="font-mono text-[10px] font-medium text-stone-900 tabular-nums">
                  $145
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualVariant === 'shopify-coffee') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#1A130F] text-[#F7F3EE] p-4 sm:p-5 flex flex-col justify-between select-none ${className}`}
        aria-label={imageAlt || title}
      >
        <div className="rounded-xl bg-[#231914] border border-amber-200/15 h-full flex flex-col overflow-hidden">
          <div className="px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-[10px]">
            <span className="font-display font-bold tracking-wide text-amber-100">
              ROAST &amp; RITUAL
            </span>
            <span className="text-amber-300/90 text-[10px]">Free Shipping Over $45</span>
          </div>

          <div className="flex-1 grid grid-cols-12 gap-3 p-3.5 items-stretch">
            <div className="col-span-5 rounded-lg bg-gradient-to-b from-[#3A281E] to-[#1D140F] border border-amber-200/10 p-3 flex flex-col justify-between">
              <span className="text-[9px] font-mono text-amber-300">SINGLE ORIGIN</span>
              <div>
                <p className="font-display text-sm font-bold text-white leading-tight">
                  Ethiopia Yirgacheffe
                </p>
                <p className="mt-1 text-[9px] text-amber-100/70">Jasmine · Bergamot · Honey</p>
              </div>
            </div>

            <div className="col-span-7 flex flex-col justify-between gap-2">
              <div className="rounded-lg bg-[#16100C] border border-amber-400/35 p-2.5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold text-white">Subscribe &amp; Save 15%</p>
                  <p className="text-[9px] text-amber-200/70">Every 2 Weeks · Whole Bean</p>
                </div>
                <span className="font-mono text-[10px] font-semibold text-amber-300 tabular-nums">
                  $18.70
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 text-center text-[9px]">
                <div className="py-1.5 rounded bg-amber-200/15 border border-amber-300/30 text-amber-100 font-medium">
                  Whole Bean
                </div>
                <div className="py-1.5 rounded bg-white/5 border border-white/10 text-stone-300">
                  Pour Over
                </div>
                <div className="py-1.5 rounded bg-white/5 border border-white/10 text-stone-300">
                  Espresso
                </div>
              </div>

              <div className="py-2 rounded-lg bg-amber-500 text-[#1A130F] text-center text-[10px] font-bold">
                Add Subscription to Bag
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualVariant === 'shopify-watches') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#060913] text-white p-4 sm:p-5 flex flex-col justify-between select-none ${className}`}
        aria-label={imageAlt || title}
      >
        <div className="rounded-xl bg-[#0B1120] border border-slate-700/70 h-full flex flex-col overflow-hidden">
          <div className="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between text-[10px]">
            <span className="font-display font-bold tracking-[0.2em] text-white">VESPERA</span>
            <div className="hidden sm:flex items-center gap-3 text-slate-400">
              <span>Chronographs</span>
              <span>Field</span>
              <span>Straps</span>
            </div>
            <span className="font-mono text-[10px] text-blue-400">USD $</span>
          </div>

          <div className="flex-1 grid grid-cols-12 gap-3 p-3.5 items-center">
            <div className="col-span-5 flex items-center justify-center">
              {/* Minimalist Geometric Watch Dial SVG Preview */}
              <svg
                viewBox="0 0 120 120"
                className="w-24 h-24 sm:w-28 sm:h-28"
                aria-hidden="true"
              >
                <rect x="46" y="4" width="28" height="16" rx="2" fill="#1E293B" />
                <rect x="46" y="100" width="28" height="16" rx="2" fill="#1E293B" />
                <circle cx="60" cy="60" r="42" fill="#060914" stroke="#94A3B8" strokeWidth="2.5" />
                <circle cx="60" cy="60" r="35" fill="#0B1328" stroke="#1E293B" strokeWidth="1" />
                <line x1="60" y1="28" x2="60" y2="33" stroke="#E2E8F0" strokeWidth="2" />
                <line x1="60" y1="87" x2="60" y2="92" stroke="#E2E8F0" strokeWidth="2" />
                <line x1="28" y1="60" x2="33" y2="60" stroke="#E2E8F0" strokeWidth="2" />
                <line x1="87" y1="60" x2="92" y2="60" stroke="#E2E8F0" strokeWidth="2" />
                <line x1="60" y1="60" x2="60" y2="37" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="60" y1="60" x2="77" y2="52" stroke="#3B82F6" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="60" cy="60" r="3" fill="#FFFFFF" />
              </svg>
            </div>

            <div className="col-span-7 flex flex-col justify-between gap-2.5">
              <div>
                <p className="text-[9px] font-mono text-blue-400">CALIBRE 04 · AUTOMATIC</p>
                <p className="mt-0.5 font-display text-sm sm:text-base font-bold text-white leading-tight">
                  Vespera Midnight 39mm
                </p>
                <p className="mt-1 font-mono text-xs text-slate-300 tabular-nums">$1,290.00</p>
              </div>

              <div className="grid grid-cols-2 gap-1.5 text-[9px] text-slate-400 border-t border-slate-800 pt-2">
                <span>Sapphire Crystal</span>
                <span>100M Water Resist</span>
              </div>

              <div className="py-1.5 px-3 rounded bg-white text-[#060914] text-center text-[10px] font-semibold">
                Reserve Collector Edition
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualVariant === 'youtube-storyboard') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#090F1F] p-5 flex flex-col justify-between select-none ${className}`}
        aria-label={imageAlt || title}
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
            <Film className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
            <span>Chronicle Brief · Production Timeline</span>
          </div>
          <span className="font-mono text-[11px] text-slate-400 tabular-nums">4K · 24FPS</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-3">
          <div className="rounded-lg border border-slate-800 bg-[#0D162B] p-2.5">
            <div className="text-[10px] font-mono text-blue-400 mb-1">01 · HOOK</div>
            <div className="h-10 rounded bg-gradient-to-br from-blue-600/20 to-slate-900 border border-blue-500/20 flex items-center justify-center">
              <Play className="w-3.5 h-3.5 text-blue-300" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-[10px] text-slate-400 truncate">Opening Tension</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0D162B] p-2.5">
            <div className="text-[10px] font-mono text-slate-400 mb-1">02 · NARRATIVE</div>
            <div className="h-10 rounded bg-slate-900 border border-slate-800 flex flex-col justify-center gap-1 px-2">
              <div className="h-1 w-full rounded bg-slate-700" />
              <div className="h-1 w-3/4 rounded bg-blue-500/60" />
              <div className="h-1 w-5/6 rounded bg-slate-700" />
            </div>
            <p className="mt-1.5 text-[10px] text-slate-400 truncate">Voice + Motion GFX</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0D162B] p-2.5">
            <div className="text-[10px] font-mono text-slate-400 mb-1">03 · PAYOFF</div>
            <div className="h-10 rounded bg-slate-900 border border-slate-800 flex items-end gap-1 p-1.5">
              <div className="w-1/4 h-3 bg-slate-700 rounded-sm" />
              <div className="w-1/4 h-5 bg-slate-600 rounded-sm" />
              <div className="w-1/4 h-6 bg-blue-500/70 rounded-sm" />
              <div className="w-1/4 h-7 bg-blue-400 rounded-sm" />
            </div>
            <p className="mt-1.5 text-[10px] text-slate-400 truncate">Retention Curve</p>
          </div>
        </div>

        <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
          <div className="flex items-center gap-1.5">
            <span className="w-10 text-[10px] font-mono text-slate-500">V1</span>
            <div className="h-2 flex-1 rounded-sm bg-blue-600/35 border border-blue-500/30" />
            <div className="h-2 w-1/3 rounded-sm bg-slate-800" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-10 text-[10px] font-mono text-slate-500">VO</span>
            <div className="h-2 w-5/6 rounded-sm bg-slate-700/80" />
          </div>
        </div>
      </div>
    );
  }

  if (visualVariant === 'ugc-reel') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#080E1E] p-5 flex items-center justify-center gap-4 select-none ${className}`}
        aria-label={imageAlt || title}
      >
        <div className="w-32 h-44 rounded-xl border border-slate-700/80 bg-gradient-to-b from-[#111B36] to-[#070B16] p-3 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>9:16 AD</span>
            <span className="text-blue-400">00:15</span>
          </div>
          <div className="space-y-1.5 text-center">
            <div className="w-9 h-9 mx-auto rounded-full border border-blue-500/40 bg-blue-600/15 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-blue-400" aria-hidden="true" />
            </div>
            <p className="text-[11px] font-medium text-white leading-tight">AI Spokesperson Hook</p>
            <p className="text-[10px] text-slate-400">Dynamic Captions</p>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full w-2/3 bg-blue-500" />
          </div>
        </div>

        <div className="hidden sm:flex flex-col gap-2.5 max-w-[160px]">
          <div className="rounded-lg border border-slate-800 bg-[#0D1529] p-2.5">
            <p className="text-[10px] font-mono text-blue-400">VARIANT A · HOOK 01</p>
            <p className="mt-1 text-xs text-slate-200 font-medium leading-snug">
              Problem-Agitation Opening
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0D1529] p-2.5">
            <p className="text-[10px] font-mono text-slate-400">VARIANT B · HOOK 02</p>
            <p className="mt-1 text-xs text-slate-300 leading-snug">Product Demo + Proof Frame</p>
          </div>
        </div>
      </div>
    );
  }

  if (!imageUrl || imgFailed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#0E172E] via-[#090F20] to-[#060914] p-6 flex flex-col justify-between border-b border-slate-800/60 ${className}`}
      >
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>{category}</span>
          <ShoppingBag className="w-4 h-4 text-blue-400" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-lg font-semibold text-white headline-balance">{title}</p>
          <p className="mt-1 text-xs text-slate-400">Visual Showcase Frame</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={imageAlt || title}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setImgFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
