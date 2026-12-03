import { useState } from 'react';
import { ArrowRight, Pencil, Star, ThumbsUp } from 'lucide-react';
import type { ClientTestimonial } from '../data/agencyData';

interface TestimonialsSectionProps {
  testimonials: ClientTestimonial[];
  onEditTestimonials: () => void;
}

function GoogleMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function TestimonialsSection({
  testimonials,
  onEditTestimonials,
}: TestimonialsSectionProps) {
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});

  function toggleHelpful(id: string) {
    setHelpfulVotes((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-[#F4F6FA] text-[#1F1F1F] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Heading */}
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700 mb-3">
            Client Feedback
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-[#091124] headline-balance">
            What Clients Say About Working With Me.
          </h2>
        </div>

        {/* Google Business Profile Summary Header Card */}
        <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xs">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2.5">
              <GoogleMark className="w-7 h-7 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#202124]">
                  Johnson Rotimi Digital Agency
                </p>
                <p className="text-xs text-[#5F6368]">
                  Google Reviews · Editable sample review templates ready for live client feedback
                </p>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

            <div className="flex items-center gap-2.5">
              <span className="font-display text-2xl font-bold text-[#202124] tabular-nums">
                5.0
              </span>
              <div className="flex items-center gap-0.5" aria-label="5.0 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-[#FBBC04] fill-[#FBBC04]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-xs text-[#5F6368] tabular-nums">
                ({testimonials.length} review slots)
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onEditTestimonials}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#1A73E8] hover:text-white bg-blue-50 hover:bg-[#1A73E8] border border-blue-200 hover:border-[#1A73E8] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Edit Google Reviews</span>
          </button>
        </div>

        {/* Google Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((item) => {
            const voted = Boolean(helpfulVotes[item.id]);
            const displayCount = item.helpfulCount + (voted ? 1 : 0);

            return (
              <article
                key={item.id}
                className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:border-slate-300 transition-colors"
              >
                <div>
                  {/* Reviewer Header Row (Authentic Google Review Structure) */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-10 h-10 rounded-full text-white flex items-center justify-center text-sm font-semibold shrink-0"
                        style={{ backgroundColor: item.avatarColor || '#1A73E8' }}
                        aria-hidden="true"
                      >
                        {item.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#202124] truncate">
                          {item.clientName}
                        </p>
                        <p className="text-xs text-[#5F6368] truncate">{item.reviewerMeta}</p>
                      </div>
                    </div>

                    <GoogleMark className="w-4 h-4 shrink-0 mt-0.5" />
                  </div>

                  {/* Gold Stars + Timestamp + Niche */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-[#5F6368]">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < item.rating
                              ? 'text-[#FBBC04] fill-[#FBBC04]'
                              : 'text-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span>{item.timeAgo}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#3C4043]">{item.serviceCategory}</span>
                  </div>

                  {/* Conversational Human Review Body */}
                  <p className="mt-3.5 text-sm text-[#202124] leading-relaxed">
                    {item.reviewText}
                  </p>
                </div>

                {/* Google Review Card Footer: Helpful Button + Honest Template Indicator */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => toggleHelpful(item.id)}
                    aria-pressed={voted}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-colors ${
                      voted
                        ? 'bg-blue-50 border-blue-200 text-[#1A73E8] font-medium'
                        : 'bg-white border-slate-200 text-[#5F6368] hover:bg-slate-50'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Helpful</span>
                    <span className="tabular-nums">({displayCount})</span>
                  </button>

                  <span className="text-[11px] text-[#70757A]">
                    {item.isSamplePlaceholder ? 'Sample review template' : 'Posted on Google'}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-display text-lg sm:text-xl font-semibold text-[#091124]">
            Ready to launch a store, channel, graphic suite, or funnel built to perform?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>Have a Project in Mind? Let&apos;s Talk</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
