import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { VisualAsset } from '../components/VisualAsset';
import { PuneContours } from '../components/PuneContours';
import { SITE_CONFIG } from '../data/siteConfig';
import { ABOUT_COMPANY_FAQS } from '../data/approach';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About — Identity, Story & Origin"
        description={`The story, culture, Pune origin, mission, values, editable founder fields, and general FAQs for ${SITE_CONFIG.brandName}.`}
      />

      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#3156D8] mb-4">About the Company</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#191E26] max-w-3xl mb-6">
            Built around the craft of making things work.
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl">
            {SITE_CONFIG.brandName} was conceived to bridge two disciplines that too often sit
            apart: careful product thinking and disciplined software engineering.
          </p>
        </div>
      </section>

      {/* Studio visual (owned exclusively by /about) & deeper Pune story */}
      <section className="relative bg-[#F2F4F7] border-b border-[#DCE1E8] overflow-hidden py-16 lg:py-24">
        <PuneContours className="absolute top-0 right-0 w-[620px] text-[#3156D8]/10" />
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 aspect-[16/9] border border-[#DCE1E8] overflow-hidden bg-white">
            <VisualAsset
              src={SITE_CONFIG.images.puneWorkshopStudio}
              alt="Minimalist architectural studio and drafting workspace in Pune"
              captionCode="Conceptual studio visual · Pune, Maharashtra"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs text-[#525D6D] tabular-nums">
              Origin · {SITE_CONFIG.coordinates}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#191E26]">
              Why the studio started in Pune.
            </h2>
            <p className="text-sm sm:text-base text-[#525D6D] leading-relaxed">
              Pune blends engineering education, industrial manufacturing, research labs, and
              modern software work. That grounded environment rewards practical utility over loud
              trends—an ethos that shapes how we write specifications, design screens, and engineer
              codebases.
            </p>
            <p className="text-sm text-[#525D6D] leading-relaxed">
              Replace this editable narrative in{' '}
              <span className="font-mono text-xs text-[#191E26]">src/pages/AboutPage.tsx</span>{' '}
              with your verified founding story once ready.
            </p>
            <div className="pt-4 border-t border-[#DCE1E8] space-y-1 text-xs font-mono text-[#525D6D]">
              <p>Legal entity: {SITE_CONFIG.legalNamePlaceholder}</p>
              <p>Address: {SITE_CONFIG.addressPlaceholder}</p>
              <p>Email: {SITE_CONFIG.emailPlaceholder}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Culture & Values */}
      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-14 border-b border-[#DCE1E8]">
            <div>
              <p className="font-mono text-xs text-[#3156D8] mb-3">Mission</p>
              <h2 className="font-display text-xl font-semibold text-[#191E26] mb-3">
                Turn complex operational and product ideas into calm, dependable software.
              </h2>
              <p className="text-sm text-[#525D6D] leading-relaxed">
                Pair thoughtful discovery with maintainable architecture so teams receive systems
                they can understand, operate, and grow.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#3156D8] mb-3">Long-term direction</p>
              <h2 className="font-display text-xl font-semibold text-[#191E26] mb-3">
                Grow into a trusted workshop for enduring digital products.
              </h2>
              <p className="text-sm text-[#525D6D] leading-relaxed">
                Ambition earned steadily through shipped software, clear writing, and honest
                technical trade-offs rather than inflated claims.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#3156D8] mb-3">Workshop culture &amp; values</p>
              <ul className="space-y-2.5 text-sm text-[#191E26]">
                <li>— Written clarity before long meetings</li>
                <li>— Evidence over assumption</li>
                <li>— Maintainability over clever shortcuts</li>
                <li>— Direct engineer-to-stakeholder communication</li>
                <li>— Calm, continuous improvement</li>
              </ul>
            </div>
          </div>

          {/* Founder editable placeholders */}
          <div className="pt-14 pb-14 border-b border-[#DCE1E8]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs text-[#525D6D] mb-2">
                  Leadership &amp; Founders · Editable Fields
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#191E26]">
                  Founder details awaiting confirmation
                </h2>
              </div>
              <p className="text-xs font-mono text-[#525D6D]">
                Update in src/data/siteConfig.ts
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SITE_CONFIG.founders.map((founder) => (
                <div
                  key={founder.id}
                  className="border border-[#DCE1E8] bg-[#F2F4F7]/50 p-7 space-y-3"
                >
                  <p className="font-mono text-[11px] text-[#3156D8]">{founder.note}</p>
                  <h3 className="font-display text-xl font-semibold text-[#191E26]">
                    {founder.name}
                  </h3>
                  <p className="text-sm font-medium text-[#525D6D]">{founder.role}</p>
                  <p className="text-sm text-[#525D6D] leading-relaxed pt-2 border-t border-[#DCE1E8]">
                    {founder.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* General Company FAQs (owned exclusively by /about) */}
          <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#3156D8] mb-2">General FAQs</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#191E26] mb-3">
                Common questions about the company.
              </h2>
              <p className="text-sm text-[#525D6D]">
                For technical questions about a specific capability, visit the corresponding page
                under Services.
              </p>
            </div>
            <div className="lg:col-span-8 divide-y divide-[#DCE1E8] border-y border-[#DCE1E8]">
              {ABOUT_COMPANY_FAQS.map((faq) => (
                <div key={faq.question} className="py-6">
                  <h3 className="font-display text-lg font-semibold text-[#191E26] mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#525D6D] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#191E26] text-white py-14">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-sm sm:text-base text-[#AEB6C2] max-w-xl">
            Interested in how projects are actually executed or curious about future roles?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/approach"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/25 text-white text-sm font-medium hover:border-white transition-colors"
            >
              Read our methodology
            </Link>
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] transition-colors"
            >
              View Careers
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
