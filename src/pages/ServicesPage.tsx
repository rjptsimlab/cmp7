import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SERVICES } from '../data/services';
import { TECH_STACK } from '../data/solutions';

const TECH_CATEGORIES = [
  'All',
  'Frontend',
  'Backend',
  'Mobile',
  'Databases',
  'AI',
  'Infrastructure',
  'Design',
] as const;

export function ServicesPage() {
  const [techFilter, setTechFilter] = useState<(typeof TECH_CATEGORIES)[number]>('All');
  const filteredTech =
    techFilter === 'All' ? TECH_STACK : TECH_STACK.filter((row) => row.category === techFilter);

  return (
    <>
      <PageMeta
        title="Services & Technology Stack"
        description="Detailed capability catalogue covering custom software, product development, web, mobile, AI automation, UI/UX design, and our reference technology stack."
      />

      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#3156D8] mb-4">Full Capability Catalogue</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#191E26] max-w-3xl mb-6">
            What we engineer—and how capabilities compare.
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl">
            Each discipline addresses a distinct stage or layer of software delivery. Compare scope
            and starting steps below, or open any service for its full technical breakdown and FAQs.
          </p>
        </div>
      </section>

      {/* Side-by-side comparison matrix (unique to /services) */}
      <section className="bg-[#F2F4F7] border-b border-[#DCE1E8] py-16">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <h2 className="font-mono text-xs text-[#525D6D] mb-4">Capability comparison matrix</h2>
          <div className="bg-white border border-[#DCE1E8] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-[#DCE1E8] bg-[#F2F4F7]/60 text-xs font-mono text-[#525D6D]">
                  <th className="py-3.5 px-5 font-medium">Capability</th>
                  <th className="py-3.5 px-5 font-medium">Ideal for</th>
                  <th className="py-3.5 px-5 font-medium">Primary output</th>
                  <th className="py-3.5 px-5 font-medium">Typical starting step</th>
                  <th className="py-3.5 px-5 font-medium text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE1E8] text-sm">
                {SERVICES.map((service) => (
                  <tr key={service.slug} className="hover:bg-[#F2F4F7]/40 transition-colors">
                    <td className="py-4 px-5 font-semibold text-[#191E26]">
                      <span className="font-mono text-xs text-[#3156D8] mr-2.5 tabular-nums">
                        {service.code}
                      </span>
                      {service.shortTitle}
                    </td>
                    <td className="py-4 px-5 text-[#525D6D]">{service.comparisonRow.idealFor}</td>
                    <td className="py-4 px-5 text-[#191E26]/90">{service.comparisonRow.primaryOutput}</td>
                    <td className="py-4 px-5 text-[#525D6D]">{service.comparisonRow.startingStep}</td>
                    <td className="py-4 px-5 text-right">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#3156D8] hover:underline whitespace-nowrap"
                      >
                        Open
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Detailed service breakdown cards */}
      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-6">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="border border-[#DCE1E8] bg-[#F2F4F7]/30 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <p className="font-mono text-xs text-[#3156D8] tabular-nums mb-3">
                    Capability {service.code}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#191E26] mb-3">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#191E26] leading-relaxed mb-3">
                    <span className="font-mono text-[11px] text-[#525D6D] block mb-1">Who needs it</span>
                    {service.whoNeedsIt}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#191E26] text-white text-sm font-medium hover:bg-[#3156D8] transition-colors"
                  >
                    Deep technical guide
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:border-l lg:border-[#DCE1E8] lg:pl-8">
                <div>
                  <h3 className="font-mono text-xs text-[#525D6D] mb-3">Problems addressed</h3>
                  <ul className="space-y-2 text-sm text-[#525D6D]">
                    {service.problemsAddressed.map((prob) => (
                      <li key={prob}>— {prob}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-mono text-xs text-[#525D6D] mb-3">Included scope</h3>
                  <ul className="space-y-2 text-sm text-[#191E26]">
                    {service.capabilities.slice(0, 5).map((cap) => (
                      <li key={cap}>· {cap}</li>
                    ))}
                  </ul>
                  <p className="font-mono text-[11px] text-[#525D6D] mt-5 pt-3 border-t border-[#DCE1E8]">
                    Stack: {service.relatedTech.join(' · ')}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Reference Technology Stack Matrix (moved exclusively to /services) */}
      <section className="bg-[#F2F4F7] border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#3156D8] mb-3">Technology Matrix</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#191E26]">
                Tools are selected for the problem.
              </h2>
            </div>
            <p className="text-sm text-[#525D6D] max-w-sm">
              Reference technologies commonly evaluated per engagement based on requirements and
              long-term maintainability.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 mb-6"
            role="tablist"
            aria-label="Filter technologies by category"
          >
            {TECH_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={techFilter === cat}
                onClick={() => setTechFilter(cat)}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  techFilter === cat
                    ? 'bg-[#191E26] text-white border-[#191E26]'
                    : 'bg-white text-[#525D6D] border-[#DCE1E8] hover:text-[#191E26] hover:border-[#191E26]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="bg-white border border-[#DCE1E8] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-[#DCE1E8] bg-[#F2F4F7]/60 text-xs font-mono text-[#525D6D]">
                  <th className="py-3.5 px-5 font-medium">Technology</th>
                  <th className="py-3.5 px-5 font-medium">Category</th>
                  <th className="py-3.5 px-5 font-medium">Common purpose</th>
                  <th className="py-3.5 px-5 font-medium">Example application</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE1E8] text-sm">
                {filteredTech.map((row) => (
                  <tr key={row.technology} className="hover:bg-[#F2F4F7]/40 transition-colors">
                    <td className="py-3.5 px-5 font-medium text-[#191E26]">{row.technology}</td>
                    <td className="py-3.5 px-5 font-mono text-xs text-[#525D6D]">{row.category}</td>
                    <td className="py-3.5 px-5 text-[#525D6D]">{row.purpose}</td>
                    <td className="py-3.5 px-5 text-[#191E26]/85">{row.exampleApplication}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#191E26] mb-1">
              Start from a business problem instead?
            </h2>
            <p className="text-sm text-[#525D6D]">
              Open Solutions to map operational friction to software approaches and use the Product Planner.
            </p>
          </div>
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] transition-colors whitespace-nowrap"
          >
            Open Solutions
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
