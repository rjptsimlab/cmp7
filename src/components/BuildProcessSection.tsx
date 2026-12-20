import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BUILD_STAGES, type BuildStage } from '../data/interactive';

function StageIllustration({ visualState }: { visualState: BuildStage['visualState'] }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.svg
      key={visualState}
      viewBox="0 0 420 260"
      className="w-full h-auto"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      role="img"
      aria-label={`Diagram illustrating the ${visualState} stage of building a digital product`}
    >
      <rect x="0" y="0" width="420" height="260" fill="#191E26" />
      {/* subtle blueprint lines */}
      <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
        <line x1="0" y1="65" x2="420" y2="65" />
        <line x1="0" y1="130" x2="420" y2="130" />
        <line x1="0" y1="195" x2="420" y2="195" />
        <line x1="105" y1="0" x2="105" y2="260" />
        <line x1="210" y1="0" x2="210" y2="260" />
        <line x1="315" y1="0" x2="315" y2="260" />
      </g>

      {visualState === 'sketch' && (
        <g>
          <path
            d="M 48 64 Q 120 48, 192 66 T 366 60"
            fill="none"
            stroke="#AEB6C2"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <rect x="52" y="88" width="132" height="106" fill="none" stroke="#FFFFFF" strokeOpacity="0.65" strokeDasharray="6 4" strokeWidth="1.5" />
          <line x1="68" y1="118" x2="160" y2="118" stroke="#C6F36B" strokeWidth="2" />
          <line x1="68" y1="138" x2="146" y2="138" stroke="#AEB6C2" strokeWidth="1.5" />
          <line x1="68" y1="156" x2="164" y2="156" stroke="#AEB6C2" strokeWidth="1.5" />
          <circle cx="294" cy="141" r="46" fill="none" stroke="#3156D8" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1="184" y1="141" x2="248" y2="141" stroke="#C6F36B" strokeWidth="1.5" />
          <text x="294" y="145" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[11px]">Problem</text>
          <text x="52" y="228" fill="#AEB6C2" className="font-mono text-[10px]">Stage 01 · Rough sketch of users, friction, and constraints</text>
        </g>
      )}

      {visualState === 'wireframe' && (
        <g>
          <rect x="44" y="42" width="332" height="162" fill="none" stroke="#FFFFFF" strokeWidth="1.25" />
          <line x1="44" y1="70" x2="376" y2="70" stroke="#AEB6C2" strokeWidth="1" />
          <rect x="58" y="84" width="84" height="104" fill="none" stroke="#3156D8" strokeWidth="1.25" />
          <rect x="158" y="84" width="204" height="44" fill="none" stroke="#AEB6C2" strokeWidth="1" />
          <rect x="158" y="140" width="96" height="48" fill="none" stroke="#AEB6C2" strokeWidth="1" />
          <rect x="266" y="140" width="96" height="48" fill="none" stroke="#C6F36B" strokeWidth="1.25" />
          <line x1="60" y1="56" x2="132" y2="56" stroke="#FFFFFF" strokeWidth="2" />
          <text x="44" y="228" fill="#AEB6C2" className="font-mono text-[10px]">Stage 02 · Defined scope, hierarchy, and data boundaries</text>
        </g>
      )}

      {visualState === 'components' && (
        <g>
          <rect x="44" y="44" width="102" height="72" fill="#232A35" stroke="#3156D8" strokeWidth="1.5" />
          <rect x="58" y="60" width="52" height="8" fill="#C6F36B" />
          <rect x="58" y="76" width="74" height="4" fill="#AEB6C2" />
          <rect x="58" y="88" width="60" height="4" fill="#AEB6C2" />

          <rect x="159" y="44" width="102" height="72" fill="#232A35" stroke="#AEB6C2" strokeWidth="1" />
          <rect x="173" y="60" width="74" height="18" fill="none" stroke="#FFFFFF" strokeWidth="1" />
          <rect x="173" y="88" width="44" height="14" fill="#3156D8" />

          <rect x="274" y="44" width="102" height="72" fill="#232A35" stroke="#AEB6C2" strokeWidth="1" />
          <line x1="288" y1="64" x2="362" y2="64" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="288" y1="80" x2="348" y2="80" stroke="#AEB6C2" strokeWidth="1" />
          <line x1="288" y1="94" x2="356" y2="94" stroke="#AEB6C2" strokeWidth="1" />

          <rect x="44" y="136" width="332" height="66" fill="#232A35" stroke="#DCE1E8" strokeOpacity="0.3" strokeWidth="1" />
          <rect x="60" y="156" width="68" height="26" fill="#3156D8" />
          <rect x="142" y="156" width="68" height="26" fill="none" stroke="#FFFFFF" strokeOpacity="0.6" />
          <rect x="224" y="156" width="136" height="26" fill="none" stroke="#C6F36B" strokeOpacity="0.7" />
          <text x="44" y="228" fill="#AEB6C2" className="font-mono text-[10px]">Stage 03 · Reusable interface tokens &amp; interactive states</text>
        </g>
      )}

      {visualState === 'application' && (
        <g>
          <rect x="44" y="38" width="332" height="168" fill="#FFFFFF" />
          <rect x="44" y="38" width="332" height="28" fill="#232A35" />
          <rect x="58" y="49" width="64" height="6" fill="#C6F36B" />
          <rect x="308" y="47" width="54" height="10" fill="#3156D8" />

          <rect x="58" y="82" width="194" height="108" fill="#F2F4F7" stroke="#DCE1E8" />
          <rect x="72" y="96" width="110" height="8" fill="#191E26" />
          <rect x="72" y="114" width="166" height="20" fill="#FFFFFF" stroke="#DCE1E8" />
          <rect x="72" y="142" width="166" height="20" fill="#FFFFFF" stroke="#DCE1E8" />
          <rect x="72" y="170" width="90" height="10" fill="#3156D8" />

          <rect x="266" y="82" width="96" height="50" fill="#191E26" />
          <rect x="278" y="96" width="44" height="6" fill="#C6F36B" />
          <rect x="278" y="110" width="72" height="4" fill="#AEB6C2" />

          <rect x="266" y="142" width="96" height="48" fill="#F2F4F7" stroke="#DCE1E8" />
          <rect x="278" y="156" width="58" height="6" fill="#191E26" />
          <rect x="278" y="170" width="70" height="4" fill="#3156D8" />
          <text x="44" y="228" fill="#AEB6C2" className="font-mono text-[10px]">Stage 04 · Connected frontend, API, database, and tests</text>
        </g>
      )}

      {visualState === 'evolution' && (
        <g>
          <path
            d="M 48 182 C 118 176, 152 146, 206 128 C 260 110, 304 72, 372 56"
            fill="none"
            stroke="#C6F36B"
            strokeWidth="2.5"
          />
          <circle cx="88" cy="172" r="5" fill="#191E26" stroke="#C6F36B" strokeWidth="2" />
          <circle cx="206" cy="128" r="5" fill="#191E26" stroke="#3156D8" strokeWidth="2" />
          <circle cx="318" cy="74" r="5" fill="#C6F36B" stroke="#191E26" strokeWidth="2" />
          <line x1="88" y1="177" x2="88" y2="202" stroke="#AEB6C2" strokeDasharray="3 3" />
          <line x1="206" y1="133" x2="206" y2="202" stroke="#AEB6C2" strokeDasharray="3 3" />
          <line x1="318" y1="79" x2="318" y2="202" stroke="#AEB6C2" strokeDasharray="3 3" />
          <text x="72" y="156" fill="#FFFFFF" className="font-mono text-[10px]">Release</text>
          <text x="184" y="112" fill="#FFFFFF" className="font-mono text-[10px]">Learn</text>
          <text x="298" y="58" fill="#C6F36B" className="font-mono text-[10px]">Refine</text>
          <text x="44" y="228" fill="#AEB6C2" className="font-mono text-[10px]">Stage 05 · Monitoring, maintenance, and continuous refinement</text>
        </g>
      )}
    </motion.svg>
  );
}

