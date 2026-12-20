import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { BuildProcessSection } from '../components/BuildProcessSection';
import { SITE_CONFIG } from '../data/siteConfig';
import { QUALITY_PILLARS } from '../data/solutions';
import { DELIVERY_LIFECYCLE, COLLABORATION_GOVERNANCE } from '../data/approach';

export function ApproachPage() {
  return (
    <>
      <PageMeta
        title="Our Approach — Delivery Lifecycle & Collaboration"
        description="Complete nine-step engineering lifecycle, communication cadence, change-request policy, quality assurance practices, and collaboration models."
      />

      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#3156D8] mb-4">
            Our Approach · Delivery Methodology
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#191E26] max-w-3xl mb-6">
            How projects actually move from question to release.
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl">
            Beyond high-level principles, this page documents the day-to-day methodology—how
            requirements are captured, how changes are managed, what we expect from partners, and
            how quality is checked before launch.
          </p>
        </div>
      </section>

      {/* Interactive 5-stage visual overview (owned exclusively by /approach) */}
      <BuildProcessSection />

      {/* Complete 9-step engineering lifecycle table */}
      <section className="bg-white border-b border-[#DCE1E8] py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs text-[#3156D8] mb-3">Detailed Lifecycle</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#191E26]">
              Nine operational stages from discovery to maintenance.
            </h2>
          </div>

          <div className="border border-[#DCE1E8] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-[#DCE1E8] bg-[#F2F4F7] text-xs font-mono text-[#525D6D]">
                  <th className="py-3.5 px-5 font-medium">Step</th>
                  <th className="py-3.5 px-5 font-medium">Stage</th>
                  <th className="py-3.5 px-5 font-medium">What happens</th>
                  <th className="py-3.5 px-5 font-medium">Client input</th>
                  <th className="py-3.5 px-5 font-medium">Artifact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE1E8] text-sm">
                {DELIVERY_LIFECYCLE.map((row) => (
                  <tr key={row.step} className="align-top hover:bg-[#F2F4F7]/40 transition-colors">
                    <td className="py-4 px-5 font-mono text-xs text-[#3156D8] tabular-nums whitespace-nowrap">
                      {row.step} · {row.phase}
                    </td>
                    <td className="py-4 px-5 font-semibold text-[#191E26]">{row.title}</td>
                    <td className="py-4 px-5 text-[#525D6D] leading-relaxed">{row.whatHappens}</td>
                    <td className="py-4 px-5 text-[#525D6D] leading-relaxed">{row.clientInput}</td>
                    <td className="py-4 px-5 font-mono text-xs text-[#191E26]">{row.artifact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Collaboration governance */}
      <section className="bg-[#F2F4F7] border-b border-[#DCE1E8] py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#3156D8] mb-3">Working Relationship</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#191E26]">
              Communication, reviews, and change handling.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COLLABORATION_GOVERNANCE.map((item) => (
              <div key={item.title} className="bg-white border border-[#DCE1E8] p-7 sm:p-8">
                <h3 className="font-display text-xl font-semibold text-[#191E26] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#525D6D] leading-relaxed mb-4">{item.summary}</p>
                <ul className="space-y-2 text-sm text-[#191E26]">
                  {item.details.map((d) => (
                    <li key={d}>— {d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Quality Practices (owned exclusively by /approach) */}
      <section className="bg-white border-b border-[#DCE1E8] py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#3156D8] mb-3">Quality Assurance</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#191E26] mb-3">
              What makes software last.
            </h2>
            <p className="text-sm text-[#525D6D]">
              Baseline engineering habits we intend to apply across projects—without claiming
              external certifications that are not held.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {QUALITY_PILLARS.map((pillar) => (
              <div key={pillar.id} className="border border-[#DCE1E8] bg-[#F2F4F7]/30 p-7">
                <p className="font-mono text-xs text-[#3156D8] tabular-nums mb-2">
                  {pillar.number}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#191E26] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#525D6D] leading-relaxed mb-4">{pillar.summary}</p>
                <ul className="space-y-1.5 text-sm text-[#191E26]/90">
                  {pillar.practices.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="bg-[#F2F4F7] border-b border-[#DCE1E8] py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-[#3156D8] mb-3">Engagement Models</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#191E26] mb-3">
              Ways to work together.
            </h2>
            <p className="text-sm text-[#525D6D]">
              Final engagement format is confirmed against project scope and current availability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SITE_CONFIG.engagementModels.map((model) => (
              <div
                key={model.id}
                className="border border-[#DCE1E8] bg-white p-7 flex flex-col justify-between gap-5"
              >
                <div>
                  <p className="font-mono text-xs text-[#3156D8] tabular-nums mb-2">
                    Model {model.number}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#191E26] mb-2">
                    {model.title}
                  </h3>
                  <p className="text-sm text-[#525D6D] leading-relaxed mb-4">{model.summary}</p>
                  <dl className="space-y-2.5 text-xs sm:text-sm border-t border-[#DCE1E8] pt-4">
                    <div>
                      <dt className="font-mono text-[11px] text-[#525D6D]">When appropriate</dt>
                      <dd className="text-[#191E26] mt-0.5">{model.whenAppropriate}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] text-[#525D6D]">Scoping</dt>
                      <dd className="text-[#191E26] mt-0.5">{model.scoping}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] text-[#525D6D]">Collaboration</dt>
                      <dd className="text-[#191E26] mt-0.5">{model.collaboration}</dd>
                    </div>
                  </dl>
                </div>
                <div className="border-t border-[#DCE1E8] pt-4">
                  <p className="font-mono text-[11px] text-[#525D6D] mb-1.5">Deliverables</p>
                  <p className="text-xs text-[#191E26]">{model.deliverables.join(' · ')}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] transition-colors"
            >
              Discuss your requirements
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
