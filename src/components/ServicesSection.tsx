import { ArrowRight, Check } from 'lucide-react';
import { CORE_SERVICES, type ServiceCategory } from '../data/agencyData';

interface ServicesSectionProps {
  onSelectServiceCategory: (category: ServiceCategory) => void;
}

export function ServicesSection({ onSelectServiceCategory }: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F8FAFC] text-[#091124] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700 mb-3">
              My Core Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-[#091124] headline-balance">
              Specialized Creative &amp; Technical Pillars Built for Brand Growth.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-600 leading-relaxed">
            Three focused agency practices covering storefronts, scalable YouTube channels, and AI-powered video advertising.
          </p>
        </div>

        {/* Alternating Asymmetric Editorial Service Rows (Replaces Cliché 3-Column Card Triad) */}
        <div className="divide-y divide-slate-200">
          {CORE_SERVICES.map((service, index) => {
            const imageOnRight = index % 2 === 1;
            return (
              <article
                key={service.id}
                className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-5 ${
                    imageOnRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#091124]">
                    <img
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    imageOnRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-xs font-medium text-slate-500 mb-3">
                    <span className="font-mono text-blue-700 font-semibold tabular-nums">
                      {service.number}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span className="uppercase tracking-[0.08em] text-[#091124] font-semibold">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#091124] headline-balance">
                    {service.headline}
                  </h3>

                  <p className="mt-3.5 text-base text-slate-700 leading-relaxed max-w-2xl">
                    {service.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-slate-200/90">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500 mb-3.5">
                      Services include
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check
                            className="w-4 h-4 text-blue-700 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onSelectServiceCategory(service.targetFilter)}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
