import { SITE_CONFIG } from './siteConfig';

export type ProjectClassification =
  | 'Demonstration Project'
  | 'Concept Project'
  | 'Experimental Prototype'
  | 'Internal Product'
  | 'Actual Client Project';

export interface WorkCaseStudy {
  slug: string;
  index: string;
  title: string;
  category: string;
  classification: ProjectClassification;
  status: string;
  image?: string;
  diagramAccent: 'cobalt' | 'lime' | 'graphite';
  homePreview: string;
  summary: string;
  background: string;
  challenge: string;
  objective: string;
  users: string[];
  designDirection: string;
  designDecisions: string[];
  scope: string[];
  stack: string[];
  architecture: string[];
  technicalConsiderations: string[];
  lessonsLearned: string[];
  outcomeNote: string;
  disclaimer: string;
  relatedServiceSlugs: string[];
  relatedInsightSlugs: string[];
}

export const WORK_PROJECTS: WorkCaseStudy[] = [
  {
    slug: 'modular-operations-console',
    index: '01',
    title: 'Modular Operations Console',
    category: 'Business Software',
    classification: 'Demonstration Project',
    status: 'Illustrative Case Study',
    image: SITE_CONFIG.images.workOpsPlatform,
    diagramAccent: 'cobalt',
    homePreview: 'Replacing scattered order spreadsheets with a structured dispatch and exception console.',
    summary:
      'A structured operational workspace showing how dispatch, inventory exceptions, and approval steps can replace fragmented spreadsheets.',
    background:
      'Built as an internal reference blueprint demonstrating how mid-sized manufacturing or distribution teams can transition off shared spreadsheets without introducing cluttered ERP screens.',
    challenge:
      'Mid-sized operations teams frequently coordinate daily orders across disconnected spreadsheets, email threads, and messaging groups—causing version conflicts and slow status visibility.',
    objective:
      'Demonstrate a calm, keyboard-friendly browser workspace organized around real operational states rather than crowded charts.',
    users: ['Dispatch coordinators', 'Store & inventory supervisors', 'Operations managers'],
    designDirection:
      'Cool neutral grid framing, high-contrast tabular records, concise inline filters, and deliberate cobalt highlights exclusively for pending decisions.',
    designDecisions: [
      'Grouped exception queues ahead of general order lists so urgent items surface without digging.',
      'Chose tabular record density with explicit state labels instead of heavy pie charts.',
      'Kept inline note editing tied directly to state transitions to preserve accountability.',
    ],
    scope: [
      'Role-aware order and dispatch board',
      'Structured exception tracking and handoff notes',
      'Filterable audit log of state changes',
      'CSV export and printable dispatch sheets',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    architecture: [
      'Browser SPA communicating with a typed REST API layer',
      'Relational PostgreSQL schema separating orders, line items, and state events',
      'Server-side validation enforcing legal workflow transitions',
      'Optimistic UI updates paired with deterministic error recovery',
    ],
    technicalConsiderations: [
      'Preventing simultaneous edit overwrites using versioned row updates.',
      'Keeping CSV exports consistent with active UI filter predicates.',
    ],
    lessonsLearned: [
      'Operators benefit more from transparent state history than decorative summary widgets.',
      'Designing exception paths early prevents hidden manual side-channels later.',
    ],
    outcomeNote:
      'Prepared as an illustrative demonstration of workflow architecture and interface structure. No external client deployment or commercial metric is claimed.',
    disclaimer:
      `This entry is a Demonstration Project authored by ${SITE_CONFIG.brandName} to show engineering approach and interface design. Replace or archive when verified client case studies are published.`,
    relatedServiceSlugs: ['software-engineering', 'ui-ux-design'],
    relatedInsightSlugs: ['designing-better-business-workflows', 'choosing-the-right-database'],
  },
  {
    slug: 'structured-learning-workspace',
    index: '02',
    title: 'Structured Learning Workspace',
    category: 'Education Platform',
    classification: 'Concept Project',
    status: 'Concept Study',
    image: SITE_CONFIG.images.workLearningSystem,
    diagramAccent: 'graphite',
    homePreview: 'A distraction-free course, assignment, and rubric feedback workspace built for all devices.',
    summary:
      'A calm course and assessment platform concept designed to keep curriculum progression, exercises, and instructor feedback easy to follow.',
    background:
      'Conceived as an editorial alternative to noisy academic portals—prioritizing reading clarity, straightforward progress indicators, and mobile accessibility.',
    challenge:
      'Many learning portals overwhelm students with cluttered menus, inconsistent course modules, and buried feedback threads.',
    objective:
      'Explore an editorial, distraction-free learning structure that works equally well on a desktop browser and a mid-range smartphone.',
    users: ['Learners & students', 'Course instructors & mentors', 'Curriculum administrators'],
    designDirection:
      'Notebook-inspired typographic hierarchy, clear chapter sequencing, generous reading measure, and minimal interface chrome around lessons.',
    designDecisions: [
      'Limited lesson reading width to ~68 characters for comfortable long-form comprehension.',
      'Placed mentor rubric feedback adjacent to submitted work instead of separate message tabs.',
    ],
    scope: [
      'Module and lesson navigation with progress tracking',
      'Structured rubric-based assignment submission flow',
      'Instructor review queue with inline annotation support',
      'Offline-friendly reading state for unstable connections',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis'],
    architecture: [
      'Content-separated curriculum schema supporting draft and published states',
      'Role-based access distinguishing learners, mentors, and administrators',
      'Background job queue handling notification digests and export tasks',
      'Responsive media pipeline sizing diagrams and attachments per device',
    ],
    technicalConsiderations: [
      'Caching static course reading views while keeping submission writes strictly consistent.',
      'Graceful recovery if learners lose connectivity mid-assignment.',
    ],
    lessonsLearned: [
      'Removing sidebar noise dramatically improves focus on actual lesson content.',
      'Draft vs published separation is essential for instructors editing live cohorts.',
    ],
    outcomeNote:
      'Created as a Concept Project illustrating product thinking for educational software. Not affiliated with any external institution.',
    disclaimer:
      'Concept Project only. No institutional partnership, student count, or commercial usage metric is claimed.',
    relatedServiceSlugs: ['product-development', 'web-development'],
    relatedInsightSlugs: ['plan-a-minimum-viable-product'],
  },
  {
    slug: 'clinic-scheduling-interface',
    index: '03',
    title: 'Clinic Administration Interface',
    category: 'Healthcare Application',
    classification: 'Concept Project',
    status: 'Concept Study',
    image: SITE_CONFIG.images.workClinicalInterface,
    diagramAccent: 'cobalt',
    homePreview: 'Calm appointment scheduling and front-desk coordination designed for rapid legibility.',
    summary:
      'An interface exploration for front-desk scheduling, intake tracking, and calm appointment coordination with strong readability.',
    background:
      'Explores how reducing visual density and tightening permission boundaries can make everyday clinic desk coordination calmer and less error-prone.',
    challenge:
      'Reception and coordination desks juggle walk-ins, follow-ups, and cancellations under time pressure where dense legacy screens invite mistakes.',
    objective:
      'Sketch a legible, accessible scheduling interface that clarifies queue status, conflict alerts, and daily handoffs at a glance.',
    users: ['Front-desk coordinators', 'Practitioners', 'Clinic administrators'],
    designDirection:
      'High-contrast typography, unboxed metadata separators, generous touch targets for tablet stations, and restrained semantic state indicators.',
    designDecisions: [
      'Paired colour status changes with explicit text labels for quick recognition under bright desk lighting.',
      'Enforced clear separation between scheduling metadata and restricted clinical notes.',
    ],
    scope: [
      'Day and practitioner schedule views with conflict warnings',
      'Lightweight intake checklist and status progression',
      'Role-scoped view separating scheduling from sensitive records',
      'Keyboard-first quick booking flow',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    architecture: [
      'Strict server-side authorization isolating administrative vs. clinical endpoints',
      'Transactional booking constraints preventing double-allocated slots',
      'Audit logging model recording schedule modifications',
      'Accessible keyboard navigation and screen-reader announcements',
    ],
    technicalConsiderations: [
      'Using database-level exclusion/locking rules to stop simultaneous double-bookings.',
      'Designing quick keyboard shortcuts for repeat rescheduling tasks.',
    ],
    lessonsLearned: [
      'Front-desk staff prioritize immediate clarity around slot conflicts over broad monthly calendars.',
    ],
    outcomeNote:
      'Designed as an illustrative Concept Project focusing on clarity and responsible data separation in healthcare administration.',
    disclaimer:
      'Concept Project only. Not a certified medical device and not deployed in a clinical setting.',
    relatedServiceSlugs: ['ui-ux-design', 'software-engineering'],
    relatedInsightSlugs: ['build-software-that-can-be-maintained'],
  },
  {
    slug: 'document-review-pipeline',
    index: '04',
    title: 'Assisted Document Review Pipeline',
    category: 'AI-Enabled Interface',
    classification: 'Experimental Prototype',
    status: 'Prototype Exploration',
    image: SITE_CONFIG.images.workAiDocFlow,
    diagramAccent: 'lime',
    homePreview: 'Side-by-side PDF extraction paired with human review instead of blind automation.',
    summary:
      'An experimental prototype examining how structured extraction and human verification can work together on routine business PDFs.',
    background:
      'Created to test practical UI and backend safety patterns for AI-assisted data entry where accuracy matters more than flashy autonomous claims.',
    challenge:
      'Teams spend hours re-keying structured fields from vendor invoices, forms, and inspection reports—yet blind automation introduces silent errors.',
    objective:
      'Prototype a side-by-side review screen where extracted fields are linked to their source region, flagged for confidence, and confirmed by a person.',
    users: ['Accounts & operations analysts', 'Data review leads'],
    designDirection:
      'Technical vellum split-view pairing the original source document with a clean, editable structured form and explicit approval controls.',
    designDecisions: [
      'Always display original document side-by-side with extracted values so reviewers never trust blind text.',
      'Flag missing or schema-invalid outputs explicitly for manual completion.',
    ],
    scope: [
      'Document upload and queued text extraction workflow',
      'Schema-validated JSON extraction through a server-side proxy',
      'Side-by-side human verification and inline correction',
      'Traceable export of approved records to downstream systems',
    ],
    stack: ['Python', 'Express', 'React', 'TypeScript', 'LLM APIs'],
    architecture: [
      'Server-side orchestration keeping model credentials out of the browser',
      'Schema validation rejecting malformed automated outputs',
      'Deterministic fallback sending ambiguous items to manual entry',
      'Immutable original document storage linked to edited field records',
    ],
    technicalConsiderations: [
      'Isolating model latency behind asynchronous processing queues.',
      'Maintaining strict audit separation between raw model draft and approved human edit.',
    ],
    lessonsLearned: [
      'Human-in-the-loop ergonomics drive real adoption far more than prompt tweaking alone.',
    ],
    outcomeNote:
      'Maintained as an Experimental Prototype to demonstrate human-in-the-loop AI design patterns.',
    disclaimer:
      'Experimental Prototype only. No accuracy percentage, client savings, or production deployment is claimed.',
    relatedServiceSlugs: ['ai-automation', 'software-engineering'],
    relatedInsightSlugs: ['why-software-architecture-matters'],
  },
  {
    slug: 'field-inspection-mobile-concept',
    index: '05',
    title: 'Field Inspection Mobile App',
    category: 'Mobile Application',
    classification: 'Concept Project',
    status: 'Concept Study',
    diagramAccent: 'graphite',
    homePreview: 'Offline-first mobile inspection checklists designed for low-signal industrial sites.',
    summary:
      'A mobile-first checklist and photographic evidence workflow conceptualized for industrial site inspections under variable connectivity.',
    background:
      'Inspired by practical shop-floor and site-visit conditions where paper clipboards survive largely because always-online mobile apps stall.',
    challenge:
      'Paper checklists delay issue reporting and force engineers to transcribe notes again at a desk, while always-online apps stall in low-signal zones.',
    objective:
      'Map a crisp, one-handed mobile workflow with clear local saving, sync status visibility, and structured issue tagging.',
    users: ['Site & quality inspectors', 'Plant & safety supervisors'],
    designDirection:
      'Large touch targets, single-column sequential steps, explicit sync labels, and minimal battery-draining animation.',
    designDecisions: [
      'Made local saving automatic on every input change so interrupted walks never lose data.',
      'Used explicit text labels for Pending Sync vs Synced instead of colour-only icons.',
    ],
    scope: [
      'Template-driven inspection checklist',
      'Offline-ready local draft persistence',
      'Background sync queue with retry feedback',
      'Summary PDF generation on submission',
    ],
    stack: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL'],
    architecture: [
      'Local SQLite/storage queue preserving entries until acknowledged',
      'Idempotent upload endpoints preventing duplicate submissions',
      'Image compression before network transfer',
      'Conflict resolution notes when templates update mid-inspection',
    ],
    technicalConsiderations: [
      'Generating stable client UUIDs so retried uploads map safely to one record.',
      'Balancing image resolution with limited cellular upload bandwidth.',
    ],
    lessonsLearned: [
      'Offline-first architecture must be designed in step one—bolting it on later is painful.',
    ],
    outcomeNote:
      'Concept Project prepared to demonstrate offline-aware mobile workflow planning.',
    disclaimer:
      'Concept Project only. Not deployed for an external client.',
    relatedServiceSlugs: ['mobile-development', 'product-development'],
    relatedInsightSlugs: ['what-happens-after-software-deployment'],
  },
  {
    slug: 'enterprise-approval-workflow',
    index: '06',
    title: 'Enterprise Approval Workflow',
    category: 'Enterprise Workflow',
    classification: 'Demonstration Project',
    status: 'Illustrative Case Study',
    diagramAccent: 'cobalt',
    homePreview: 'Rule-based request routing and clear decision timelines across internal departments.',
    summary:
      'A clean internal request and multi-stage approval system showing rule-based routing, clear ownership, and concise reporting.',
    background:
      'Demonstrates how multi-department organizations can replace opaque email approvals with a single clear request timeline.',
    challenge:
      'Purchase requests, vendor onboarding, and policy exceptions routinely stall because nobody can see which stage owns the next action.',
    objective:
      'Demonstrate a transparent request timeline where submitters, reviewers, and finance teams share a single source of truth.',
    users: ['Request submitters', 'Department reviewers', 'Finance & operations teams'],
    designDirection:
      'Horizontal stage progression, clear decision history, unboxed metadata lines, and straightforward comment threads.',
    designDecisions: [
      'Displayed exact pending owner and elapsed waiting days directly on every active row.',
      'Allowed requesting clarification without forcing submitters to cancel and restart.',
    ],
    scope: [
      'Structured request intake forms tailored by category',
      'Configurable sequential and parallel approval rules',
      'Delegation and reminder handling for pending steps',
      'Exportable monthly cycle-time summary',
    ],
    stack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Redis'],
    architecture: [
      'Explicit state-machine table governing valid approval transitions',
      'Signed action links verified against active session permissions',
      'Scheduled worker surfacing overdue approvals cleanly',
      'Role-scoped query layer keeping department records separated',
    ],
    technicalConsiderations: [
      'Supporting temporary reviewer delegation without weakening audit history.',
      'Keeping rule definitions readable to operations leads as policies change.',
    ],
    lessonsLearned: [
      'Handling clarification loops cleanly prevents the messy email side-threads approvals try to replace.',
    ],
    outcomeNote:
      'Demonstration Project outlining how internal workflow systems can be structured clearly.',
    disclaimer:
      'Demonstration Project only. No enterprise client name or SLA metric is claimed.',
    relatedServiceSlugs: ['software-engineering', 'product-development'],
    relatedInsightSlugs: ['designing-better-business-workflows'],
  },
];

export function getWorkBySlug(slug: string): WorkCaseStudy | undefined {
  return WORK_PROJECTS.find((p) => p.slug === slug);
}
