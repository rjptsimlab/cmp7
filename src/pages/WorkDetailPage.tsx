import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { VisualAsset } from '../components/VisualAsset';
import { getWorkBySlug, WORK_PROJECTS } from '../data/work';
import { SERVICES } from '../data/services';
import { INSIGHTS } from '../data/insights';

export function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getWorkBySlug(slug) : undefined;

  if (!project) {
    return (
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-24">
        <PageMeta title="Project not found" description="Requested case study could not be found." />
        <p className="font-mono text-xs text-[#525D6D] mb-3">404</p>
        <h1 className="font-display text-3xl font-semibold mb-4">Project not found.</h1>
        <Link to="/work" className="text-sm font-medium text-[#3156D8] hover:underline">
          Return to selected work
        </Link>
      </div>
    );
  }

  const linkedServices = project.relatedServiceSlugs
    .map((s) => SERVICES.find((srv) => srv.slug === s))
    .filter((srv): srv is NonNullable<typeof srv> => Boolean(srv));

  const linkedInsights = project.relatedInsightSlugs
    .map((s) => INSIGHTS.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const related = WORK_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageMeta title={project.title} description={project.summary} />

      <section className="bg-white border-b border-[#DCE1E8] py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#525D6D] hover:text-[#191E26] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All selected work
          </Link>

          <p className="font-mono text-xs text-[#3156D8] mb-3">
            Project {project.index} · {project.category} · {project.classification} · {project.status}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#191E26] max-w-3xl mb-5">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl mb-8">
            {project.summary}
          </p>

          <div className="aspect-[16/9] max-h-[520px] w-full border border-[#DCE1E8] overflow-hidden bg-[#EAEFF5]">
            <VisualAsset
              src={project.image}
              alt={`${project.title} visual diagram`}
              accent={project.diagramAccent}
              captionCode={`${project.classification} · ${project.title}`}
            />
          </div>

          <p className="mt-4 text-xs font-mono text-[#525D6D] bg-[#F2F4F7] border border-[#DCE1E8] px-4 py-3">
            Transparency note: {project.disclaimer}
          </p>
        </div>
      </section>

      <section className="bg-[#F2F4F7] border-b border-[#DCE1E8] py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-[#DCE1E8] p-7 sm:p-8">
              <h2 className="font-mono text-xs text-[#525D6D] mb-2">Background</h2>
              <p className="text-sm sm:text-base text-[#191E26] leading-relaxed">
                {project.background}
              </p>
            </div>
            <div className="bg-white border border-[#DCE1E8] p-7 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h2 className="font-mono text-xs text-[#525D6D] mb-2">Problem</h2>
                <p className="text-sm text-[#191E26] leading-relaxed">{project.challenge}</p>
              </div>
              <div>
                <h2 className="font-mono text-xs text-[#525D6D] mb-2">Objective</h2>
                <p className="text-sm text-[#525D6D] leading-relaxed">{project.objective}</p>
              </div>
            </div>
            <div className="bg-white border border-[#DCE1E8] p-7 sm:p-8">
              <h2 className="font-mono text-xs text-[#525D6D] mb-2">Design direction &amp; decisions</h2>
              <p className="text-sm text-[#525D6D] leading-relaxed mb-4">
                {project.designDirection}
              </p>
              <ul className="space-y-2 text-sm text-[#191E26]">
                {project.designDecisions.map((d) => (
                  <li key={d}>— {d}</li>
                ))}
              </ul>
            </div>
            <div className="bg-white border border-[#DCE1E8] p-7 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h2 className="font-mono text-xs text-[#525D6D] mb-2">Technical considerations</h2>
                <ul className="space-y-2 text-sm text-[#525D6D]">
                  {project.technicalConsiderations.map((t) => (
                    <li key={t}>· {t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-mono text-xs text-[#525D6D] mb-2">Lessons learned</h2>
                <ul className="space-y-2 text-sm text-[#191E26]">
                  {project.lessonsLearned.map((l) => (
                    <li key={l}>— {l}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#191E26] text-white p-7 sm:p-8">
              <h2 className="font-mono text-xs text-[#C6F36B] mb-4">Functional scope</h2>
              <ul className="space-y-2.5 text-sm text-[#F2F4F7]">
                {project.scope.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="font-mono text-[11px] text-[#AEB6C2] mb-1.5">Primary users</p>
                <p className="text-sm text-white">{project.users.join(' · ')}</p>
              </div>
            </div>

            <div className="bg-white border border-[#DCE1E8] p-7 sm:p-8">
              <h2 className="font-mono text-xs text-[#525D6D] mb-4">Architecture outline</h2>
              <ul className="space-y-2.5 text-sm text-[#191E26]">
                {project.architecture.map((line) => (
                  <li key={line}>· {line}</li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-[#DCE1E8]">
                <p className="font-mono text-xs text-[#525D6D] mb-1.5">Reference stack</p>
                <p className="text-sm font-medium text-[#191E26]">{project.stack.join(' · ')}</p>
              </div>
            </div>

            <div className="bg-white border border-[#DCE1E8] p-6 space-y-4">
              {linkedServices.length > 0 && (
                <div>
                  <p className="font-mono text-[11px] text-[#525D6D] mb-2">Related services</p>
                  <div className="flex flex-wrap gap-3 text-xs">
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
                </div>
              )}
              {linkedInsights.length > 0 && (
                <div className="pt-3 border-t border-[#DCE1E8]">
                  <p className="font-mono text-[11px] text-[#525D6D] mb-2">Related notes</p>
                  <div className="space-y-1.5">
                    {linkedInsights.map((note) => (
                      <Link
                        key={note.slug}
                        to={`/insights/${note.slug}`}
                        className="block text-xs font-medium text-[#3156D8] hover:underline"
                      >
                        {note.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] transition-colors"
            >
              Build something similar
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <h2 className="font-mono text-xs text-[#525D6D] mb-6">More explorations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link
                key={p.slug}
                to={`/work/${p.slug}`}
                className="border border-[#DCE1E8] p-6 hover:border-[#3156D8] transition-colors"
              >
                <p className="font-mono text-[11px] text-[#525D6D] mb-2">
                  {p.index} · {p.classification}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#191E26] mb-1">
                  {p.title}
                </h3>
                <p className="text-xs text-[#525D6D]">{p.category}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
