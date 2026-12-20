import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WORKBENCH_LAYERS } from '../data/interactive';

export function ProductWorkbench() {
  const [selectedId, setSelectedId] = useState<string>('api');
  const active = WORKBENCH_LAYERS.find((l) => l.id === selectedId) ?? WORKBENCH_LAYERS[0];
  const coreLayers = WORKBENCH_LAYERS.filter((l) => l.group === 'core');
  const supportingLayers = WORKBENCH_LAYERS.filter((l) => l.group === 'supporting');

  return (
    <section id="workbench" className="bg-white border-b border-[#DCE1E8] py-20 lg:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#3156D8] mb-3">
              Interactive Product Workbench · Illustrative Demonstration
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#191E26]">
              See how a digital product comes together.
            </h2>
          </div>
          <p className="text-sm text-[#525D6D] max-w-md leading-relaxed">
            Explore the layers of a conceptual software product. Real project architectures vary
            according to requirements, team size, and constraints.
          </p>
        </div>

        {/* System-flow path */}
        <div
          className="border border-[#DCE1E8] bg-[#F2F4F7] p-5 sm:p-7 mb-8 overflow-x-auto"
          aria-label="Conceptual system request flow"
        >
          <p className="font-mono text-xs text-[#525D6D] mb-4">
            Primary request path (select any component below)
          </p>
          <div className="flex items-center gap-2 sm:gap-3 min-w-[640px]">
            <div className="px-3.5 py-2.5 bg-white border border-[#DCE1E8] text-xs font-mono text-[#525D6D] whitespace-nowrap">
              User
            </div>
            <ArrowRight className="w-4 h-4 text-[#AEB6C2] shrink-0" aria-hidden="true" />
            {['interface', 'api', 'application', 'database'].map((id, idx) => {
              const layer = WORKBENCH_LAYERS.find((l) => l.id === id)!;
              const isSelected = selectedId === id;
              return (
                <div key={id} className="flex items-center gap-2 sm:gap-3 flex-1">
                  <button
                    type="button"
                    onClick={() => setSelectedId(id)}
                    className={`w-full px-3.5 py-2.5 text-left text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#191E26] text-white border-[#191E26]'
                        : 'bg-white text-[#191E26] border-[#DCE1E8] hover:border-[#3156D8]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] mr-2 ${
                        isSelected ? 'text-[#C6F36B]' : 'text-[#525D6D]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    {layer.shortLabel}
                  </button>
                  <ArrowRight className="w-4 h-4 text-[#AEB6C2] shrink-0" aria-hidden="true" />
                </div>
              );
            })}
            <div className="px-3.5 py-2.5 bg-white border border-[#DCE1E8] text-xs font-mono text-[#525D6D] whitespace-nowrap">
              Response
            </div>
          </div>
        </div>

        {/* Main workbench grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Layer selector */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs text-[#525D6D] mb-3">Core layers</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 divide-y divide-[#DCE1E8] border-y border-[#DCE1E8]">
                {coreLayers.map((layer) => {
                  const isActive = layer.id === selectedId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedId(layer.id)}
                      aria-pressed={isActive}
                      className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#3156D8] text-white'
                          : 'bg-white text-[#191E26] hover:bg-[#F2F4F7]'
                      }`}
                    >
                      <span className="font-display text-sm font-semibold">{layer.label}</span>
                      <span
                        className={`font-mono text-[11px] whitespace-nowrap ${
                          isActive ? 'text-white/90' : 'text-[#525D6D]'
                        }`}
                      >
                        {layer.flowStep}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs text-[#525D6D] mb-3">Supporting &amp; external layers</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 divide-y divide-[#DCE1E8] border-y border-[#DCE1E8]">
                {supportingLayers.map((layer) => {
                  const isActive = layer.id === selectedId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedId(layer.id)}
                      aria-pressed={isActive}
                      className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#191E26] text-white'
                          : 'bg-white text-[#191E26] hover:bg-[#F2F4F7]'
                      }`}
                    >
                      <span className="font-display text-sm font-semibold">{layer.label}</span>
                      <span
                        className={`font-mono text-[11px] whitespace-nowrap ${
                          isActive ? 'text-[#C6F36B]' : 'text-[#525D6D]'
                        }`}
                      >
                        {layer.flowStep}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Detail specification panel */}
          <motion.div
            key={active.id}
            initial={{ opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 border border-[#DCE1E8] bg-[#F2F4F7]/50 p-6 sm:p-8 lg:p-10"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-6 mb-6 border-b border-[#DCE1E8]">
              <div>
                <p className="font-mono text-xs text-[#3156D8] mb-1.5">
                  {active.group === 'core' ? 'Core system layer' : 'Supporting layer'} · {active.flowStep}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#191E26]">
                  {active.label}
                </h3>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-mono text-xs text-[#525D6D] mb-2">What it does</h4>
                <p className="text-sm sm:text-base text-[#191E26] leading-relaxed">{active.role}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#DCE1E8]">
                <div>
                  <h4 className="font-mono text-xs text-[#525D6D] mb-2">Why it exists</h4>
                  <p className="text-sm text-[#525D6D] leading-relaxed">{active.whyItExists}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-[#525D6D] mb-2">How it communicates</h4>
                  <p className="text-sm text-[#525D6D] leading-relaxed">{active.communication}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#DCE1E8]">
                <div>
                  <h4 className="font-mono text-xs text-[#525D6D] mb-2">Example technologies</h4>
                  <p className="text-sm font-medium text-[#191E26]">
                    {active.exampleTech.join(' · ')}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-[#525D6D] mb-2">Key engineering considerations</h4>
                  <ul className="space-y-1.5 text-sm text-[#525D6D]">
                    {active.considerations.map((c) => (
                      <li key={c}>— {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <p className="mt-8 pt-4 border-t border-[#DCE1E8] text-xs font-mono text-[#525D6D]">
              Note: This workbench is an illustrative educational model, not a fixed blueprint for
              every project.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
