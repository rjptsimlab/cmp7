import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { getServiceBySlug, SERVICES } from '../data/services';
import { WORK_PROJECTS } from '../data/work';
import { INSIGHTS } from '../data/insights';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return (
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-24">
        <PageMeta title="Service not found" description="Requested capability could not be found." />
        <p className="font-mono text-xs text-[#525D6D] mb-3">404</p>
        <h1 className="font-display text-3xl font-semibold mb-4">Capability not found.</h1>
        <Link to="/services" className="text-sm font-medium text-[#3156D8] hover:underline">
          Return to capability catalogue
        </Link>
      </div>
    );
  }

  const relatedWork = service.relatedWorkSlugs
    .map((s) => WORK_PROJECTS.find((w) => w.slug === s))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

  const relatedInsights = service.relatedInsightSlugs
    .map((s) => INSIGHTS.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageMeta title={service.title} description={service.tagline} />

      <section className="bg-white border-b border-[#DCE1E8] py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#525D6D] hover:text-[#191E26] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Capability catalogue
          </Link>
          <p className="font-mono text-xs text-[#3156D8] tabular-nums mb-3">
            Technical Guide · Capability {service.code}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#191E26] max-w-3xl mb-5">
            {service.title}
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl mb-8">
            {service.tagline}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] transition-colors"
          >
            Discuss this service
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Deep subject-specific engineering modules */}
      <section className="bg-[#F2F4F7] border-b border-[#DCE1E8] py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            <div className="bg-white border border-[#DCE1E8] p-7 sm:p-9 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#191E26]">
                How we approach {service.shortTitle.toLowerCase()}
              </h2>
              {service.description.map((paragraph) => (
                <p key={paragraph} className="text-sm sm:text-base text-[#525D6D] leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <div>
              <h2 className="font-mono text-xs text-[#525D6D] mb-4">
                Core technical areas covered
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#DCE1E8] border border-[#DCE1E8]">
                {service.technicalTopics.map((topic, idx) => (
                  <div key={topic.title} className="bg-white p-6">
                    <span className="font-mono text-[11px] text-[#3156D8] tabular-nums block mb-2">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#191E26] mb-2">
                      {topic.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#525D6D] leading-relaxed">
                      {topic.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Service-specific FAQs */}
            <div className="bg-white border border-[#DCE1E8] p-7 sm:p-9">
              <h2 className="font-display text-2xl font-semibold text-[#191E26] mb-6">
                {service.shortTitle} FAQs
              </h2>
              <div className="divide-y divide-[#DCE1E8]">
                {service.faqs.map((faq) => (
                  <div key={faq.question} className="py-5 first:pt-0 last:pb-0">
                    <h3 className="font-display text-base font-semibold text-[#191E26] mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-[#525D6D] leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#191E26] text-white p-7 sm:p-8">
              <h2 className="font-mono text-xs text-[#C6F36B] mb-4">Deliverables</h2>
              <ul className="space-y-2.5 text-sm text-[#F2F4F7]">
                {service.deliverables.map((d) => (
                  <li key={d}>— {d}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#DCE1E8] p-7 sm:p-8">
              <h2 className="font-mono text-xs text-[#525D6D] mb-4">Practical use cases</h2>
              <ul className="space-y-2.5 text-sm text-[#191E26]">
                {service.useCases.map((uc) => (
                  <li key={uc}>· {uc}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#DCE1E8] p-7 sm:p-8">
              <h2 className="font-mono text-xs text-[#525D6D] mb-4">Key considerations</h2>
              <ul className="space-y-2.5 text-sm text-[#525D6D]">
                {service.considerations.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
              <p className="font-mono text-xs text-[#191E26] mt-6 pt-4 border-t border-[#DCE1E8]">
                Reference stack: {service.relatedTech.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contextual cross-links (related case studies & notes) */}
      {(relatedWork.length > 0 || relatedInsights.length > 0) && (
        <section className="bg-white border-b border-[#DCE1E8] py-16">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
            {relatedWork.length > 0 && (
              <div>
                <h2 className="font-mono text-xs text-[#525D6D] mb-4">Related explorations</h2>
                <div className="space-y-3">
                  {relatedWork.map((w) => (
                    <Link
                      key={w.slug}
                      to={`/work/${w.slug}`}
                      className="flex items-center justify-between gap-4 border border-[#DCE1E8] p-4 hover:border-[#3156D8] transition-colors"
                    >
                      <div>
                        <p className="font-mono text-[11px] text-[#525D6D]">{w.classification}</p>
                        <p className="font-display text-base font-semibold text-[#191E26]">{w.title}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#525D6D] shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedInsights.length > 0 && (
              <div>
                <h2 className="font-mono text-xs text-[#525D6D] mb-4">Related engineering notes</h2>
                <div className="space-y-3">
                  {relatedInsights.map((note) => (
                    <Link
                      key={note.slug}
                      to={`/insights/${note.slug}`}
                      className="flex items-center justify-between gap-4 border border-[#DCE1E8] p-4 hover:border-[#3156D8] transition-colors"
                    >
                      <div>
                        <p className="font-mono text-[11px] text-[#525D6D]">{note.readingTime}</p>
                        <p className="font-display text-base font-semibold text-[#191E26]">{note.title}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#525D6D] shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="bg-[#F2F4F7] py-14">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <h2 className="font-mono text-xs text-[#525D6D] mb-5">Other capabilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="bg-white border border-[#DCE1E8] p-4 hover:border-[#3156D8] transition-colors"
              >
                <span className="font-mono text-[11px] text-[#3156D8] tabular-nums block mb-1">
                  {s.code}
                </span>
                <span className="font-display text-sm font-semibold text-[#191E26]">
                  {s.shortTitle}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
