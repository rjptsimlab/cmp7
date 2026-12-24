import { useState, type FormEvent } from 'react';
import { Download, CheckCircle2, RotateCcw } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SITE_CONFIG } from '../data/siteConfig';

interface ProjectEnquiry {
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  projectType: string;
  projectStage: string;
  platforms: string[];
  requirements: string;
  timeline: string;
  budget: string;
  additionalInfo: string;
  consent: boolean;
}

const INITIAL_FORM: ProjectEnquiry = {
  name: '',
  email: '',
  phone: '',
  company: '',
  industry: 'Professional & Enterprise',
  projectType: 'Custom Software Engineering',
  projectStage: 'Early idea / problem framing',
  platforms: ['Web application'],
  requirements: '',
  timeline: 'Flexible / exploring scope',
  budget: 'To be discussed after scoping',
  additionalInfo: '',
  consent: false,
};

const PLATFORM_CHOICES = ['Web application', 'Mobile app (iOS / Android)', 'Admin console', 'API / integration', 'AI-assisted workflow'];

function downloadFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function ContactPage() {
  const [form, setForm] = useState<ProjectEnquiry>(() => {
    try {
      const saved = localStorage.getItem('tpw_project_brief_draft');
      if (saved) return { ...INITIAL_FORM, ...JSON.parse(saved) };
    } catch {
      // ignore storage errors
    }
    return INITIAL_FORM;
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ProjectEnquiry, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = <K extends keyof ProjectEnquiry>(key: K, value: ProjectEnquiry[K]) => {
    const next = { ...form, [key]: value };
    setForm(next);
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    try {
      localStorage.setItem('tpw_project_brief_draft', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const togglePlatform = (label: string) => {
    const next = form.platforms.includes(label)
      ? form.platforms.filter((p) => p !== label)
      : [...form.platforms, label];
    updateField('platforms', next);
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ProjectEnquiry, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.requirements.trim() || form.requirements.trim().length < 20) {
      nextErrors.requirements = 'Please describe the main requirement (at least 20 characters).';
    }
    if (!form.consent) {
      nextErrors.consent = 'Please confirm you understand this brief is saved locally for now.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      localStorage.setItem(
        'tpw_project_brief_last_staged',
        JSON.stringify({ ...form, stagedAt: new Date().toISOString() })
      );
    } catch {
      // ignore
    }
    setSubmitted(true);
  };

  const handleDownloadMarkdown = () => {
    const md = `# Project Brief — ${form.company || form.name || 'Draft'}

- **Prepared by:** ${form.name || '—'}
- **Email:** ${form.email || '—'}
- **Phone:** ${form.phone || '—'}
- **Company:** ${form.company || '—'}
- **Industry:** ${form.industry}
- **Project type:** ${form.projectType}
- **Project stage:** ${form.projectStage}
- **Target platforms:** ${form.platforms.join(', ') || '—'}
- **Expected timeline:** ${form.timeline}
- **Budget range:** ${form.budget}

## Main requirements
${form.requirements || '—'}

## Additional information
${form.additionalInfo || '—'}

---
*Generated locally from Oltrexia Software Labs website. Connect a backend or email service before production delivery.*
`;
    downloadFile('project-brief.md', md, 'text/markdown;charset=utf-8');
  };

  const handleDownloadJson = () => {
    downloadFile('project-brief.json', JSON.stringify(form, null, 2), 'application/json');
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
    try {
      localStorage.removeItem('tpw_project_brief_draft');
    } catch {
      // ignore
    }
  };

  return (
    <>
      <PageMeta
        title="Contact & Project Discussion"
        description="Define what needs to be built. Use our structured project brief form and download your outline for discussion."
      />

      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#3156D8] mb-4">Project Discussion</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#191E26] max-w-3xl mb-6">
            Let’s define what needs to be built.
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl">
            Fill out the structured questionnaire below to organize your requirements. You can save
            your draft automatically in this browser and download it as Markdown or JSON.
          </p>
        </div>
      </section>

      <section className="bg-[#F2F4F7] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact details & integration honesty notice */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#DCE1E8] p-7 space-y-4">
              <h2 className="font-mono text-xs text-[#525D6D]">Company details (editable)</h2>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-mono text-[11px] text-[#525D6D]">Origin</p>
                  <p className="text-[#191E26] font-medium">{SITE_CONFIG.origin}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#525D6D]">Office address</p>
                  <p className="text-[#191E26]">{SITE_CONFIG.addressPlaceholder}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#525D6D]">Official email</p>
                  <p className="text-[#191E26]">{SITE_CONFIG.emailPlaceholder}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#525D6D]">Phone</p>
                  <p className="text-[#191E26]">{SITE_CONFIG.phonePlaceholder}</p>
                </div>
              </div>
            </div>

            <div className="bg-[#191E26] text-white p-7 space-y-3">
              <p className="font-mono text-xs text-[#C6F36B]">Delivery status notice</p>
              <p className="text-sm text-[#F2F4F7] leading-relaxed">
                This frontend build does not transmit emails or write to a live CRM yet. Validated
                briefs are stored locally in your browser and can be downloaded cleanly as files.
              </p>
              <p className="text-xs text-[#AEB6C2] leading-relaxed">
                Connect an API route, email provider, or database endpoint to enable live enquiry
                delivery.
              </p>
            </div>

            <div className="bg-white border border-[#DCE1E8] p-7 space-y-3">
              <p className="font-mono text-xs text-[#525D6D]">Export current draft</p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleDownloadMarkdown}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#DCE1E8] text-[#191E26] hover:border-[#191E26] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Download Brief (.md)
                </button>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#DCE1E8] text-[#191E26] hover:border-[#191E26] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Download Brief (.json)
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#525D6D] hover:text-[#191E26] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear saved draft
                </button>
              </div>
            </div>
          </aside>

          {/* Main structured questionnaire */}
          <div className="lg:col-span-8 bg-white border border-[#DCE1E8] p-7 sm:p-10">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#3156D8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#191E26] mb-2">
                      Project brief validated &amp; staged locally
                    </h2>
                    <p className="text-sm text-[#525D6D] leading-relaxed">
                      Your project brief passed validation and is saved in this browser. It has{' '}
                      <strong className="text-[#191E26]">not</strong> been sent over email yet
                      because backend email delivery is not configured in this preview. Download a
                      copy below to share directly.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleDownloadMarkdown}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Download Markdown Brief
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-3 border border-[#DCE1E8] text-sm font-medium text-[#191E26] hover:border-[#191E26] transition-colors cursor-pointer"
                  >
                    Edit brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="pb-4 border-b border-[#DCE1E8]">
                  <h2 className="font-display text-2xl font-semibold text-[#191E26]">
                    Structured Project Questionnaire
                  </h2>
                  <p className="text-xs font-mono text-[#525D6D] mt-1">
                    Draft auto-saves in browser local storage.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                      required
                    />
                    {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                      required
                    />
                    {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Company or organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => updateField('company', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="contact-industry" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Industry
                    </label>
                    <select
                      id="contact-industry"
                      value={form.industry}
                      onChange={(e) => updateField('industry', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                    >
                      <option>Education</option>
                      <option>Healthcare</option>
                      <option>Pharmaceutical</option>
                      <option>Manufacturing &amp; Industrial</option>
                      <option>Retail &amp; Commerce</option>
                      <option>Professional &amp; Enterprise</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-type" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Project type
                    </label>
                    <select
                      id="contact-type"
                      value={form.projectType}
                      onChange={(e) => updateField('projectType', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                    >
                      <option>Custom Software Engineering</option>
                      <option>Digital Product Development</option>
                      <option>Web Engineering</option>
                      <option>Mobile Engineering</option>
                      <option>AI &amp; Intelligent Automation</option>
                      <option>Interface &amp; Experience Design</option>
                      <option>Technical Consultation</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-stage" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Project stage
                    </label>
                    <select
                      id="contact-stage"
                      value={form.projectStage}
                      onChange={(e) => updateField('projectStage', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                    >
                      <option>Early idea / problem framing</option>
                      <option>Scoped requirements ready</option>
                      <option>Existing prototype or MVP</option>
                      <option>Modernizing existing software</option>
                      <option>Ongoing product support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <p className="block text-xs font-mono text-[#525D6D] mb-2">Target platforms</p>
                  <div className="flex flex-wrap gap-2">
                    {PLATFORM_CHOICES.map((choice) => {
                      const active = form.platforms.includes(choice);
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => togglePlatform(choice)}
                          aria-pressed={active}
                          className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#191E26] text-white border-[#191E26]'
                              : 'bg-white text-[#191E26] border-[#DCE1E8] hover:border-[#3156D8]'
                          }`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-requirements" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                    Main requirements &amp; problem to solve *
                  </label>
                  <textarea
                    id="contact-requirements"
                    rows={5}
                    value={form.requirements}
                    onChange={(e) => updateField('requirements', e.target.value)}
                    placeholder="Briefly describe the workflow, users, current friction, and desired outcome..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                    required
                  />
                  {errors.requirements && (
                    <p className="text-xs text-red-700 mt-1">{errors.requirements}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-timeline" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Expected timeline
                    </label>
                    <select
                      id="contact-timeline"
                      value={form.timeline}
                      onChange={(e) => updateField('timeline', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                    >
                      <option>Flexible / exploring scope</option>
                      <option>1–2 months (initial MVP / phase 1)</option>
                      <option>3–4 months</option>
                      <option>6+ months ongoing</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-budget" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Budget range
                    </label>
                    <select
                      id="contact-budget"
                      value={form.budget}
                      onChange={(e) => updateField('budget', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                    >
                      <option>To be discussed after scoping</option>
                      <option>Discovery / consultation phase</option>
                      <option>Focused project build</option>
                      <option>Multi-phase product partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-extra" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                    Additional context, links, or constraints
                  </label>
                  <textarea
                    id="contact-extra"
                    rows={3}
                    value={form.additionalInfo}
                    onChange={(e) => updateField('additionalInfo', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                  />
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => updateField('consent', e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#3156D8]"
                    />
                    <span className="text-xs text-[#525D6D] leading-relaxed">
                      I understand that this preview validates and saves my project brief locally
                      in my browser only, and does not transmit data to an external server until a
                      backend integration is configured.
                    </span>
                  </label>
                  {errors.consent && <p className="text-xs text-red-700 mt-1.5">{errors.consent}</p>}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] transition-colors cursor-pointer"
                  >
                    Validate &amp; Stage Brief
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadMarkdown}
                    className="px-5 py-3 border border-[#DCE1E8] text-sm font-medium text-[#191E26] hover:border-[#191E26] transition-colors cursor-pointer"
                  >
                    Download Draft (.md)
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
