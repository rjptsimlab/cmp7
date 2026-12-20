import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { getInsightBySlug, INSIGHTS } from '../data/insights';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getInsightBySlug(slug) : undefined;

  if (!article) {
    return (
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-24">
        <PageMeta title="Note not found" description="Requested engineering note could not be found." />
        <p className="font-mono text-xs text-[#525D6D] mb-3">404</p>
        <h1 className="font-display text-3xl font-semibold mb-4">Note not found.</h1>
        <Link to="/insights" className="text-sm font-medium text-[#3156D8] hover:underline">
          Return to Engineering Notes
        </Link>
      </div>
    );
  }

  const related = article.relatedSlugs
    .map((s) => INSIGHTS.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <PageMeta title={article.title} description={article.summary} />

      <article className="bg-white border-b border-[#DCE1E8] py-14 lg:py-20">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#525D6D] hover:text-[#191E26] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Engineering Notes
          </Link>

          <p className="font-mono text-xs text-[#3156D8] mb-3">
            {article.category} · {article.readingTime}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-[#191E26] mb-5">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed mb-6">
            {article.summary}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#525D6D] pb-8 border-b border-[#DCE1E8]">
            <span>Author: {article.author}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
          </div>

          <div className="bg-[#F2F4F7] border border-[#DCE1E8] p-6 my-8">
            <h2 className="font-mono text-xs text-[#191E26] mb-3">Key takeaways</h2>
            <ul className="space-y-2 text-sm text-[#191E26]">
              {article.keyTakeaways.map((t) => (
                <li key={t}>— {t}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-10 pt-2">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#191E26]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-base text-[#191E26]/90 leading-[1.72]">
                    {p}
                  </p>
                ))}
                {section.codeSnippet && (
                  <div className="mt-4 border border-[#232A35] bg-[#191E26] text-[#F2F4F7] overflow-hidden">
                    <div className="px-4 py-2 border-b border-white/10 font-mono text-[11px] text-[#AEB6C2]">
                      {section.codeSnippet.label}
                    </div>
                    <pre className="p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-[#F2F4F7] py-16">
          <div className="max-w-[820px] mx-auto px-5 sm:px-8">
            <h2 className="font-mono text-xs text-[#525D6D] mb-5">Related notes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/insights/${r.slug}`}
                  className="bg-white border border-[#DCE1E8] p-5 hover:border-[#3156D8] transition-colors"
                >
                  <p className="font-mono text-[11px] text-[#525D6D] mb-1.5">
                    {r.category} · {r.readingTime}
                  </p>
                  <p className="font-display text-base font-semibold text-[#191E26]">{r.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
