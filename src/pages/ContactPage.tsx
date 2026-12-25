import { useState, type FormEvent } from 'react';
import { Download, CheckCircle2, RotateCcw, Send, Loader2, CircleAlert } from 'lucide-react';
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

const PLATFORM_CHOICES = [
  'Web application',
  'Mobile app (iOS / Android)',
  'Admin console',
  'API / integration',
  'AI-assisted workflow',
];

// Matches backend validator: phone 7–30 chars
const PHONE_RE = /^[+\d][\d\s\-()]{6,}$/;

type FieldErrors = Partial<Record<keyof ProjectEnquiry, string>>;

interface BackendResponse {
  success?: boolean;
  id?: string;
  message?: string;
  errors?: string[] | Record<string, string>;
}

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

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [reference, setReference] = useState('');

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
    const nextErrors: FieldErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phone = form.phone.trim();
    if (!phone) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (!PHONE_RE.test(phone)) {
      nextErrors.phone = 'Please enter a valid phone number (min 7 digits).';
    }
    if (!form.requirements.trim() || form.requirements.trim().length < 20) {
      nextErrors.requirements = 'Please describe the main requirement (at least 20 characters).';
    }
    if (!form.consent) {
      nextErrors.consent = 'Please confirm you consent to submit this enquiry.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    // Build the message body. The backend stores `message` verbatim.
    const brief = [
      form.requirements.trim(),
      '',
      '— Project brief —',
      `Industry: ${form.industry}`,
      `Project Type: ${form.projectType}`,
      `Project Stage: ${form.projectStage}`,
      `Platforms: ${form.platforms.join(', ') || '—'}`,
      `Timeline: ${form.timeline}`,
      `Budget: ${form.budget}`,
      form.additionalInfo.trim() ? `\nAdditional context:\n${form.additionalInfo.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const payload = {
      websiteSource: SITE_CONFIG.api.websiteSource,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      subject: 'sales',
      message: brief,
      company: form.company.trim(),
      budget: form.budget,
      metadata: {
        industry: form.industry,
        projectType: form.projectType,
        projectStage: form.projectStage,
        platforms: form.platforms,
        timeline: form.timeline,
        budget: form.budget,
        additionalInfo: form.additionalInfo.trim(),
        company: form.company.trim(),
        consent: form.consent,
        source: 'contact-form',
        page: window.location.pathname,
        source_url: window.location.href,
        referrer: document.referrer || '',
        site_name: SITE_CONFIG.brandName,
        sent_at: new Date().toISOString(),
      },
      referrer: document.referrer || '',
    };

    setSubmitting(true);
    try {
      const res = await fetch(SITE_CONFIG.api.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      let body: BackendResponse | null = null;
      try {
        body = (await res.json()) as BackendResponse;
      } catch {
        // non-JSON response
      }

      if (!res.ok || body?.success !== true) {
        // Map backend validator errors to form fields
        if (body?.errors) {
          const mapped: FieldErrors = {};
          if (Array.isArray(body.errors)) {
            for (const msg of body.errors) {
              const field = msg.match(/^(websiteSource|name|email|phone|message|company)\b/)?.[1];
              if (field === 'name') mapped.name = msg;
              else if (field === 'message') mapped.requirements = msg;
              else if (field === 'phone') mapped.phone = msg;
              else if (field === 'email') mapped.email = msg;
              else if (field === 'company') mapped.company = msg;
            }
          } else {
            Object.assign(mapped, body.errors);
          }
          if (Object.keys(mapped).length > 0) setErrors(mapped);
        }
        setSubmitError(
          body?.message ||
            (res.status === 429
              ? 'Too many submissions from this connection. Please wait a few minutes or email us directly.'
              : `We could not submit your enquiry (${res.status}). Please try again or email ${SITE_CONFIG.emailPlaceholder}.`),
        );
        return;
      }

      // Success — save id as reference, show confirmation
      setReference(body.id || `ENQ-${Date.now().toString(36).toUpperCase()}`);
      try {
        localStorage.setItem(
          'tpw_project_brief_last_staged',
          JSON.stringify({ ...form, stagedAt: new Date().toISOString() }),
        );
      } catch {
        // ignore
      }
      setSubmitted(true);
    } catch (err) {
      console.error('[contact]', err);
      setSubmitError('Could not reach the server. Check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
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
*Generated locally from ${SITE_CONFIG.brandName} website.*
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
    setSubmitError('');
    setReference('');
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
            Let's define what needs to be built.
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl">
            Fill out the structured questionnaire below to organize your requirements. You can save
            your draft automatically in this browser and download it as Markdown or JSON.
          </p>
        </div>
      </section>

      <section className="bg-[#F2F4F7] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact details */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#DCE1E8] p-7 space-y-4">
              <h2 className="font-mono text-xs text-[#525D6D]">Company details</h2>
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
              <p className="font-mono text-xs text-[#C6F36B]">Privacy notice</p>
              <p className="text-sm text-[#F2F4F7] leading-relaxed">
                Your project brief is sent securely to {SITE_CONFIG.brandName} and stored to
                respond to your enquiry. We never share your details with third parties.
              </p>
              <p className="text-xs text-[#AEB6C2] leading-relaxed">
                You can also download a local copy of your brief as Markdown or JSON for your
                records.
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

          {/* Main questionnaire */}
          <div className="lg:col-span-8 bg-white border border-[#DCE1E8] p-7 sm:p-10">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#3156D8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#191E26] mb-2">
                      Project brief received
                    </h2>
                    <p className="text-sm text-[#525D6D] leading-relaxed">
                      Thank you, <strong className="text-[#191E26]">{form.name}</strong>. Your
                      project brief regarding{' '}
                      <strong className="text-[#191E26]">{form.projectType}</strong> has been
                      recorded with reference{' '}
                      <strong className="text-[#191E26] tabular-nums">{reference}</strong>. Our
                      team will respond within one business day.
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
                      Phone *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                      required
                    />
                    {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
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
                      I consent to {SITE_CONFIG.brandName} processing these details to respond to
                      this enquiry.
                    </span>
                  </label>
                  {errors.consent && <p className="text-xs text-red-700 mt-1.5">{errors.consent}</p>}
                </div>

                {submitError && (
                  <div role="alert" className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 text-xs text-red-800">
                    <CircleAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        Send Project Brief
                      </>
                    )}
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