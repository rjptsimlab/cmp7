import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ProductPlanner } from '../components/ProductPlanner';
import { BUSINESS_SOLUTIONS } from '../data/solutions';
import { SERVICES } from '../data/services';

export function SolutionsPage() {
  return (
    <>
      <PageMeta
        title="Solutions — Business Problems & Software Approaches"
        description="Explore eight recurring operational problems mapped to practical software approaches, system components, trade-offs, and our interactive product planner."
      />

      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#3156D8] mb-4">
            Solutions · Problem-to-Solution Mapping
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#191E26] max-w-3xl mb-6">
            Software approaches built around operational problems.
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl mb-6">
            Services explain what we provide; Solutions explains the business problems those
            capabilities address. Every entry below represents a potential software approach—not a
            pre-packaged commercial product.
          </p>
          <Link
            to="/industries"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#3156D8] hover:underline"
          >
            Looking for sector-specific requirements? Open Industries
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Problem-to-solution blueprints */}
      <section className="bg-[#F2F4F7] border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-6">
          {BUSINESS_SOLUTIONS.map((sol) => {
            const linkedServices = sol.relatedServiceSlugs
              .map((slug) => SERVICES.find((s) => s.slug === slug))
              .filter((s): s is NonNullable<typeof s> => Boolean(s));

            return (
              <article
                key={sol.id}
                className="bg-white border border-[#DCE1E8] p-7 sm:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-6 border-b border-[#DCE1E8]">
                  <div className="lg:col-span-5">
                    <p className="font-mono text-xs text-[#3156D8] tabular-nums mb-2">
                      Problem {sol.number}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#191E26] mb-3">
                      {sol.problemTitle}
                    </h2>
                    <p className="text-sm text-[#525D6D] leading-relaxed">
                      <span className="font-mono text-[11px] text-[#191E26] block mb-1">
                        Why it occurs
                      </span>
                      {sol.whyItOccurs}
                    </p>
                  </div>
                  <div className="lg:col-span-7 lg:border-l lg:border-[#DCE1E8] lg:pl-8 flex flex-col justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] text-[#3156D8] mb-1.5">
                        Proposed software approach
                      </p>
                      <p className="text-base text-[#191E26] leading-relaxed">
                        {sol.softwareApproach}
                      </p>
                    </div>
                    <p className="font-mono text-[11px] text-[#525D6D]">{sol.statusNote}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 text-sm">
                  <div>
                    <h3 className="font-mono text-[11px] text-[#525D6D] mb-2">System components</h3>
                    <ul className="space-y-1.5 text-[#191E26]">
                      {sol.systemComponents.map((c) => (
                        <li key={c}>— {c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] text-[#525D6D] mb-2">Potential benefits</h3>
                    <ul className="space-y-1.5 text-[#525D6D]">
                      {sol.potentialBenefits.map((b) => (
                        <li key={b}>· {b}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] text-[#525D6D] mb-2">
                      Implementation considerations
                    </h3>
                    <ul className="space-y-1.5 text-[#525D6D]">
                      {sol.considerations.map((c) => (
                        <li key={c}>· {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {linkedServices.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-[#DCE1E8] flex flex-wrap items-center gap-4 text-xs">
                    <span className="font-mono text-[#525D6D]">Related services:</span>
                    {linkedServices.map((srv) => (
                      <Link
                        key={srv.slug}
                        to={`/services/${srv.slug}`}
                        className="inline-flex items-center gap-1 font-medium text-[#191E26] hover:text-[#3156D8]"
                      >
                        {srv.shortTitle}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* ProductPlanner lives EXCLUSIVELY on /solutions */}
      <ProductPlanner />
    </>
  );
}