export function BuildProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = BUILD_STAGES[activeIndex];

  return (
    <section
      id="build-process"
      className="bg-[#191E26] text-white border-y border-[#232A35] py-20 lg:py-28"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#C6F36B] mb-3">The Build Process</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.12]">
              From first principle to finished product.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#AEB6C2] max-w-md leading-relaxed">
            A five-stage progression that turns an unclear requirement into a defined system,
            tested software, and ongoing improvement.
          </p>
        </div>

        {/* Desktop horizontal selector */}
        <div
          className="hidden md:grid grid-cols-5 border-b border-white/10"
          role="tablist"
          aria-label="Product engineering stages"
        >
          {BUILD_STAGES.map((stage, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`stage-panel-${stage.id}`}
                onClick={() => setActiveIndex(idx)}
                className={`text-left py-6 pr-5 transition-colors cursor-pointer relative ${
                  active ? 'text-white' : 'text-[#AEB6C2] hover:text-white'
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums block mb-2 ${
                    active ? 'text-[#C6F36B]' : 'text-[#AEB6C2]'
                  }`}
                >
                  Stage {stage.stageNumber}
                </span>
                <span className="font-display text-lg font-semibold block">{stage.title}</span>
                {active && (
                  <motion.span
                    layoutId="process-active-bar"
                    className="absolute left-0 right-4 bottom-0 h-[2px] bg-[#C6F36B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active stage detail view (desktop) */}
        <div
          id={`stage-panel-${current.id}`}
          role="tabpanel"
          className="hidden md:grid grid-cols-12 gap-10 pt-12 items-center"
        >
          <div className="col-span-5">
            <p className="font-mono text-xs text-[#C6F36B] tabular-nums mb-3">
              Stage {current.stageNumber} of 05
            </p>
            <h3 className="font-display text-3xl font-semibold mb-3">{current.title}</h3>
            <p className="text-base text-white/90 font-medium mb-4">{current.subtitle}</p>
            <p className="text-sm text-[#AEB6C2] leading-relaxed mb-8">{current.description}</p>
            <div className="border-t border-white/10 pt-5">
              <p className="font-mono text-xs text-[#AEB6C2] mb-3">Typical outputs</p>
              <ul className="space-y-2 text-sm text-[#F2F4F7]">
                {current.outputs.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-[#C6F36B] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center gap-3 mt-8">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + BUILD_STAGES.length) % BUILD_STAGES.length)
                }
                className="px-4 py-2 text-xs font-medium border border-white/20 text-white hover:border-white transition-colors cursor-pointer"
              >
                Previous stage
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % BUILD_STAGES.length)}
                className="px-4 py-2 text-xs font-medium bg-[#3156D8] text-white hover:bg-[#2645B5] transition-colors cursor-pointer"
              >
                Next stage
              </button>
            </div>
          </div>

          <div className="col-span-7 border border-white/10 bg-[#232A35]/40 p-4">
            <AnimatePresence mode="wait">
              <StageIllustration key={current.visualState} visualState={current.visualState} />
            </AnimatePresence>
            <p className="text-xs font-mono text-[#AEB6C2] pt-3 px-1">{current.note}</p>
          </div>
        </div>

        {/* Mobile vertical sequence */}
        <div className="md:hidden divide-y divide-white/10 pt-4">
          {BUILD_STAGES.map((stage) => (
            <div key={stage.id} className="py-8 space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#C6F36B] tabular-nums">
                  {stage.stageNumber}
                </span>
                <h3 className="font-display text-2xl font-semibold">{stage.title}</h3>
              </div>
              <p className="text-sm text-[#AEB6C2] leading-relaxed">{stage.description}</p>
              <div className="border border-white/10 p-2">
                <StageIllustration visualState={stage.visualState} />
              </div>
              <p className="text-xs font-mono text-[#AEB6C2]">
                Outputs: {stage.outputs.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
