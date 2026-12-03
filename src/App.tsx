/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  DEFAULT_PORTFOLIO_PROJECTS,
  DEFAULT_TESTIMONIALS,
  type ClientTestimonial,
  type PortfolioProject,
  type ServiceCategory,
} from './data/agencyData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection, type PortfolioFilter } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyAndProcessSection } from './components/WhyAndProcessSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import {
  FounderDossierModal,
  ProjectModal,
  ShowcaseEditorModal,
} from './components/Modals';

const STORAGE_PROJECTS_KEY = 'jr_agency_portfolio_v4';
const STORAGE_TESTIMONIALS_KEY = 'jr_agency_testimonials_v2';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [projects, setProjects] = useState<PortfolioProject[]>(() =>
    loadStored(STORAGE_PROJECTS_KEY, DEFAULT_PORTFOLIO_PROJECTS)
  );
  const [testimonials, setTestimonials] = useState<ClientTestimonial[]>(() =>
    loadStored(STORAGE_TESTIMONIALS_KEY, DEFAULT_TESTIMONIALS)
  );

  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('All Projects');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [editorState, setEditorState] = useState<{
    open: boolean;
    tab: 'portfolio' | 'testimonials';
  }>({ open: false, tab: 'portfolio' });
  const [preselectedService, setPreselectedService] = useState(
    'Shopify Store Design, SEO & Dropshipping'
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TESTIMONIALS_KEY, JSON.stringify(testimonials));
    } catch {
      // Ignore storage quota errors
    }
  }, [testimonials]);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleSelectServiceCategory(category: ServiceCategory) {
    setActiveFilter(category);
    scrollToSection('portfolio');
  }

  function handleInquireSimilar(category: ServiceCategory) {
    const map: Record<ServiceCategory, string> = {
      'Shopify & Dropshipping': 'Shopify Store Design, SEO & Dropshipping',
      'YouTube Automation': 'Faceless YouTube Automation',
      'AI Video & Ads': 'AI Video Production & Creative Advertising',
      'Graphics Design': 'Graphics Design & Brand Identity',
      'Email & Funnels': 'Email Marketing & Sales Funnels',
    };
    setPreselectedService(map[category]);
    setSelectedProject(null);
    scrollToSection('contact');
  }

  function handleResetDefaults() {
    setProjects(DEFAULT_PORTFOLIO_PROJECTS);
    setTestimonials(DEFAULT_TESTIMONIALS);
    try {
      localStorage.removeItem(STORAGE_PROJECTS_KEY);
      localStorage.removeItem(STORAGE_TESTIMONIALS_KEY);
    } catch {
      // Ignore
    }
  }

  return (
    <div className="min-h-screen bg-[#040710] text-slate-50 flex flex-col">
      <Navbar onNavigateContact={() => scrollToSection('contact')} />

      <main className="flex-1">
        <HeroSection />

        <AboutSection onOpenDossier={() => setDossierOpen(true)} />

        <ServicesSection onSelectServiceCategory={handleSelectServiceCategory} />

        <PortfolioSection
          projects={projects}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenEditor={() => setEditorState({ open: true, tab: 'portfolio' })}
        />

        <TestimonialsSection
          testimonials={testimonials}
          onEditTestimonials={() => setEditorState({ open: true, tab: 'testimonials' })}
        />

        <WhyAndProcessSection />

        <ContactAndFooter preselectedService={preselectedService} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireSimilar={handleInquireSimilar}
      />

      <FounderDossierModal
        isOpen={dossierOpen}
        onClose={() => setDossierOpen(false)}
        onStartProject={() => scrollToSection('contact')}
      />

      <ShowcaseEditorModal
        isOpen={editorState.open}
        initialTab={editorState.tab}
        projects={projects}
        testimonials={testimonials}
        onClose={() => setEditorState((prev) => ({ ...prev, open: false }))}
        onSaveProjects={setProjects}
        onSaveTestimonials={setTestimonials}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
