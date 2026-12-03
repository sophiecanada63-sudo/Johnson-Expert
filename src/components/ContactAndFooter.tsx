import { useState, useEffect, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
  ShoppingBag,
  Youtube,
} from 'lucide-react';
import { AGENCY_BRAND } from '../data/agencyData';

interface ContactAndFooterProps {
  preselectedService: string;
}

export function ContactAndFooter({ preselectedService }: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(
    preselectedService || 'Shopify Store Design, SEO & Dropshipping'
  );
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [referenceId, setReferenceId] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const whatsappHref = `https://wa.me/${AGENCY_BRAND.whatsappNumber}?text=${encodeURIComponent(
    AGENCY_BRAND.whatsappPrefill
  )}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDetails = details.trim();

    if (trimmedName.length < 2) {
      setStatus('error');
      setFeedback('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setFeedback('Please provide a valid email address.');
      return;
    }

    if (trimmedDetails.length < 10) {
      setStatus('error');
      setFeedback('Please include at least a short summary of your project goals.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          service,
          details: trimmedDetails,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        inquiryId?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not submit inquiry. Please try again.');
        return;
      }

      setStatus('success');
      setReferenceId(data.inquiryId || '');
      setFeedback(
        data.message ||
          `Thank you, ${trimmedName}. Your inquiry has been received by Johnson Rotimi Digital Agency.`
      );
      setName('');
      setEmail('');
      setDetails('');
    } catch {
      setStatus('error');
      setFeedback(
        'Network error submitting form. You can also reach out directly via Email or WhatsApp.'
      );
    }
  }

  return (
    <>
      <section
        id="contact"
        className="py-20 lg:py-28 bg-[#040710] text-white border-b border-white/10"
        style={{
          backgroundImage:
            'radial-gradient(50% 60% at 15% 20%, rgba(37, 99, 235, 0.12) 0%, rgba(4, 7, 16, 0) 70%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct Consultation Channels */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-400 mb-3">
                Let&apos;s Work Together
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-white headline-balance">
                Have an Idea? Let&apos;s Turn It Into Reality.
              </h2>
              <p className="mt-5 text-base text-slate-300 leading-relaxed">
                Whether you need a professional Shopify store, a faceless YouTube channel, or engaging AI-powered video advertisements, I&apos;m ready to help bring your vision to life.
              </p>

              <div className="mt-9 divide-y divide-white/10 border-t border-b border-white/10">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-4 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5 text-blue-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">WhatsApp Direct</p>
                      <p className="text-xs text-slate-400">Fast response for project inquiries</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={`mailto:${AGENCY_BRAND.contactEmail}?subject=${encodeURIComponent(
                    'Project Inquiry — Johnson Rotimi Digital Agency'
                  )}`}
                  className="group py-4 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-blue-400" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">Email Inquiry</p>
                      <p className="text-xs text-slate-400 truncate">{AGENCY_BRAND.contactEmail}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={AGENCY_BRAND.verifiedProfiles.fiverrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-4 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <ShoppingBag className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Order on Fiverr</p>
                      <p className="text-xs text-slate-400">
                        Secure gig ordering &amp; verified marketplace profile
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={AGENCY_BRAND.verifiedProfiles.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-4 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Hire on Upwork</p>
                      <p className="text-xs text-slate-400">
                        Verified Upwork freelancer &amp; contract milestones
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={AGENCY_BRAND.verifiedProfiles.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-4 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-rose-500/15 border border-rose-500/30 flex items-center justify-center shrink-0">
                      <Youtube className="w-5 h-5 text-rose-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">YouTube Channel</p>
                      <p className="text-xs text-slate-400">
                        Explore videos &amp; channel production work
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-rose-400 transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="mt-8">
                <p className="text-xs font-medium text-slate-400 mb-3">
                  Verified Platforms &amp; Channels
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  {AGENCY_BRAND.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-slate-300 hover:text-white underline-offset-4 hover:underline transition-colors"
                    >
                      {social.handle}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Validated Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-[#090F20] p-6 sm:p-8 lg:p-10">
                {status === 'success' ? (
                  <div className="py-10 text-center">
                    <div className="w-12 h-12 rounded-full bg-blue-600/15 border border-blue-500/30 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6 text-blue-400" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Project Inquiry Received
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      {feedback}
                    </p>
                    {referenceId && (
                      <p className="mt-3 font-mono text-xs text-slate-400 tabular-nums">
                        Reference ID: {referenceId}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-6 inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-medium text-slate-300 mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-4 py-3 text-sm text-white placeholder-slate-500 bg-[#040710] border border-white/12 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs font-medium text-slate-300 mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full px-4 py-3 text-sm text-white placeholder-slate-500 bg-[#040710] border border-white/12 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-xs font-medium text-slate-300 mb-2"
                      >
                        Service Required
                      </label>
                      <select
                        id="inquiry-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3 text-sm text-white bg-[#040710] border border-white/12 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                      >
                        <option value="Shopify Store Design, SEO & Dropshipping">
                          Shopify Store Design, SEO &amp; Dropshipping
                        </option>
                        <option value="Faceless YouTube Automation">
                          Faceless YouTube Automation
                        </option>
                        <option value="AI Video Production & Creative Advertising">
                          AI Video Production &amp; Creative Advertising
                        </option>
                        <option value="Graphics Design & Brand Identity">
                          Graphics Design &amp; Brand Identity
                        </option>
                        <option value="Email Marketing & Sales Funnels">
                          Email Marketing &amp; Sales Funnels
                        </option>
                        <option value="Full Digital Brand Package">
                          Full Digital Brand Package
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-details"
                        className="block text-xs font-medium text-slate-300 mb-2"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="inquiry-details"
                        required
                        rows={5}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Share your brand goals, timeline, and what you are looking to build..."
                        className="w-full px-4 py-3 text-sm text-white placeholder-slate-500 bg-[#040710] border border-white/12 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-y"
                      />
                    </div>

                    {status === 'error' && feedback && (
                      <p role="alert" className="text-xs font-medium text-rose-400">
                        {feedback}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-60 rounded-lg transition-colors duration-150"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {status === 'submitting' ? 'Sending Inquiry...' : 'Submit Project Inquiry'}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#03050C] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <p className="font-display text-xl font-bold text-white">{AGENCY_BRAND.founder}</p>
              <p className="mt-1.5 text-sm text-slate-300">
                Shopify &amp; Dropshipping Expert | YouTube Automation | AI Video | Graphics Design | Email &amp; Funnels.
              </p>
              <p className="mt-4 text-xs text-slate-400">{AGENCY_BRAND.tagline}</p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-white mb-3">Navigation</p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-white transition-colors">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-white transition-colors">
                    Process
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-white mb-3">Services &amp; Channels</p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Shopify Design, SEO &amp; Dropshipping
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Faceless YouTube Automation
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    AI Video Production &amp; Ads
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Graphics Design &amp; Brand Identity
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Email Marketing &amp; Sales Funnels
                  </a>
                </li>
                <li className="pt-2 flex flex-wrap gap-4">
                  {AGENCY_BRAND.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.handle}
                      className="text-xs text-slate-300 hover:text-white transition-colors"
                    >
                      {social.handle}
                    </a>
                  ))}
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} {AGENCY_BRAND.agencyName}. All rights reserved.</p>
            <p>{AGENCY_BRAND.contactEmail}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
