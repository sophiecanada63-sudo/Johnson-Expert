import { ArrowRight, Pencil, Quote, Star } from 'lucide-react';
import type { ClientTestimonial } from '../data/agencyData';

interface TestimonialsSectionProps {
  testimonials: ClientTestimonial[];
  onEditTestimonials: () => void;
}

export function TestimonialsSection({
  testimonials,
  onEditTestimonials,
}: TestimonialsSectionProps) {
  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-white text-[#091124] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700 mb-3">
              Client Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-[#091124] headline-balance">
              What Clients Say About Working With Me.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Editable sample review placeholders for Shopify Store Design, Faceless YouTube Video Production, and AI Video Advertisements—designed to be replaced directly with verified client testimonials.
            </p>
          </div>

          <button
            type="button"
            onClick={onEditTestimonials}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#091124] hover:text-blue-700 bg-slate-50 hover:bg-blue-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Pencil className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
            <span>Edit Testimonial Slots</span>
          </button>
        </div>

        {/* Hairline Architectural 3-Column Quote Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 border-b border-slate-200">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="py-10 lg:py-12 lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < item.rating ? 'text-blue-600 fill-blue-600' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    {item.isSamplePlaceholder ? 'Editable Sample' : 'Verified Client'}
                  </span>
                </div>

                <Quote className="w-6 h-6 text-blue-600/35 mb-3" aria-hidden="true" />

                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-blue-700 mb-3">
                  {item.serviceCategory}
                </p>

                <blockquote className="text-base text-slate-700 leading-relaxed">
                  {item.reviewText}
                </blockquote>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/80 flex items-center gap-3.5">
                <div
                  className="w-11 h-11 rounded-full bg-[#091124] text-white flex items-center justify-center font-display text-sm font-semibold shrink-0"
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#091124] truncate">{item.clientName}</p>
                  <p className="text-xs text-slate-500 truncate">{item.clientRole}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-display text-lg sm:text-xl font-semibold text-[#091124]">
            Ready to launch a store, channel, or campaign built to perform?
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
