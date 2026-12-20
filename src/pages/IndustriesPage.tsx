import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageMeta } from '../components/PageMeta';
import { INDUSTRY_PROFILES } from '../data/solutions';
import { SERVICES } from '../data/services';

export function IndustriesPage() {
  const [selectedId, setSelectedId] = useState<string>(INDUSTRY_PROFILES[0].id);
  const active =
    INDUSTRY_PROFILES.find((ind) => ind.id === selectedId) ?? INDUSTRY_PROFILES[0];

  const linkedServices = active.relatedServiceSlugs
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <PageMeta
        title="Industries — Sector-Specific Engineering Context"
        description="Explore workflows, operational challenges, integrations, and compliance considerations across nine sectors including education, healthcare, pharma, manufacturing, and logistics."
      />

      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#3156D8] mb-4">
            Industries · Nine Sector Contexts
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#191E26] max-w-3xl mb-6">
            How technology requirements differ across sectors.
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl">
            A factory floor, a diagnostic desk, and a B2B storefront carry fundamentally different
            users, integrations, and data constraints. Select a sector below to inspect its typical
            engineering profile.
          </p>
        </div>
      </section>

      {/* Interactive Sector Explorer (unique layout to /industries) */}
      <section className="bg-[#F2F4F7] border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sector index selector */}
          <div className="lg:col-span-4 bg-white border border-[#DCE1E8] divide-y divide-[#DCE1E8]">
            <p className="px-5 py-3.5 font-mono text-[11px] text-[#525D6D] bg-[#F2F4F7]/60">
              Select sector profile (01–09)
            </p>
            {INDUSTRY_PROFILES.map((ind) => {
              const isSelected = ind.id === selectedId;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setSelectedId(ind.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#191E26] text-white'
                      : 'bg-white text-[#191E26] hover:bg-[#F2F4F7]'
                  }`}
                >
                  <span className="font-display text-sm font-semibold">{ind.name}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-[#C6F36B]' : 'text-[#525D6D]'
                    }`}
                  >
                    {ind.number}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active sector detailed dossier */}
          <motion.div
            key={active.id}
            initial={{ opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 bg-white border border-[#DCE1E8] p-7 sm:p-10 space-y-8"
          >
            <div className="pb-6 border-b border-[#DCE1E8]">
              <p className="font-mono text-xs text-[#3156D8] tabular-nums mb-2">
                Sector {active.number} · Reference Profile
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#191E26] mb-3">
                {active.name}
              </h2>
              <p className="text-sm sm:text-base text-[#525D6D] leading-relaxed">
                {active.context}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="font-mono text-xs text-[#525D6D] mb-2.5">
                  Common operational challenges
                </h3>
                <ul className="space-y-2 text-sm text-[#191E26]">
                  {active.challenges.map((c) => (
                    <li key={c}>— {c}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-xs text-[#525D6D] mb-2.5">Typical users</h3>
                <ul className="space-y-2 text-sm text-[#525D6D]">
                  {active.typicalUsers.map((u) => (
                    <li key={u}>· {u}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#DCE1E8]">
              <div>
                <h3 className="font-mono text-xs text-[#525D6D] mb-2.5">
                  Relevant business workflows
                </h3>
                <ul className="space-y-2 text-sm text-[#191E26]">
                  {active.workflows.map((w) => (
                    <li key={w}>— {w}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-xs text-[#525D6D] mb-2.5">
                  Potential digital systems
                </h3>
                <ul className="space-y-2 text-sm text-[#525D6D]">
                  {active.digitalSystems.map((sys) => (
                    <li key={sys}>· {sys}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#DCE1E8]">
              <div>
                <h3 className="font-mono text-xs text-[#525D6D] mb-2.5">Important integrations</h3>
                <p className="text-sm text-[#191E26]">{active.integrations.join(' · ')}</p>
              </div>
              <div>
                <h3 className="font-mono text-xs text-[#525D6D] mb-2.5">
                  Data &amp; compliance considerations
                </h3>
                <ul className="space-y-1.5 text-sm text-[#525D6D]">
                  {active.dataCompliance.map((d) => (
                    <li key={d}>— {d}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-[#DCE1E8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-mono text-[#525D6D]">Relevant services:</span>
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
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#3156D8] hover:underline whitespace-nowrap"
              >
                Discuss a {active.name} project
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-sm text-[#525D6D] max-w-xl">
            Note: Profiles represent engineering reference areas—no commercial products or
            unverified industry certifications are claimed.
          </p>
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#DCE1E8] text-sm font-medium text-[#191E26] hover:border-[#191E26] whitespace-nowrap"
          >
            View Problem-Solution Map
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
