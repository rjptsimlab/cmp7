import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, ArrowRight } from 'lucide-react';
import {
  PLANNER_BUSINESS_TYPES,
  PLANNER_PROBLEMS,
  PLANNER_USERS,
  PLANNER_PLATFORMS,
  PLANNER_FEATURES,
} from '../data/interactive';

export function ProductPlanner() {
  const [businessType, setBusinessType] = useState<string>('operations');
  const [problem, setProblem] = useState<string>('spreadsheets');
  const [targetUser, setTargetUser] = useState<string>('internal');
  const [platforms, setPlatforms] = useState<string[]>(['web', 'admin']);
  const [features, setFeatures] = useState<string[]>(['roles', 'reporting']);

  const toggleItem = (list: string[], setList: (next: string[]) => void, id: string) => {
    if (list.includes(id)) {
      if (list.length > 1) setList(list.filter((item) => item !== id));
    } else {
      setList([...list, id]);
    }
  };

  const reset = () => {
    setBusinessType('operations');
    setProblem('spreadsheets');
    setTargetUser('internal');
    setPlatforms(['web', 'admin']);
    setFeatures(['roles', 'reporting']);
  };

  // Derive illustrative product outline from selections
  const modules: string[] = ['Core record management & search'];
  if (problem === 'spreadsheets' || problem === 'legacy') modules.push('Data import & migration helper');
  if (problem === 'approvals' || features.includes('workflows')) modules.push('Multi-stage approval queue & history');
  if (problem === 'portal' || targetUser === 'customers') modules.push('Self-service external portal');
  if (problem === 'documents' || features.includes('ai_assist')) modules.push('Document upload & human-reviewed extraction');
  if (problem === 'new_product') modules.push('Focused MVP core user loop');
  if (features.includes('reporting')) modules.push('Summary views & CSV/PDF exports');
  if (platforms.includes('admin')) modules.push('Administration & configuration console');

  const components: string[] = ['Frontend interface', 'Validated API layer', 'Relational database'];
  if (platforms.includes('mobile')) components.push('Cross-platform mobile app (React Native / Flutter)');
  if (features.includes('roles')) components.push('Authentication & role-based access control');
  if (features.includes('offline')) components.push('Local device storage & background sync queue');
  if (features.includes('ai_assist')) components.push('Server-side AI integration proxy');

  const integrations: string[] = ['Email or notification service'];
  if (features.includes('payments')) integrations.push('Payment gateway & invoicing webhooks');
  if (businessType === 'operations' || businessType === 'commerce') {
    integrations.push('ERP, inventory, or accounting exports');
  }
  if (platforms.includes('api')) integrations.push('External partner REST API endpoints');
  if (features.includes('ai_assist')) integrations.push('Managed LLM API behind server validation');

  const considerations: string[] = [
    'Confirm which parts of the current workflow are essential for release one.',
  ];
  if (businessType === 'healthcare' || businessType === 'enterprise') {
    considerations.push('Review data privacy, retention rules, and role visibility upfront.');
  }
  if (features.includes('offline')) {
    considerations.push('Plan conflict handling when two devices edit the same record.');
  }
  if (features.includes('ai_assist')) {
    considerations.push('Include manual override steps so automated outputs stay verifiable.');
  }
  if (problem === 'legacy') {
    considerations.push('Stage data migration incrementally to avoid halting daily operations.');
  }

  return (
    <section id="product-planner" className="bg-[#F2F4F7] border-b border-[#DCE1E8] py-20 lg:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#3156D8] mb-3">
              Product Thinking in Practice · Illustrative Planning Tool
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#191E26]">
              Before we build, we make sense of the problem.
            </h2>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2 text-xs font-medium border border-[#DCE1E8] bg-white text-[#191E26] hover:border-[#191E26] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset selections
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inputs */}
          <div className="lg:col-span-7 bg-white border border-[#DCE1E8] p-6 sm:p-8 space-y-7">
            <div>
              <p className="font-mono text-xs text-[#525D6D] mb-3">01. Business context</p>
              <div className="flex flex-wrap gap-2">
                {PLANNER_BUSINESS_TYPES.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBusinessType(opt.id)}
                    aria-pressed={businessType === opt.id}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                      businessType === opt.id
                        ? 'bg-[#191E26] text-white border-[#191E26]'
                        : 'bg-white text-[#191E26] border-[#DCE1E8] hover:border-[#3156D8]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs text-[#525D6D] mb-3">02. Primary problem to solve</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PLANNER_PROBLEMS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setProblem(opt.id)}
                    aria-pressed={problem === opt.id}
                    className={`px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                      problem === opt.id
                        ? 'bg-[#3156D8] text-white border-[#3156D8]'
                        : 'bg-white text-[#191E26] border-[#DCE1E8] hover:border-[#3156D8]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs text-[#525D6D] mb-3">03. Primary users</p>
              <div className="flex flex-wrap gap-2">
                {PLANNER_USERS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTargetUser(opt.id)}
                    aria-pressed={targetUser === opt.id}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                      targetUser === opt.id
                        ? 'bg-[#191E26] text-white border-[#191E26]'
                        : 'bg-white text-[#191E26] border-[#DCE1E8] hover:border-[#3156D8]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs text-[#525D6D] mb-3">04. Target platforms (select one or more)</p>
              <div className="flex flex-wrap gap-2">
                {PLANNER_PLATFORMS.map((opt) => {
                  const selected = platforms.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleItem(platforms, setPlatforms, opt.id)}
                      aria-pressed={selected}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#3156D8] text-white border-[#3156D8]'
                          : 'bg-white text-[#191E26] border-[#DCE1E8] hover:border-[#3156D8]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs text-[#525D6D] mb-3">05. Helpful capabilities (select one or more)</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PLANNER_FEATURES.map((opt) => {
                  const selected = features.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleItem(features, setFeatures, opt.id)}
                      aria-pressed={selected}
                      className={`px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#191E26] text-white border-[#191E26]'
                          : 'bg-white text-[#191E26] border-[#DCE1E8] hover:border-[#3156D8]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Derived outline */}
          <div className="lg:col-span-5 bg-[#191E26] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#C6F36B] mb-2">Illustrative product outline</p>
              <h3 className="font-display text-2xl font-semibold mb-6">
                Starting structure to discuss
              </h3>

              <div className="space-y-5 text-sm">
                <div className="border-t border-white/10 pt-4">
                  <p className="font-mono text-xs text-[#AEB6C2] mb-2">Potential modules</p>
                  <ul className="space-y-1.5 text-[#F2F4F7]">
                    {modules.map((m) => (
                      <li key={m}>— {m}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="font-mono text-xs text-[#AEB6C2] mb-2">Suggested components</p>
                  <ul className="space-y-1.5 text-[#F2F4F7]">
                    {components.map((c) => (
                      <li key={c}>— {c}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="font-mono text-xs text-[#AEB6C2] mb-2">Possible integrations</p>
                  <ul className="space-y-1.5 text-[#F2F4F7]">
                    {integrations.map((i) => (
                      <li key={i}>— {i}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="font-mono text-xs text-[#AEB6C2] mb-2">Important considerations</p>
                  <ul className="space-y-1.5 text-[#AEB6C2]">
                    {considerations.map((c) => (
                      <li key={c}>— {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 space-y-4">
              <p className="text-xs text-[#AEB6C2] leading-relaxed">
                This exercise generates an illustrative starting outline for discussion—not an
                automated final technical assessment, quote, or delivery commitment.
              </p>
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] transition-colors"
              >
                Turn this into a project brief
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
