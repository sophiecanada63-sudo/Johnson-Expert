import { useRef, useState } from 'react';
import {
  Check,
  Film,
  Layers,
  Mail,
  Palette,
  Play,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { ProjectVisualVariant, ServiceCategory } from '../data/agencyData';

interface ProjectVisualProps {
  title: string;
  category: ServiceCategory | string;
  imageUrl?: string;
  imageAlt?: string;
  videoUrl?: string;
  visualVariant?: ProjectVisualVariant | 'service-graphics' | 'service-funnels';
  isModal?: boolean;
  className?: string;
}

export function ProjectVisual({
  title,
  category,
  imageUrl,
  imageAlt,
  videoUrl,
  visualVariant,
  isModal = false,
  className = '',
}: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [videoHovered, setVideoHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  if (videoUrl) {
    if (isModal) {
      return (
        <div className="relative w-full h-full bg-[#03050C] flex items-center justify-center p-3 sm:p-5">
          <video
            src={videoUrl}
            controls
            autoPlay
            playsInline
            aria-label={imageAlt || title}
            className="h-full max-h-[460px] w-auto max-w-full rounded-lg border border-white/15 bg-black object-contain"
          />
        </div>
      );
    }

    return (
      <div
        onMouseEnter={() => {
          setVideoHovered(true);
          videoRef.current?.play().catch(() => {});
        }}
        onMouseLeave={() => {
          setVideoHovered(false);
          if (videoRef.current) {
            videoRef.current.pause();
          }
        }}
        className={`relative w-full h-full overflow-hidden bg-[#040710] flex items-center justify-center p-3 select-none ${className}`}
      >
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 45%, rgba(37, 99, 235, 0.22), transparent 70%)',
          }}
        />
        <video
          ref={videoRef}
          src={`${videoUrl}#t=0.2`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={imageAlt || title}
          className="relative z-[1] h-full w-auto max-w-full rounded-lg border border-white/15 bg-black object-contain shadow-xl"
        />

        {!videoHovered && (
          <div className="absolute inset-0 z-[2] flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 rounded-full bg-blue-600/90 text-white border border-white/25 flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 fill-white ml-0.5" aria-hidden="true" />
            </div>
          </div>
        )}

        <div className="absolute bottom-3 right-3 z-[2] px-2.5 py-1 rounded bg-[#060914]/90 border border-white/15 text-[10px] font-mono text-slate-200 pointer-events-none">
          9:16 AI VIDEO
        </div>
      </div>
    );
  }

  if (visualVariant === 'shopify-seo-proof') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#060C1A] text-white p-4 sm:p-5 flex flex-col justify-between select-none ${className}`}
        aria-label={imageAlt || title}
      >
        <div className="rounded-xl bg-[#0B1328] border border-slate-700/70 h-full flex flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-200">
              <ShoppingBag className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
              <span>Shopify SEO &amp; Dropshipping Proof</span>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 tabular-nums">
              LIGHTHOUSE 96
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-2.5">
            <div className="rounded-lg bg-[#060A16] border border-slate-800 p-2.5">
              <p className="text-[9px] font-mono text-slate-400">PRODUCT SEO</p>
              <p className="mt-1 font-display text-sm font-bold text-white tabular-nums">100%</p>
              <p className="text-[9px] text-emerald-400">Schema + Meta</p>
            </div>
            <div className="rounded-lg bg-[#060A16] border border-slate-800 p-2.5">
              <p className="text-[9px] font-mono text-slate-400">MOBILE UX</p>
              <p className="mt-1 font-display text-sm font-bold text-white tabular-nums">0.9s</p>
              <p className="text-[9px] text-blue-400">LCP Tuned</p>
            </div>
            <div className="rounded-lg bg-[#060A16] border border-slate-800 p-2.5">
              <p className="text-[9px] font-mono text-slate-400">FULFILLMENT</p>
              <p className="mt-1 font-display text-sm font-bold text-white">Auto</p>
              <p className="text-[9px] text-slate-300">Supplier Sync</p>
            </div>
          </div>

          <div className="space-y-1.5 border-t border-slate-800 pt-2.5 text-[10px] text-slate-300">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                <span>Keyword-optimized H1, alt tags &amp; URL handles</span>
              </span>
              <span className="font-mono text-slate-400">PASSED</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                <span>Automated dropship tracking &amp; cart upsell</span>
              </span>
              <span className="font-mono text-slate-400">ACTIVE</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualVariant === 'youtube-proof') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#070B18] text-white p-4 sm:p-5 flex flex-col justify-between select-none ${className}`}
        aria-label={imageAlt || title}
      >
        <div className="rounded-xl bg-[#0B1224] border border-slate-700/70 h-full flex flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-200">
              <TrendingUp className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
              <span>YouTube Retention &amp; CTR Proof</span>
            </div>
            <span className="font-mono text-[10px] text-blue-400">A/B THUMBNAILS</span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-2.5 items-stretch flex-1">
            {/* Retention Curve SVG */}
            <div className="col-span-7 rounded-lg bg-[#060914] border border-slate-800 p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
                <span>AUDIENCE RETENTION</span>
                <span className="text-emerald-400">30s HOOK HOLD</span>
              </div>
              <svg viewBox="0 0 180 62" className="w-full h-14 mt-1" aria-hidden="true">
                <path
                  d="M 2 10 C 30 14, 50 18, 85 21 C 115 24, 145 27, 178 30"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M 2 10 C 30 14, 50 18, 85 21 C 115 24, 145 27, 178 30 L 178 58 L 2 58 Z"
                  fill="rgba(59,130,246,0.14)"
                />
                <line x1="0" y1="58" x2="180" y2="58" stroke="#1E293B" strokeWidth="1" />
              </svg>
              <div className="flex justify-between text-[9px] font-mono text-slate-500">
                <span>0:00</span>
                <span>04:15</span>
                <span>09:40</span>
              </div>
            </div>

            {/* Thumbnail A/B Test Stack */}
            <div className="col-span-5 flex flex-col gap-2 justify-between">
              <div className="rounded-lg bg-[#0D162C] border border-blue-500/40 p-2">
                <p className="text-[9px] font-mono text-blue-400">CONCEPT A</p>
                <p className="text-[10px] font-semibold text-white leading-tight mt-0.5">
                  High-Contrast Documentary
                </p>
              </div>
              <div className="rounded-lg bg-[#0D162C] border border-slate-800 p-2">
                <p className="text-[9px] font-mono text-slate-400">CONCEPT B</p>
                <p className="text-[10px] font-medium text-slate-200 leading-tight mt-0.5">
                  Curiosity Gap Split
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800 pt-2">
            <span>Script · AI Voice · Motion Edit</span>
            <span className="text-slate-200 font-medium">Publish-Ready</span>
          </div>
        </div>
      </div>
    );
  }

  if (visualVariant === 'graphics-brand' || visualVariant === 'service-graphics') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#111624] text-white p-4 sm:p-5 flex flex-col justify-between select-none ${className}`}
        aria-label={imageAlt || title}
      >
        <div className="rounded-xl bg-[#080C17] border border-slate-700/70 h-full flex flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-200">
              <Palette className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
              <span>Brand Identity &amp; Graphics Board</span>
            </div>
            <span className="font-mono text-[10px] text-slate-400">VECTOR · PRINT · AD</span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-2.5 flex-1 items-stretch">
            {/* Logo & Monogram Tile */}
            <div className="col-span-5 rounded-lg bg-[#FAF8F4] text-[#091124] p-3 flex flex-col justify-between">
              <span className="text-[9px] font-mono text-slate-500">PRIMARY MARK</span>
              <div className="my-auto flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-2 border-[#091124] flex items-center justify-center font-display text-lg font-bold tracking-tighter">
                  MA
                </div>
              </div>
              <p className="text-[9px] font-semibold tracking-[0.14em] uppercase text-center">
                MONARCH
              </p>
            </div>

            {/* Color System & Packaging Label */}
            <div className="col-span-7 flex flex-col justify-between gap-2">
              <div className="rounded-lg bg-[#0D1426] border border-slate-800 p-2.5">
                <p className="text-[9px] font-mono text-slate-400 mb-1.5">PALETTE SYSTEM</p>
                <div className="grid grid-cols-4 gap-1.5 h-5">
                  <div className="rounded bg-[#091124] border border-slate-700" />
                  <div className="rounded bg-[#2563EB]" />
                  <div className="rounded bg-[#E2E8F0]" />
                  <div className="rounded bg-[#D4B483]" />
                </div>
              </div>

              <div className="rounded-lg bg-[#0D1426] border border-slate-800 p-2.5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold text-white">Packaging + Social Kit</p>
                  <p className="text-[9px] text-slate-400">Dielines · Thumbnails · Ads</p>
                </div>
                <Layers className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800 pt-2">
            <span>SVG · PNG · CMYK Print</span>
            <span className="text-blue-400 font-medium">Brand Guidelines Included</span>
          </div>
        </div>
      </div>
    );
  }

  if (visualVariant === 'graphics-thumbnails') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#080D1B] text-white p-4 sm:p-5 flex flex-col justify-between select-none ${className}`}
        aria-label={imageAlt || title}
      >
        <div className="rounded-xl bg-[#0D1529] border border-slate-700/70 h-full flex flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span className="text-[11px] font-medium text-slate-200">
              High-CTR Thumbnails &amp; Ad Graphics
            </span>
            <span className="font-mono text-[10px] text-blue-400">16:9 · 1:1 · 4:5</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 my-3 flex-1">
            <div className="rounded-lg bg-gradient-to-br from-blue-950 via-[#091124] to-black border border-blue-500/35 p-3 flex flex-col justify-between">
              <span className="text-[9px] font-mono text-blue-400">YOUTUBE THUMBNAIL</span>
              <p className="font-display text-sm font-bold leading-tight text-white">
                WHY 90% FAIL AT SCALING
              </p>
              <span className="text-[9px] text-slate-300">3-Word Contrast Rule</span>
            </div>

            <div className="rounded-lg bg-gradient-to-br from-slate-100 to-slate-300 text-[#091124] p-3 flex flex-col justify-between">
              <span className="text-[9px] font-mono text-blue-700 font-semibold">META AD CREATIVE</span>
              <p className="font-display text-sm font-bold leading-tight">
                Us vs. Traditional Studios
              </p>
              <span className="text-[9px] text-slate-700 font-medium">Comparison Card</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800 pt-2">
            <span>Custom Typography &amp; Retouching</span>
            <span className="text-slate-200 font-medium">Source Files Ready</span>
          </div>
        </div>
      </div>
    );
  }

  if (visualVariant === 'funnel-email' || visualVariant === 'service-funnels') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#060A16] text-white p-4 sm:p-5 flex flex-col justify-between select-none ${className}`}
        aria-label={imageAlt || title}
      >
        <div className="rounded-xl bg-[#0B1224] border border-slate-700/70 h-full flex flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-200">
              <Mail className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
              <span>Email Lifecycle &amp; Funnel Architecture</span>
            </div>
            <span className="font-mono text-[10px] text-emerald-400">KLAVIYO FLOWS</span>
          </div>

          <div className="grid grid-cols-12 gap-2.5 my-2.5 flex-1 items-center">
            <div className="col-span-7 space-y-2">
              <div className="rounded-lg bg-[#060914] border border-blue-500/35 px-3 py-2 flex items-center justify-between">
                <span className="text-[10px] font-medium text-white">01 · Lead Opt-In Trigger</span>
                <span className="font-mono text-[9px] text-blue-400">INSTANT</span>
              </div>
              <div className="rounded-lg bg-[#060914] border border-slate-800 px-3 py-2 flex items-center justify-between">
                <span className="text-[10px] font-medium text-slate-200">02 · Welcome Sequence</span>
                <span className="font-mono text-[9px] text-slate-400">4 EMAILS</span>
              </div>
              <div className="rounded-lg bg-[#060914] border border-slate-800 px-3 py-2 flex items-center justify-between">
                <span className="text-[10px] font-medium text-slate-200">03 · Cart Recovery Flow</span>
                <span className="font-mono text-[9px] text-emerald-400">3 STEPS</span>
              </div>
            </div>

            <div className="col-span-5 rounded-lg bg-white text-[#091124] p-2.5 h-full flex flex-col justify-between">
              <span className="text-[8px] font-mono uppercase text-blue-700 font-semibold">
                MOBILE EMAIL
              </span>
              <div>
                <p className="font-display text-xs font-bold leading-tight">
                  Your 10% Welcome Code
                </p>
                <p className="mt-1 text-[9px] text-slate-600 leading-snug">
                  Clean editorial email layout with 1-tap checkout CTA.
                </p>
              </div>
              <div className="py-1 rounded bg-[#091124] text-white text-center text-[9px] font-semibold">
                Claim Offer
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800 pt-2">
            <span>Segmentation · Copy · Design</span>
            <span className="text-slate-200 font-medium">SPF / DKIM Ready</span>
          </div>
        </div>
      </div>
    );
  }

  if (visualVariant === 'funnel-landing') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#070C1B] text-white p-4 sm:p-5 flex flex-col justify-between select-none ${className}`}
        aria-label={imageAlt || title}
      >
        <div className="rounded-xl bg-[#0B1225] border border-slate-700/70 h-full flex flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span className="text-[11px] font-medium text-slate-200">
              Sales Funnel Conversion Map
            </span>
            <span className="font-mono text-[10px] text-blue-400">4-STAGE FUNNEL</span>
          </div>

          <div className="grid grid-cols-4 gap-2 my-3 flex-1 items-stretch">
            <div className="rounded-lg bg-[#060914] border border-slate-800 p-2 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-blue-400">STEP 01</span>
              <p className="text-[10px] font-semibold text-white leading-tight">Opt-In Page</p>
              <span className="text-[8px] text-slate-400">Lead Capture</span>
            </div>
            <div className="rounded-lg bg-[#060914] border border-slate-800 p-2 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-blue-400">STEP 02</span>
              <p className="text-[10px] font-semibold text-white leading-tight">VSL Offer</p>
              <span className="text-[8px] text-slate-400">Core Pitch</span>
            </div>
            <div className="rounded-lg bg-[#060914] border border-blue-500/40 p-2 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-emerald-400">STEP 03</span>
              <p className="text-[10px] font-semibold text-white leading-tight">Order Bump</p>
              <span className="text-[8px] text-slate-400">AOV Boost</span>
            </div>
            <div className="rounded-lg bg-[#060914] border border-slate-800 p-2 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-blue-400">STEP 04</span>
              <p className="text-[10px] font-semibold text-white leading-tight">Email Nurture</p>
              <span className="text-[8px] text-slate-400">Follow-Up</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800 pt-2">
            <span>Landing Pages · Checkout · Tagging</span>
            <span className="text-slate-200 font-medium">Conversion Tested</span>
          </div>
        </div>
      </div>
    );
  }

  if (visualVariant === 'shopify-homeware') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#ECE9E2] text-[#171717] p-4 sm:p-5 flex flex-col justify-between select-none ${className}`}
        aria-label={imageAlt || title}
      >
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
              <svg viewBox="0 0 120 120" className="w-24 h-24 sm:w-28 sm:h-28" aria-hidden="true">
                <rect x="46" y="4" width="28" height="16" rx="2" fill="#1E293B" />
                <rect x="46" y="100" width="28" height="16" rx="2" fill="#1E293B" />
                <circle cx="60" cy="60" r="42" fill="#060914" stroke="#94A3B8" strokeWidth="2.5" />
                <circle cx="60" cy="60" r="35" fill="#0B1328" stroke="#1E293B" strokeWidth="1" />
                <line x1="60" y1="28" x2="60" y2="33" stroke="#E2E8F0" strokeWidth="2" />
                <line x1="60" y1="87" x2="60" y2="92" stroke="#E2E8F0" strokeWidth="2" />
                <line x1="28" y1="60" x2="33" y2="60" stroke="#E2E8F0" strokeWidth="2" />
                <line x1="87" y1="60" x2="92" y2="60" stroke="#E2E8F0" strokeWidth="2" />
                <line
                  x1="60"
                  y1="60"
                  x2="60"
                  y2="37"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <line
                  x1="60"
                  y1="60"
                  x2="77"
                  y2="52"
                  stroke="#3B82F6"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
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
