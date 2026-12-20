import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { HeroBlueprint } from '../components/HeroBlueprint';
import { PrincipleDiagram } from '../components/PrincipleDiagram';
import { ProductWorkbench } from '../components/ProductWorkbench';
import { PuneContours } from '../components/PuneContours';
import { SITE_CONFIG } from '../data/siteConfig';
import { SERVICES } from '../data/services';
import { INDUSTRY_PROFILES } from '../data/solutions';
import { WORK_PROJECTS } from '../data/work';

const APPROACH_PREVIEW_STEPS = [
  { num: '01', title: 'Discover', line: 'Map users, friction, and constraints.' },
  { num: '02', title: 'Define', line: 'Agree scope, data, and architecture.' },
  { num: '03', title: 'Design', line: 'Prototype flows and edge cases.' },
  { num: '04', title: 'Engineer', line: 'Build, integrate, and verify.' },
  { num: '05', title: 'Evolve', line: 'Deploy, maintain, and refine.' },
];

export function HomePage() {
  const featuredWork = WORK_PROJECTS.slice(0, 3);
  const selectedIndustries = INDUSTRY_PROFILES.slice(0, 6);

  return (
    <>
      <PageMeta
        title="Home"
        description="A Pune-based software and product engineering workshop turning complex ideas into clear, maintainable digital products."
      />

      {/* 1. HERO — Distinctive engineering blueprint */}
      <section className="bg-[#F2F4F7] border-b border-[#DCE1E8]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-[#525D6D] mb-6">
                  {SITE_CONFIG.origin} · Software &amp; Product Engineering
                </p>
                <h1 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#191E26] mb-6">
                  We turn complex ideas into working products.
                </h1>
                <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-xl mb-10">
                  We design and develop software, digital products, and intelligent systems by
                  combining thoughtful problem-solving with practical engineering.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] transition-colors whitespace-nowrap"
                  >
                    Explore Capabilities
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/work"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-[#DCE1E8] text-[#191E26] text-sm font-medium hover:border-[#191E26] transition-colors whitespace-nowrap"
                  >
                    View Selected Work
                  </Link>
                </div>
              </div>

              {/* 2. Concise company introduction strip */}
              <div className="mt-12 pt-6 border-t border-[#DCE1E8] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="font-mono text-[#525D6D] mb-1">Who we are</p>
                  <p className="font-medium text-[#191E26]">Independent product workshop</p>
                </div>
                <div>
                  <p className="font-mono text-[#525D6D] mb-1">What we build</p>
                  <p className="font-medium text-[#191E26]">Web, mobile, APIs &amp; workflows</p>
                </div>
                <div>
                  <p className="font-mono text-[#525D6D] mb-1">Where we start</p>
                  <p className="font-medium text-[#191E26]">Problems before frameworks</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroBlueprint />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SELECTED CAPABILITIES OVERVIEW (Brief index → links to /services) */}
      <section className="bg-white border-b border-[#DCE1E8] py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#3156D8] mb-3">Capabilities Overview</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#191E26]">
                Six disciplines under one workshop roof.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#191E26] hover:text-[#3156D8] transition-colors whitespace-nowrap"
            >
              Compare full service catalogue &amp; stack
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#DCE1E8]">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group p-6 sm:p-7 border-r border-b border-[#DCE1E8] bg-white hover:bg-[#F2F4F7]/65 transition-colors flex flex-col justify-between gap-6"
              >
                <div>
                  <span className="font-mono text-xs text-[#3156D8] tabular-nums block mb-3">
                    {service.code}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#191E26] group-hover:text-[#3156D8] transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#525D6D] leading-relaxed">{service.homeBlurb}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#191E26] group-hover:text-[#3156D8]">
                  Technical breakdown
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMPANY PHILOSOPHY */}
      <section className="bg-[#F2F4F7] border-b border-[#DCE1E8] py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#DCE1E8]">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#3156D8] mb-3">How We Think</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#191E26]">
                The right solution starts with the right question.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#191E26] hover:text-[#3156D8] transition-colors whitespace-nowrap"
            >
              Read our company story
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE1E8]">
            {SITE_CONFIG.principles.map((principle) => (
              <div
                key={principle.number}
                className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between gap-5"
              >
                <div>
                  <span className="font-mono text-xs text-[#3156D8] tabular-nums block mb-4">
                    {principle.number}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#191E26] mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-[#525D6D] leading-relaxed">{principle.summary}</p>
                </div>
                <PrincipleDiagram type={principle.diagramType} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SHORT DEVELOPMENT APPROACH OVERVIEW (Full 9-step lifecycle lives on /approach) */}
      <section className="bg-[#191E26] text-white py-20 border-b border-[#232A35]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#C6F36B] mb-3">Approach Snapshot</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12]">
                From first principle to working release.
              </h2>
            </div>
            <Link
              to="/approach"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#C6F36B] hover:text-white transition-colors whitespace-nowrap"
            >
              Inspect full delivery methodology
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {APPROACH_PREVIEW_STEPS.map((step) => (
              <div key={step.num} className="pt-6 pb-6 lg:pb-0 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                <span className="font-mono text-xs text-[#C6F36B] tabular-nums block mb-2">
                  {step.num}
                </span>
                <h3 className="font-display text-lg font-semibold mb-1.5">{step.title}</h3>
                <p className="text-xs sm:text-sm text-[#AEB6C2] leading-relaxed">{step.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ONE SIGNATURE INTERACTIVE DEMONSTRATION (Owned exclusively by /) */}
      <ProductWorkbench />

      {/* 7. FEATURED WORK PREVIEWS (Concise previews → full case studies on /work/:slug) */}
      <section className="bg-[#F2F4F7] border-b border-[#DCE1E8] py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#3156D8] mb-3">
                Featured Explorations · Demonstrations &amp; Concepts
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#191E26]">
                Selected work previews.
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#191E26] hover:text-[#3156D8] transition-colors whitespace-nowrap"
            >
              Browse all {WORK_PROJECTS.length} case studies
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="border-t border-[#DCE1E8] divide-y divide-[#DCE1E8] bg-white border-x border-b">
            {featuredWork.map((project) => (
              <Link
                key={project.slug}
                to={`/work/${project.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 p-6 sm:p-8 hover:bg-[#F2F4F7]/65 transition-colors items-baseline"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs text-[#525D6D] mb-1.5">
                    {project.index} · {project.classification}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#191E26] group-hover:text-[#3156D8] transition-colors">
                    {project.title}
                  </h3>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-sm text-[#525D6D] leading-relaxed">{project.homePreview}</p>
                </div>
                <div className="lg:col-span-2 flex lg:justify-end">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#191E26] group-hover:text-[#3156D8] whitespace-nowrap">
                    Read case study
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SELECTED INDUSTRIES & PROBLEM DOMAINS (Links to distinct /industries & /solutions) */}
      <section className="bg-white border-b border-[#DCE1E8] py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#3156D8] mb-3">Domains &amp; Context</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#191E26] mb-4">
              Every sector carries different constraints.
            </h2>
            <p className="text-sm sm:text-base text-[#525D6D] leading-relaxed mb-7">
              Explore problem-to-solution blueprints on our Solutions page or inspect sector-specific
              workflows across nine industries.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#191E26] text-white text-sm font-medium hover:bg-[#3156D8] transition-colors"
              >
                Problem-Solution Map
              </Link>
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#DCE1E8] text-[#191E26] text-sm font-medium hover:border-[#191E26] transition-colors"
              >
                9 Industry Profiles
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 border-t border-l border-[#DCE1E8]">
            {selectedIndustries.map((sector) => (
              <Link
                key={sector.id}
                to="/industries"
                className="p-5 sm:p-6 border-r border-b border-[#DCE1E8] hover:bg-[#F2F4F7] transition-colors group"
              >
                <span className="font-mono text-[11px] text-[#525D6D] tabular-nums block mb-2">
                  {sector.number}
                </span>
                <span className="font-display text-base font-semibold text-[#191E26] group-hover:text-[#3156D8] transition-colors">
                  {sector.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SHORT PUNE ORIGIN STATEMENT (Studio photograph reserved exclusively for /about) */}
      <section className="relative bg-[#F2F4F7] border-b border-[#DCE1E8] overflow-hidden py-16 lg:py-20">
        <PuneContours className="absolute -bottom-6 right-0 w-[620px] text-[#3156D8]/12" />
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#525D6D] tabular-nums mb-2">
              {SITE_CONFIG.origin} · {SITE_CONFIG.coordinates}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#191E26] mb-3">
              From Pune, with a mindset for building better technology.
            </h2>
            <p className="text-sm sm:text-base text-[#525D6D] leading-relaxed">
              Informed by the region’s academic, research, and precision-manufacturing culture—with
              full focus on the clarity and usefulness of what we ship.
            </p>
          </div>
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-[#DCE1E8] text-sm font-medium text-[#191E26] hover:border-[#191E26] transition-colors whitespace-nowrap shrink-0"
          >
            Read Engineering Notes
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
