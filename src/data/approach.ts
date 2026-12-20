export interface LifecycleStep {
  step: string;
  phase: string;
  title: string;
  whatHappens: string;
  clientInput: string;
  artifact: string;
}

export interface GovernanceItem {
  title: string;
  summary: string;
  details: string[];
}

export interface CompanyFaq {
  question: string;
  answer: string;
}

export const DELIVERY_LIFECYCLE: LifecycleStep[] = [
  {
    step: '01',
    phase: 'Frame',
    title: 'Discovery & problem alignment',
    whatHappens: 'Interviews with decision makers and everyday operators to map current workarounds, bottlenecks, and desired outcomes.',
    clientInput: 'Share representative examples, existing tools, and real constraints.',
    artifact: 'Written problem framing brief',
  },
  {
    step: '02',
    phase: 'Frame',
    title: 'Requirement documentation',
    whatHappens: 'User roles, core workflows, data entities, and explicit non-goals are written in plain language everyone can inspect.',
    clientInput: 'Confirm operational rules and edge cases that must be preserved.',
    artifact: 'Structured requirements outline',
  },
  {
    step: '03',
    phase: 'Plan',
    title: 'Scope & milestone definition',
    whatHappens: 'Requirements are grouped into release-one essentials versus later phases so delivery stays predictable.',
    clientInput: 'Prioritize trade-offs across timeline, scope, and budget.',
    artifact: 'Milestone & acceptance checklist',
  },
  {
    step: '04',
    phase: 'Plan',
    title: 'Architecture planning',
    whatHappens: 'Choose proportionate frontend, backend, database, auth, and integration patterns along with key risks and mitigation.',
    clientInput: 'Share internal IT, hosting, or security preferences.',
    artifact: 'Architecture diagram & schema notes',
  },
  {
    step: '05',
    phase: 'Shape',
    title: 'Interface & prototype design',
    whatHappens: 'Wireframes and interactive prototypes cover primary flows alongside empty, loading, validation, and error states.',
    clientInput: 'Walk through the clickable prototype with real users where possible.',
    artifact: 'Interactive prototype & UI tokens',
  },
  {
    step: '06',
    phase: 'Build',
    title: 'Iterative engineering',
    whatHappens: 'Implementation progresses in reviewable increments with version control, code review, and regular staging builds.',
    clientInput: 'Test completed milestones promptly so feedback stays fresh.',
    artifact: 'Working staging builds & source code',
  },
  {
    step: '07',
    phase: 'Verify',
    title: 'Testing & quality verification',
    whatHappens: 'Unit, integration, functional, responsive, and accessibility checks verify critical journeys before launch.',
    clientInput: 'Complete user acceptance walkthrough against agreed checklist.',
    artifact: 'QA verification summary',
  },
  {
    step: '08',
    phase: 'Launch',
    title: 'Deployment & handover',
    whatHappens: 'Production environment setup, HTTPS, backups, environment secrets hygiene, and operational documentation.',
    clientInput: 'Provide domain, cloud access, or internal operator onboarding time.',
    artifact: 'Runbook & handover documentation',
  },
  {
    step: '09',
    phase: 'Sustain',
    title: 'Post-launch support & iteration',
    whatHappens: 'Monitor stability, apply dependency maintenance, fix defects, and plan measured improvements from real usage.',
    clientInput: 'Share recurring user feedback and evolving business goals.',
    artifact: 'Maintenance & improvement backlog',
  },
];

export const COLLABORATION_GOVERNANCE: GovernanceItem[] = [
  {
    title: 'Project communication',
    summary: 'Calm, written-first updates paired with focused review calls so decisions remain traceable.',
    details: [
      'Weekly progress note covering completed work, next steps, and open questions',
      'Shared issue tracker where priorities and comments stay tied to specific tasks',
      'Direct access to the engineers designing and building the system',
    ],
  },
  {
    title: 'Review cycles & demos',
    summary: 'Working software reviewed early and often rather than hidden until the final week.',
    details: [
      'Bi-weekly or milestone-based live staging walkthroughs',
      'Consolidated feedback windows so requirements stay coherent',
      'Written decision log recording agreed adjustments after each review',
    ],
  },
  {
    title: 'Change requests',
    summary: 'Priorities naturally evolve; handling changes openly protects both quality and schedule.',
    details: [
      'Every new request is evaluated for impact on effort, risk, and timeline',
      'Options are presented clearly: swap scope, defer to phase two, or extend schedule',
      'No silent scope drift or surprise architecture compromises',
    ],
  },
  {
    title: 'Client responsibilities',
    summary: 'Good software is a partnership between engineering craft and domain knowledge.',
    details: [
      'Designate one primary point of contact for timely clarifications',
      'Share real sample data, documents, or existing system access early',
      'Review prototypes and staging builds within agreed turnaround windows',
    ],
  },
];

export const ABOUT_COMPANY_FAQS: CompanyFaq[] = [
  {
    question: 'Are you an IT staffing agency or a product engineering company?',
    answer:
      'We are structured around product engineering—taking ownership of understanding the problem, shaping the interface and architecture, building the software carefully, and supporting its evolution.',
  },
  {
    question: 'Do you work with organizations outside Pune?',
    answer:
      'Yes. While our studio originates in Pune, Maharashtra, our written-first workflow and staging review process are designed to collaborate comfortably with teams across India and globally.',
  },
  {
    question: 'Can we verify your past clients, awards, or team size on this site?',
    answer:
      'By design, this site does not publish fabricated logos, awards, or team numbers. Verified company details, founder bios, and real client case studies are kept strictly separate from illustrative demonstration work.',
  },
  {
    question: 'What kind of project is the best fit to start with?',
    answer:
      'Projects with a clear operational or product problem—whether an internal workflow tool, a scoped MVP, a customer portal, or modernizing a spreadsheet-heavy process—are usually the strongest fit.',
  },
];
