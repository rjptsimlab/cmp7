import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface BlueprintNode {
  id: string;
  code: string;
  label: string;
  shortDesc: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

const NODES: BlueprintNode[] = [
  {
    id: 'ui',
    code: '01',
    label: 'User Interface',
    shortDesc: 'Accessible web and mobile screens where people read, decide, and act.',
    x: 42,
    y: 44,
    w: 170,
    h: 72,
  },
  {
    id: 'logic',
    code: '02',
    label: 'Application Logic',
    shortDesc: 'Domain rules, state transitions, and predictable workflow execution.',
    x: 278,
    y: 44,
    w: 170,
    h: 72,
  },
  {
    id: 'data',
    code: '03',
    label: 'Data Layer',
    shortDesc: 'Structured relational or document storage built for integrity and backups.',
    x: 278,
    y: 162,
    w: 170,
    h: 72,
  },
  {
    id: 'integrations',
    code: '04',
    label: 'Integrations',
    shortDesc: 'API adapters connecting payments, email, ERPs, and external services.',
    x: 42,
    y: 162,
    w: 170,
    h: 72,
  },
  {
    id: 'automation',
    code: '05',
    label: 'Automation',
    shortDesc: 'Scheduled jobs, notifications, and human-reviewed AI workflows.',
    x: 42,
    y: 280,
    w: 170,
    h: 72,
  },
  {
    id: 'infra',
    code: '06',
    label: 'Infrastructure',
    shortDesc: 'Containers, HTTPS routing, monitoring, and repeatable release pipelines.',
    x: 278,
    y: 280,
    w: 170,
    h: 72,
  },
];

const CONNECTORS = [
  { from: 'ui', to: 'logic', d: 'M 212 80 L 278 80' },
  { from: 'logic', to: 'data', d: 'M 363 116 L 363 162' },
  { from: 'ui', to: 'integrations', d: 'M 127 116 L 127 162' },
  { from: 'integrations', to: 'data', d: 'M 212 198 L 278 198' },
  { from: 'integrations', to: 'automation', d: 'M 127 234 L 127 280' },
  { from: 'data', to: 'infra', d: 'M 363 234 L 363 280' },
  { from: 'automation', to: 'infra', d: 'M 212 316 L 278 316' },
];

export function HeroBlueprint() {
  const [selectedId, setSelectedId] = useState<string>('logic');
  const [assembled, setAssembled] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  const selected = NODES.find((n) => n.id === selectedId) ?? NODES[0];

  return (
    <div className="bg-white border border-[#DCE1E8] flex flex-col justify-between h-full">
      {/* Top interactive toolbar */}
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#DCE1E8] bg-[#F2F4F7]/60">
        <span className="font-mono text-xs text-[#525D6D] tabular-nums">
          Illustrative product blueprint
        </span>
        <div className="flex items-center gap-1 p-0.5 bg-white border border-[#DCE1E8]">
          <button
            type="button"
            onClick={() => setAssembled(false)}
            className={`px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              !assembled
                ? 'bg-[#191E26] text-white'
                : 'text-[#525D6D] hover:text-[#191E26]'
            }`}
          >
            Exploded view
          </button>
          <button
            type="button"
            onClick={() => setAssembled(true)}
            className={`px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              assembled
                ? 'bg-[#3156D8] text-white'
                : 'text-[#525D6D] hover:text-[#191E26]'
            }`}
          >
            Assembled
          </button>
        </div>
      </div>

      {/* Interactive SVG schematic */}
      <div className="relative p-4 sm:p-6 workshop-grid-bg flex-1 flex items-center justify-center">
        <svg
          viewBox="0 0 490 396"
          className="w-full h-auto max-w-[560px]"
          role="group"
          aria-label="Interactive product architecture diagram showing User Interface, Application Logic, Data Layer, Integrations, Automation, and Infrastructure"
        >
          {/* Outer drafting reference frame */}
          <rect
            x="16"
            y="16"
            width="458"
            height="364"
            fill="none"
            stroke="#DCE1E8"
            strokeWidth="1"
            strokeDasharray="3 5"
          />

          {/* Connector lines */}
          {CONNECTORS.map((edge, idx) => {
            const isHighlighted =
              selectedId === edge.from || selectedId === edge.to;
            return (
              <motion.path
                key={`${edge.from}-${edge.to}`}
                d={edge.d}
                fill="none"
                stroke={isHighlighted ? '#3156D8' : '#AEB6C2'}
                strokeWidth={isHighlighted ? 2 : 1.25}
                strokeDasharray={assembled ? 'none' : '4 4'}
                initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
                animate={{
                  pathLength: assembled ? 1 : 0.72,
                  opacity: assembled ? (isHighlighted ? 1 : 0.75) : 0.45,
                }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            );
          })}

          {/* Component nodes */}
          {NODES.map((node) => {
            const isActive = node.id === selectedId;
            const offsetX = assembled
              ? 0
              : node.x < 200
              ? -12
              : 12;
            const offsetY = assembled
              ? 0
              : node.y < 100
              ? -10
              : node.y > 220
              ? 10
              : 0;

            return (
              <motion.g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.shortDesc}`}
                aria-pressed={isActive}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
                animate={{ x: offsetX, y: offsetY }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  fill={isActive ? '#191E26' : '#FFFFFF'}
                  stroke={isActive ? '#3156D8' : '#AEB6C2'}
                  strokeWidth={isActive ? 2 : 1}
                />
                {isActive && (
                  <rect
                    x={node.x + 12}
                    y={node.y + 12}
                    width="18"
                    height="3"
                    fill="#C6F36B"
                  />
                )}
                <text
                  x={node.x + node.w - 14}
                  y={node.y + 24}
                  textAnchor="end"
                  className="font-mono text-[10px] tabular-nums"
                  fill={isActive ? '#AEB6C2' : '#525D6D'}
                >
                  {node.code}
                </text>
                <text
                  x={node.x + 14}
                  y={node.y + 42}
                  className="font-display text-[13px] font-semibold"
                  fill={isActive ? '#FFFFFF' : '#191E26'}
                >
                  {node.label}
                </text>
                <rect
                  x={node.x + 14}
                  y={node.y + 52}
                  width={assembled ? 92 : 60}
                  height="3"
                  fill={isActive ? '#3156D8' : '#DCE1E8'}
                />
              </motion.g>
            );
          })}

          {/* Corner alignment marks */}
          <path d="M 16 28 L 16 16 L 28 16" fill="none" stroke="#191E26" strokeWidth="1.2" />
          <path d="M 462 16 L 474 16 L 474 28" fill="none" stroke="#191E26" strokeWidth="1.2" />
          <path d="M 16 368 L 16 380 L 28 380" fill="none" stroke="#191E26" strokeWidth="1.2" />
          <path d="M 462 380 L 474 380 L 474 368" fill="none" stroke="#191E26" strokeWidth="1.2" />
        </svg>
      </div>

      {/* Text alternative and live inspector strip */}
      <div className="border-t border-[#DCE1E8] bg-white px-5 py-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
          <p className="font-display text-sm font-semibold text-[#191E26]">
            {selected.code}. {selected.label}
          </p>
          <span className="font-mono text-[11px] text-[#525D6D]">
            Select any module to inspect
          </span>
        </div>
        <p className="text-sm text-[#525D6D] leading-relaxed">{selected.shortDesc}</p>
      </div>
    </div>
  );
}
