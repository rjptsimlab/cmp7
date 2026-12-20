import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { VisualAsset } from '../components/VisualAsset';
import { WORK_PROJECTS, type ProjectClassification } from '../data/work';

const FILTERS: Array<'All' | ProjectClassification> = [
  'All',
  'Demonstration Project',
  'Concept Project',
  'Experimental Prototype',
];

export function WorkPage() {
  const [filter, setFilter] = useState<'All' | ProjectClassification>('All');
  const visible =
    filter === 'All'
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((p) => p.classification === filter);

  return (
    <>
      <PageMeta
        title="Selected Work"
        description="Explore demonstration projects, concept explorations, and experimental prototypes illustrating our product engineering approach."
      />

      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#3156D8] mb-4">
            Selected Work · Concepts, Demonstrations &amp; Prototypes
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#191E26] max-w-3xl mb-6">
            Engineering in practice.
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl mb-8">
            Every entry below is explicitly classified so visitors can distinguish between
            demonstration studies, concept projects, prototypes, and future client deployments. No
            fabricated customer claims or invented metrics are listed.
          </p>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by type">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                onClick={() => setFilter(item)}
                className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  filter === item
                    ? 'bg-[#191E26] text-white border-[#191E26]'
                    : 'bg-white text-[#525D6D] border-[#DCE1E8] hover:text-[#191E26] hover:border-[#191E26]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F2F4F7] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visible.map((project) => (
              <Link
                key={project.slug}
                to={`/work/${project.slug}`}
                className="group bg-white border border-[#DCE1E8] hover:border-[#191E26] transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#DCE1E8]">
                  <VisualAsset
                    src={project.image}
                    alt={`${project.title} preview illustration`}
                    accent={project.diagramAccent}
                    captionCode={`Project ${project.index} · ${project.classification}`}
                    className="transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <p className="font-mono text-xs text-[#525D6D] mb-2">
                      {project.index} · {project.category} · {project.classification}
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-[#191E26] group-hover:text-[#3156D8] transition-colors mb-2.5">
                      {project.title}
                    </h2>
                    <p className="text-sm text-[#525D6D] leading-relaxed">{project.summary}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#DCE1E8] text-sm font-medium text-[#191E26]">
                    <span>{project.stack.slice(0, 3).join(' · ')}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:text-[#3156D8]" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
