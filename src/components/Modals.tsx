import { useEffect, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, ExternalLink, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import {
  AGENCY_BRAND,
  type ClientTestimonial,
  type PortfolioProject,
  type ServiceCategory,
} from '../data/agencyData';
import { ProjectVisual } from './ProjectVisual';

/* 1. Project Detail Lightbox Modal */
interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquireSimilar: (category: ServiceCategory) => void;
}

export function ProjectModal({ project, onClose, onInquireSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl border border-slate-800 bg-[#0B1120] overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-[#060914]/90 border border-slate-700 text-slate-200 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/9] w-full bg-[#060914] border-b border-slate-800">
          <ProjectVisual
            title={project.title}
            category={project.category}
            imageUrl={project.imageUrl}
            imageAlt={project.imageAlt}
            videoUrl={project.videoUrl}
            visualVariant={project.visualVariant}
            isModal
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
            <span className="text-blue-400 font-medium">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.clientType}</span>
            <span aria-hidden="true">·</span>
            <span>{project.timeline}</span>
          </div>

          <h3 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
            {project.title}
          </h3>

          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            {project.fullBrief}
          </p>

          {project.proofSummary && (
            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-300">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{project.proofSummary}</span>
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-slate-800/80">
            <p className="text-xs font-semibold text-white mb-3">Key Deliverables</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-800/80">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span>Open Live Link</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-xs text-slate-400">
                {project.isSamplePlaceholder
                  ? 'Editable sample proof — replace with client URL anytime.'
                  : 'Delivered client project'}
              </span>
            )}

            <button
              type="button"
              onClick={() => onInquireSimilar(project.category)}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
            >
              Start a Similar Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. Founder Dossier Modal ("More About Me") */
interface FounderDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartProject: () => void;
}

export function FounderDossierModal({
  isOpen,
  onClose,
  onStartProject,
}: FounderDossierModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="founder-dossier-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8 shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close founder profile"
          className="absolute top-5 right-5 w-10 h-10 rounded-lg bg-[#060914] border border-slate-800 text-slate-200 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-medium text-blue-400 mb-2">Agency Founder Profile</p>
        <h3 id="founder-dossier-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
          {AGENCY_BRAND.founder}
        </h3>
        <p className="mt-1 text-sm text-slate-400">{AGENCY_BRAND.positioning}</p>

        <div className="mt-6 space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
          <p>
            Johnson Rotimi founded {AGENCY_BRAND.agencyName} to unite five complementary growth pillars under one studio: conversion-engineered Shopify &amp; dropshipping storefronts, automated faceless YouTube channels, AI video production, cohesive graphics design, and email marketing sales funnels.
          </p>
          <p>
            Instead of stitching together disconnected freelancers, every engagement is built as an integrated system—from brand identity and storefront SEO to video ad hooks and automated email retention.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800/80">
          <div className="rounded-xl border border-slate-800 bg-[#060914] p-4">
            <p className="text-xs font-mono text-blue-400 mb-1">01 · COMMERCE</p>
            <p className="text-sm font-semibold text-white">Shopify &amp; SEO</p>
            <p className="mt-1 text-xs text-slate-400">
              Store design, dropshipping workflows, product SEO, and conversion UX.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#060914] p-4">
            <p className="text-xs font-mono text-blue-400 mb-1">02 · MEDIA &amp; DESIGN</p>
            <p className="text-sm font-semibold text-white">YouTube, AI &amp; Graphics</p>
            <p className="mt-1 text-xs text-slate-400">
              Faceless channels, AI commercials, logos, packaging, and thumbnails.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#060914] p-4">
            <p className="text-xs font-mono text-blue-400 mb-1">03 · RETENTION</p>
            <p className="text-sm font-semibold text-white">Email &amp; Funnels</p>
            <p className="mt-1 text-xs text-slate-400">
              Klaviyo lifecycle flows, abandoned cart recovery, and sales funnels.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <a
              href={AGENCY_BRAND.verifiedProfiles.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white underline-offset-4 hover:underline"
            >
              YouTube Channel
            </a>
            <a
              href={AGENCY_BRAND.verifiedProfiles.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white underline-offset-4 hover:underline"
            >
              Order on Fiverr
            </a>
            <a
              href={AGENCY_BRAND.verifiedProfiles.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white underline-offset-4 hover:underline"
            >
              Hire on Upwork
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartProject();
              }}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Showcase Editor Modal (Editable Portfolio & Google Reviews) */
interface ShowcaseEditorModalProps {
  isOpen: boolean;
  initialTab: 'portfolio' | 'testimonials';
  projects: PortfolioProject[];
  testimonials: ClientTestimonial[];
  onClose: () => void;
  onSaveProjects: (next: PortfolioProject[]) => void;
  onSaveTestimonials: (next: ClientTestimonial[]) => void;
  onResetDefaults: () => void;
}

export function ShowcaseEditorModal({
  isOpen,
  initialTab,
  projects,
  testimonials,
  onClose,
  onSaveProjects,
  onSaveTestimonials,
  onResetDefaults,
}: ShowcaseEditorModalProps) {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'testimonials'>(initialTab);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ServiceCategory>('Shopify & Dropshipping');
  const [newDescription, setNewDescription] = useState('');
  const [newProofSummary, setNewProofSummary] = useState('');
  const [newClientType, setNewClientType] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newLiveUrl, setNewLiveUrl] = useState('');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleAddProject(e: FormEvent) {
    e.preventDefault();
    if (!newTitle.trim() || !newDescription.trim()) return;

    const item: PortfolioProject = {
      id: `proj-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      shortDescription: newDescription.trim(),
      fullBrief: newDescription.trim(),
      deliverables: ['Custom Strategy', 'Production & Implementation', 'Quality Assurance'],
      proofSummary: newProofSummary.trim() || 'Delivered Client Result',
      clientType: newClientType.trim() || 'Client Project',
      timeline: 'Delivered',
      imageUrl: newImageUrl.trim() || undefined,
      videoUrl: newVideoUrl.trim() || undefined,
      liveUrl: newLiveUrl.trim() || undefined,
      isSamplePlaceholder: false,
    };

    onSaveProjects([item, ...projects]);
    setNewTitle('');
    setNewDescription('');
    setNewProofSummary('');
    setNewClientType('');
    setNewImageUrl('');
    setNewVideoUrl('');
    setNewLiveUrl('');
  }

  function handleUpdateTestimonial(
    id: string,
    field: keyof ClientTestimonial,
    value: string | number | boolean
  ) {
    const updated = testimonials.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    onSaveTestimonials(updated);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="showcase-editor-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl border border-slate-800 bg-[#0B1120] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between gap-4">
          <div>
            <h3 id="showcase-editor-title" className="font-display text-xl font-bold text-white">
              Manage Showcase &amp; Google Reviews
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Changes save automatically in your browser so you can replace samples with live client work and Google reviews.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="w-9 h-9 rounded-lg bg-[#060914] border border-slate-800 text-slate-200 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Editor Tabs */}
        <div className="px-5 sm:px-6 pt-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 p-1 rounded-lg bg-[#060914] border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('portfolio')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
                activeTab === 'portfolio' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              Portfolio &amp; Proof ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('testimonials')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
                activeTab === 'testimonials'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Google Reviews ({testimonials.length})
            </button>
          </div>

          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-slate-800 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset to Defaults</span>
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === 'portfolio' ? (
            <>
              <form
                onSubmit={handleAddProject}
                className="rounded-xl border border-slate-800 bg-[#060914] p-4 sm:p-5 space-y-3.5"
              >
                <p className="text-xs font-semibold text-white">Add New Project / Niche Proof</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Project title"
                    className="px-3.5 py-2.5 text-xs text-white placeholder-slate-500 bg-[#0B1120] border border-slate-800 rounded-lg"
                  />
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ServiceCategory)}
                    className="px-3.5 py-2.5 text-xs text-white bg-[#0B1120] border border-slate-800 rounded-lg"
                  >
                    <option value="Shopify & Dropshipping">Shopify &amp; Dropshipping</option>
                    <option value="YouTube Automation">YouTube Automation</option>
                    <option value="AI Video & Ads">AI Video &amp; Ads</option>
                    <option value="Graphics Design">Graphics Design</option>
                    <option value="Email & Funnels">Email &amp; Funnels</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newClientType}
                    onChange={(e) => setNewClientType(e.target.value)}
                    placeholder="Client / industry"
                    className="px-3.5 py-2.5 text-xs text-white placeholder-slate-500 bg-[#0B1120] border border-slate-800 rounded-lg"
                  />
                  <input
                    type="text"
                    value={newProofSummary}
                    onChange={(e) => setNewProofSummary(e.target.value)}
                    placeholder="Proof summary (e.g. 95 Mobile Speed · +32% CVR)"
                    className="px-3.5 py-2.5 text-xs text-white placeholder-slate-500 bg-[#0B1120] border border-slate-800 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Thumbnail image URL (optional)"
                    className="px-3.5 py-2.5 text-xs text-white placeholder-slate-500 bg-[#0B1120] border border-slate-800 rounded-lg"
                  />
                  <input
                    type="text"
                    value={newVideoUrl}
                    onChange={(e) => setNewVideoUrl(e.target.value)}
                    placeholder="Video MP4 URL (optional)"
                    className="px-3.5 py-2.5 text-xs text-white placeholder-slate-500 bg-[#0B1120] border border-slate-800 rounded-lg"
                  />
                </div>
                <input
                  type="url"
                  value={newLiveUrl}
                  onChange={(e) => setNewLiveUrl(e.target.value)}
                  placeholder="Live project URL (optional)"
                  className="w-full px-3.5 py-2.5 text-xs text-white placeholder-slate-500 bg-[#0B1120] border border-slate-800 rounded-lg"
                />
                <textarea
                  rows={2}
                  required
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Short project description and deliverables..."
                  className="w-full px-3.5 py-2.5 text-xs text-white placeholder-slate-500 bg-[#0B1120] border border-slate-800 rounded-lg"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Project</span>
                </button>
              </form>

              <div className="space-y-3">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-xl border border-slate-800 bg-[#060914] p-4 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0 flex-1 space-y-2">
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) =>
                          onSaveProjects(
                            projects.map((p) =>
                              p.id === proj.id ? { ...p, title: e.target.value } : p
                            )
                          )
                        }
                        aria-label="Project title"
                        className="w-full px-3 py-1.5 text-sm font-semibold text-white bg-[#0B1120] border border-slate-800 rounded-lg"
                      />
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span>{proj.category}</span>
                        <span aria-hidden="true">·</span>
                        <label className="inline-flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={proj.isSamplePlaceholder}
                            onChange={(e) =>
                              onSaveProjects(
                                projects.map((p) =>
                                  p.id === proj.id
                                    ? { ...p, isSamplePlaceholder: e.target.checked }
                                    : p
                                )
                              )
                            }
                            className="accent-blue-600"
                          />
                          <span>Mark as sample concept</span>
                        </label>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSaveProjects(projects.filter((p) => p.id !== proj.id))}
                      aria-label={`Remove ${proj.title}`}
                      className="p-2 text-slate-400 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="rounded-xl border border-slate-800 bg-[#060914] p-4 space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={t.clientName}
                      onChange={(e) => handleUpdateTestimonial(t.id, 'clientName', e.target.value)}
                      placeholder="Reviewer name"
                      className="px-3 py-2 text-xs text-white bg-[#0B1120] border border-slate-800 rounded-lg"
                    />
                    <input
                      type="text"
                      value={t.reviewerMeta}
                      onChange={(e) => handleUpdateTestimonial(t.id, 'reviewerMeta', e.target.value)}
                      placeholder="e.g. Local Guide · 14 reviews"
                      className="px-3 py-2 text-xs text-white bg-[#0B1120] border border-slate-800 rounded-lg"
                    />
                    <input
                      type="text"
                      value={t.timeAgo}
                      onChange={(e) => handleUpdateTestimonial(t.id, 'timeAgo', e.target.value)}
                      placeholder="e.g. 2 weeks ago"
                      className="px-3 py-2 text-xs text-white bg-[#0B1120] border border-slate-800 rounded-lg"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={t.reviewText}
                    onChange={(e) => handleUpdateTestimonial(t.id, 'reviewText', e.target.value)}
                    className="w-full px-3 py-2 text-xs text-slate-200 bg-[#0B1120] border border-slate-800 rounded-lg"
                  />
                  <label className="inline-flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={t.isSamplePlaceholder}
                      onChange={(e) =>
                        handleUpdateTestimonial(t.id, 'isSamplePlaceholder', e.target.checked)
                      }
                      className="accent-blue-600"
                    />
                    <span>Show &ldquo;Sample review template&rdquo; footer label</span>
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
