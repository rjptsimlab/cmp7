import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { INSIGHTS, INSIGHT_CATEGORIES } from '../data/insights';

export function InsightsPage() {
  const [category, setCategory] = useState<(typeof INSIGHT_CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  const filtered = INSIGHTS.filter((article) => {
    const matchesCat = category === 'All' || article.category === category;
    const normalized = query.trim().toLowerCase();
    const matchesQuery =
      !normalized ||
      article.title.toLowerCase().includes(normalized) ||
      article.summary.toLowerCase().includes(normalized) ||
      article.category.toLowerCase().includes(normalized);
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <PageMeta
        title="Engineering Notes"
        description="Practical writing on product definition, web architecture, database choices, workflows, deployment, and maintainable software."
      />

      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#3156D8] mb-4">Engineering Notes</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#191E26] max-w-3xl mb-6">
            Thoughts, observations, and practical knowledge.
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl mb-10">
            Plain-language notes covering how we approach scoping, system design, workflows,
            databases, and long-term maintenance. Ready for editorial review before formal
            publication.
          </p>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="w-4 h-4 text-[#525D6D] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notes by topic or keyword"
                aria-label="Search engineering notes"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F2F4F7] border border-[#DCE1E8] text-[#191E26] focus:bg-white focus:border-[#3156D8] transition-colors"
              />
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter notes by category">
              {INSIGHT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#191E26] text-white border-[#191E26]'
                      : 'bg-white text-[#525D6D] border-[#DCE1E8] hover:text-[#191E26] hover:border-[#191E26]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F2F4F7] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="bg-white border border-[#DCE1E8] p-12 text-center">
              <p className="font-display text-lg font-semibold text-[#191E26] mb-2">
                No matching notes found
              </p>
              <p className="text-sm text-[#525D6D] mb-4">
                Try clearing your search term or selecting a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="px-4 py-2 text-xs font-medium bg-[#191E26] text-white cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((article) => (
                <Link
                  key={article.slug}
                  to={`/insights/${article.slug}`}
                  className="group bg-white border border-[#DCE1E8] p-7 sm:p-8 hover:border-[#191E26] transition-colors flex flex-col justify-between gap-6"
                >
                  <div>
                    <p className="font-mono text-xs text-[#525D6D] mb-3">
                      {article.number} · {article.category} · {article.readingTime}
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-[#191E26] group-hover:text-[#3156D8] transition-colors leading-snug mb-3">
                      {article.title}
                    </h2>
                    <p className="text-sm text-[#525D6D] leading-relaxed">{article.summary}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#DCE1E8] text-xs font-mono text-[#525D6D]">
                    <span>{article.publishedDate}</span>
                    <span className="inline-flex items-center gap-1 text-[#191E26] font-sans font-medium group-hover:text-[#3156D8]">
                      Read note
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
