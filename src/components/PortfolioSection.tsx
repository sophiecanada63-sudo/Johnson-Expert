import { ArrowUpRight, CheckCircle2, Pencil } from 'lucide-react';
import type { PortfolioProject, ServiceCategory } from '../data/agencyData';
import { ProjectVisual } from './ProjectVisual';

export type PortfolioFilter = 'All Projects' | ServiceCategory;

export const PORTFOLIO_FILTERS: PortfolioFilter[] = [
  'All Projects',
  'Shopify & Dropshipping',
  'YouTube Automation',
  'AI Video & Ads',
  'Graphics Design',
  'Email & Funnels',
];

interface PortfolioSectionProps {
  projects: PortfolioProject[];
  activeFilter: PortfolioFilter;
  onFilterChange: (filter: PortfolioFilter) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenEditor: () => void;
}

export function PortfolioSection({
  projects,
  activeFilter,
  onFilterChange,
  onSelectProject,
  onOpenEditor,
}: PortfolioSectionProps) {
  const filteredProjects =
    activeFilter === 'All Projects'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="portfolio"
      className="py-20 lg:py-28 bg-[#050812] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-400 mb-3">
              Selected Work &amp; Niche Proof
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-white headline-balance">
              Showcase &amp; Proof Across Every Digital Niche.
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Browse store samples, SEO &amp; dropshipping setups, YouTube retention proofs, AI commercials, graphics systems, and email/funnel architectures—all editable in place.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEditor}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Pencil className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
            <span>Manage Portfolio Entries</span>
          </button>
        </div>

        {/* Category Filter Tabs covering all 5 Agency Niches */}
        <div
          role="tablist"
          aria-label="Filter portfolio projects by service category"
          className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#0A1022] border border-white/10 mb-12"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(filter)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#090F20] p-12 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No projects listed under {activeFilter} yet.
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Use Manage Portfolio Entries to add a project to this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, index) => {
              const isLeadFeature = activeFilter === 'All Projects' && index === 0;
              return (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className={`group cursor-pointer flex flex-col rounded-2xl border border-white/10 bg-[#090F20] overflow-hidden hover:border-blue-500/40 transition-colors duration-200 ${
                    isLeadFeature ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`w-full overflow-hidden border-b border-white/10 bg-[#040710] ${
                      isLeadFeature ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectVisual
                      title={project.title}
                      category={project.category}
                      imageUrl={project.imageUrl}
                      imageAlt={project.imageAlt}
                      videoUrl={project.videoUrl}
                      visualVariant={project.visualVariant}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2.5">
                      <span className="text-blue-400 font-medium">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.timeline}</span>
                      {project.isSamplePlaceholder && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Sample Concept</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white headline-balance group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed flex-1">
                      {project.shortDescription}
                    </p>

                    {project.proofSummary && (
                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{project.proofSummary}</span>
                      </div>
                    )}

                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                      <span className="text-xs text-slate-400 truncate">{project.clientType}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>View Proof</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
