import { Award, Compass, Cpu, Layers, MessageSquare, Target } from 'lucide-react';
import { PROCESS_STEPS, WHY_WORK_ITEMS, type WhyWorkItem } from '../data/agencyData';

function PillarIcon({ iconKey }: { iconKey: WhyWorkItem['iconKey'] }) {
  const iconClass = 'w-5 h-5 text-blue-400';
  switch (iconKey) {
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'message':
      return <MessageSquare className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'target':
      return <Target className={iconClass} aria-hidden="true" />;
  }
}

export function WhyAndProcessSection() {
  return (
    <>
      {/* Why Work With Me */}
      <section
        id="why-me"
        className="py-20 lg:py-28 bg-[#070D1D] text-white border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-400 mb-3">
                Why Work With Me?
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.1] tracking-tight text-white headline-balance">
                More Than Services. Real Digital Solutions.
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Built around creative discipline, modern AI production velocity, and clear business outcomes.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-white/10">
              {WHY_WORK_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="p-7 sm:p-8 border-r border-b border-white/10 bg-[#070D1D] hover:bg-[#0B1328] transition-colors duration-150"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/25 flex items-center justify-center mb-5">
                    <PillarIcon iconKey={item.iconKey} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* My Work Process */}
      <section
        id="process"
        className="py-20 lg:py-28 bg-[#F8FAFC] text-[#091124] border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700 mb-3">
                My Work Process
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-[#091124] headline-balance">
                Four Structured Phases From Discovery to Launch.
              </h2>
            </div>
            <p className="max-w-sm text-sm sm:text-base text-slate-600 leading-relaxed">
              Predictable milestones and transparent communication across every stage of production.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 pt-2">
            {PROCESS_STEPS.map((step) => (
              <div key={step.stepNumber} className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                    {step.stepNumber}
                  </span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#091124]">{step.title}</h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
