export interface BusinessSolution {
  id: string;
  number: string;
  problemTitle: string;
  whyItOccurs: string;
  softwareApproach: string;
  systemComponents: string[];
  potentialBenefits: string[];
  considerations: string[];
  relatedServiceSlugs: string[];
  statusNote: string;
}

export interface IndustryProfile {
  id: string;
  number: string;
  name: string;
  context: string;
  challenges: string[];
  typicalUsers: string[];
  workflows: string[];
  digitalSystems: string[];
  integrations: string[];
  dataCompliance: string[];
  relatedServiceSlugs: string[];
}

export interface QualityPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  practices: string[];
}

export interface TechStackRow {
  technology: string;
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Databases' | 'AI' | 'Infrastructure' | 'Design';
  purpose: string;
  exampleApplication: string;
}

export const BUSINESS_SOLUTIONS: BusinessSolution[] = [
  {
    id: 'complex-operations',
    number: '01',
    problemTitle: 'Managing complex business operations',
    whyItOccurs:
      'Growing teams coordinate orders, assignments, inventory, and status checks across disconnected spreadsheets, email threads, and chat messages.',
    softwareApproach:
      'Consolidate operational records into a structured internal platform with explicit states, clear ownership, and filterable exception queues.',
    systemComponents: ['Role-aware web workspace', 'Relational database schema', 'Audit event log', 'CSV/PDF exports'],
    potentialBenefits: ['Fewer version conflicts across departments', 'Clearer visibility into pending items', 'Faster onboarding for new staff'],
    considerations: ['Map real exception paths before coding the main flow', 'Migrate legacy records in verified batches'],
    relatedServiceSlugs: ['software-engineering', 'ui-ux-design'],
    statusNote: 'Illustrative solution approach — custom scoped per organization.',
  },
  {
    id: 'manual-data-entry',
    number: '02',
    problemTitle: 'Reducing manual data entry',
    whyItOccurs:
      'Staff repeatedly re-key identical details from PDFs, scanned forms, emails, or vendor attachments into separate internal tools.',
    softwareApproach:
      'Pair structured intake forms with automated parsing or AI-assisted extraction followed by a fast human confirmation screen.',
    systemComponents: ['Document upload queue', 'Server-side extraction proxy', 'Schema validation rules', 'Side-by-side review UI'],
    potentialBenefits: ['Lower repetitive clerical effort', 'More consistent data formatting', 'Traceable link back to source documents'],
    considerations: ['Always keep a manual correction path for low-confidence fields', 'Protect sensitive document data during processing'],
    relatedServiceSlugs: ['ai-automation', 'software-engineering'],
    statusNote: 'Illustrative solution approach — human review recommended for critical entries.',
  },
  {
    id: 'disconnected-systems',
    number: '03',
    problemTitle: 'Connecting disconnected systems',
    whyItOccurs:
      'Accounting, CRM, inventory, scheduling, and customer communication tools evolve independently and stop sharing accurate updates.',
    softwareApproach:
      'Introduce clean API adapters, webhook listeners, and scheduled synchronization jobs with clear retry and failure reporting.',
    systemComponents: ['REST / webhook integration layer', 'Retry & dead-letter queue', 'Mapping configuration table', 'Sync monitoring view'],
    potentialBenefits: ['Reduced double entry', 'More reliable cross-tool reporting', 'Provider changes isolated behind adapters'],
    considerations: ['Make sync endpoints idempotent so retries never duplicate records', 'Verify webhook signatures on every inbound call'],
    relatedServiceSlugs: ['software-engineering', 'ai-automation'],
    statusNote: 'Illustrative solution approach — depends on target API availability.',
  },
  {
    id: 'digital-learning',
    number: '04',
    problemTitle: 'Managing digital learning',
    whyItOccurs:
      'Courses, assignments, assessments, and feedback get scattered across video links, shared folders, and messaging groups.',
    softwareApproach:
      'Organize content, learner progression, rubric-based reviews, and instructor queues inside a calm, mobile-friendly workspace.',
    systemComponents: ['Structured curriculum CMS', 'Assessment & rubric engine', 'Mentor review queue', 'Responsive mobile web/app'],
    potentialBenefits: ['Predictable learning progression', 'Easier feedback turnaround', 'Centralized completion records'],
    considerations: ['Support mid-range smartphones and modest bandwidth', 'Keep instructor authoring straightforward'],
    relatedServiceSlugs: ['web-development', 'mobile-development'],
    statusNote: 'Illustrative solution approach — no commercial LMS claimed.',
  },
  {
    id: 'customer-experiences',
    number: '05',
    problemTitle: 'Improving customer experiences',
    whyItOccurs:
      'Customers must call or email simply to check order status, download documents, book slots, or update basic account details.',
    softwareApproach:
      'Build a focused self-service portal offering accurate real-time statuses, clear document access, and simple request submission.',
    systemComponents: ['Authenticated customer portal', 'Status timeline API', 'Notification service', 'Mobile-first responsive UI'],
    potentialBenefits: ['Fewer repetitive support follow-ups', '24/7 access to accurate updates', 'Clearer interaction history'],
    considerations: ['Keep login friction low without sacrificing account safety', 'Design clear empty and error states'],
    relatedServiceSlugs: ['web-development', 'ui-ux-design'],
    statusNote: 'Illustrative solution approach — tailored to service model.',
  },
  {
    id: 'internal-workflows',
    number: '06',
    problemTitle: 'Organizing internal approval workflows',
    whyItOccurs:
      'Purchase requests, vendor approvals, leave reviews, or policy exceptions stall silently in email chains without visible ownership.',
    softwareApproach:
      'Model explicit state transitions with assigned reviewers, delegation rules, automated nudges, and an immutable decision log.',
    systemComponents: ['Dynamic request intake forms', 'Rule-based routing engine', 'Reminder scheduler', 'Decision audit trail'],
    potentialBenefits: ['Clear accountability at every step', 'Traceable compliance history', 'Shorter wait times caused by missed emails'],
    considerations: ['Handle reviewer absence and reassignment upfront', 'Allow requesting clarification without restarting'],
    relatedServiceSlugs: ['software-engineering', 'product-development'],
    statusNote: 'Illustrative solution approach — scoped to internal hierarchy.',
  },
  {
    id: 'business-information',
    number: '07',
    problemTitle: 'Understanding business information',
    whyItOccurs:
      'Leaders wait days for someone to merge exports from multiple sheets just to answer straightforward operational questions.',
    softwareApproach:
      'Design clean operational reporting views backed by structured queries, consistent metric definitions, and exportable snapshots.',
    systemComponents: ['Normalized reporting schema', 'Pre-aggregated query endpoints', 'Tabular drill-down views', 'Scheduled summary exports'],
    potentialBenefits: ['Consistent definitions across teams', 'Faster review of exceptions and trends', 'Less ad-hoc spreadsheet assembly'],
    considerations: ['Avoid decorative charts that obscure underlying records', 'Define source-of-truth formulas carefully'],
    relatedServiceSlugs: ['software-engineering', 'ui-ux-design'],
    statusNote: 'Illustrative solution approach — no unverified BI claims.',
  },
  {
    id: 'repetitive-processes',
    number: '08',
    problemTitle: 'Automating repetitive processes',
    whyItOccurs:
      'Valuable team hours go into formatting recurring reports, sending routine status reminders, and copying files between folders.',
    softwareApproach:
      'Use deterministic background jobs first—and selective AI helpers where unstructured text is involved—to remove predictable drudgery.',
    systemComponents: ['Scheduled worker scripts', 'Template generator', 'Webhook triggers', 'Alerting for failed runs'],
    potentialBenefits: ['More consistent execution of routine tasks', 'Time returned to higher-judgement work', 'Reduced manual oversight errors'],
    considerations: ['Prefer simple rules over AI when inputs are structured', 'Surface job failures immediately rather than failing silently'],
    relatedServiceSlugs: ['ai-automation', 'software-engineering'],
    statusNote: 'Illustrative solution approach — ROI depends on process volume.',
  },
];

export const INDUSTRY_PROFILES: IndustryProfile[] = [
  {
    id: 'education',
    number: '01',
    name: 'Education',
    context: 'Schools, coaching institutes, higher-education departments, and corporate training teams navigating digital delivery alongside in-person learning.',
    challenges: ['Varying digital comfort across staff and learners', 'Peak traffic spikes during exam windows', 'Disconnected attendance, grading, and fee tracking'],
    typicalUsers: ['Students & learners', 'Faculty & instructors', 'Academic coordinators', 'Parents or sponsors'],
    workflows: ['Course publishing & cohort setup', 'Assignment submission & rubric evaluation', 'Attendance tracking & term reporting'],
    digitalSystems: ['Course workspace', 'Assessment & quiz engine', 'Batch administration console', 'Mobile companion app'],
    integrations: ['Video hosting tools', 'Payment gateways', 'SMS / email notifications', 'Calendar exports'],
    dataCompliance: ['Protect student records with strict role separation', 'Retention rules for exam attempts and submissions'],
    relatedServiceSlugs: ['web-development', 'mobile-development', 'ui-ux-design'],
  },
  {
    id: 'healthcare',
    number: '02',
    name: 'Healthcare',
    context: 'Clinics, diagnostic centres, and care-coordination teams requiring calm, accurate administrative tools under steady time pressure.',
    challenges: ['Double-booked slots and walk-in disruptions', 'High cost of data-entry mistakes', 'Strict separation between admin and clinical data'],
    typicalUsers: ['Front-desk coordinators', 'Practitioners & specialists', 'Clinic administrators', 'Patients'],
    workflows: ['Slot scheduling & rescheduling', 'Patient intake checklists', 'Follow-up coordination & reminders'],
    digitalSystems: ['Scheduling console', 'Patient booking portal', 'Coordination queue', 'Structured admin records'],
    integrations: ['SMS / WhatsApp notification gateways', 'Lab report uploads', 'Billing exports'],
    dataCompliance: ['Least-privilege access control', 'Encryption in transit and at rest', 'Audit logging for record edits (regulatory advice verified per region)'],
    relatedServiceSlugs: ['software-engineering', 'ui-ux-design', 'web-development'],
  },
  {
    id: 'pharmaceutical',
    number: '03',
    name: 'Pharmaceutical',
    context: 'Research support teams, field educators, and documentation units where traceability, versioning, and clarity matter deeply.',
    challenges: ['Keeping training and product literature accurately versioned', 'Multi-stage document review cycles', 'Structured field reporting from remote locations'],
    typicalUsers: ['Field representatives', 'Quality & review teams', 'Medical education units', 'Operations leads'],
    workflows: ['Document review & sign-off', 'Field-team knowledge access', 'Structured survey and visit logs'],
    digitalSystems: ['Controlled document portal', 'Field educational app', 'Review workflow tracker'],
    integrations: ['Enterprise SSO', 'Document storage APIs', 'Internal reporting exports'],
    dataCompliance: ['Immutable version histories', 'Clear sign-off attribution', 'Formal validation verified per applicable regulation'],
    relatedServiceSlugs: ['software-engineering', 'ai-automation', 'mobile-development'],
  },
  {
    id: 'manufacturing',
    number: '04',
    name: 'Manufacturing',
    context: 'Precision component makers, assembly plants, and industrial suppliers—close to Pune’s engineering heritage—balancing floor speed with accurate records.',
    challenges: ['Paper logs delaying visibility into rejections or downtime', 'Inventory mismatches between store and shop floor', 'Complex supplier lead times'],
    typicalUsers: ['Shop-floor supervisors', 'Quality inspectors', 'Store & inventory staff', 'Plant managers'],
    workflows: ['Material receipt & issue tracking', 'Quality inspection checklists', 'Production batch status & dispatch'],
    digitalSystems: ['Inventory & bin tracking', 'Inspection mobile app', 'Operations dashboard', 'Vendor coordination portal'],
    integrations: ['ERP CSV/API sync', 'Barcode / QR label workflows', 'Accounting software exports'],
    dataCompliance: ['Traceable lot/batch history', 'Offline tolerance for low-signal factory bays'],
    relatedServiceSlugs: ['software-engineering', 'mobile-development', 'product-development'],
  },
  {
    id: 'retail',
    number: '05',
    name: 'Retail',
    context: 'Independent chains, specialty distributors, and multi-branch stores uniting counter operations with centralized stock planning.',
    challenges: ['Stockouts on fast-moving SKUs across branches', 'Manual inter-branch transfer reconciliation', 'Disconnected loyalty or enquiry records'],
    typicalUsers: ['Store managers', 'Inventory planners', 'Procurement staff', 'Store owners'],
    workflows: ['Branch replenishment requests', 'Supplier purchase orders', 'Daily settlement & shrinkage logs'],
    digitalSystems: ['Multi-branch stock console', 'Supplier ordering tool', 'HQ reporting workspace'],
    integrations: ['POS exports', 'Accounting ledgers', 'Barcode scanners'],
    dataCompliance: ['Role-scoped branch access', 'Financial record auditability'],
    relatedServiceSlugs: ['software-engineering', 'web-development'],
  },
  {
    id: 'ecommerce',
    number: '06',
    name: 'E-commerce',
    context: 'Direct-to-consumer brands and B2B catalogues seeking crisp purchasing journeys paired with dependable back-office fulfilment.',
    challenges: ['Slow mobile product pages losing shoppers', 'Order/inventory mismatch during promotions', 'Manual handling of returns and replacements'],
    typicalUsers: ['Online buyers', 'B2B wholesale accounts', 'Catalogue managers', 'Fulfilment operators'],
    workflows: ['Catalogue updates & pricing tiers', 'Checkout & payment confirmation', 'Packing, dispatch & return tracking'],
    digitalSystems: ['Custom storefront', 'B2B wholesale portal', 'Order & returns console'],
    integrations: ['Payment gateways', 'Shipping aggregators', 'GST/invoice generation', 'Email/SMS updates'],
    dataCompliance: ['Never store raw card data directly', 'Secure webhook verification for payment callbacks'],
    relatedServiceSlugs: ['web-development', 'ui-ux-design', 'software-engineering'],
  },
  {
    id: 'logistics',
    number: '07',
    name: 'Logistics',
    context: 'Regional transporters, warehousing teams, and delivery coordinators managing handoffs between depots, vehicles, and receivers.',
    challenges: ['Delayed proof-of-delivery updates', 'Unclear detention or route exceptions', 'Manual reconciliation of trip expenses'],
    typicalUsers: ['Dispatchers', 'Field drivers / coordinators', 'Warehouse clerks', 'Operations managers'],
    workflows: ['Dispatch scheduling', 'Stop check-in & proof of delivery', 'Exception reporting & billing close'],
    digitalSystems: ['Dispatch tracking board', 'Driver mobile app', 'Receiver status link'],
    integrations: ['Maps & routing APIs', 'SMS alerts', 'Billing & ERP exports'],
    dataCompliance: ['Idempotent offline uploads', 'Audit timestamps for handover events'],
    relatedServiceSlugs: ['mobile-development', 'software-engineering', 'web-development'],
  },
  {
    id: 'professional-services',
    number: '08',
    name: 'Professional Services',
    context: 'Consultancies, accounting practices, legal teams, and design studios coordinating client deliverables, approvals, and knowledge.',
    challenges: ['Client feedback lost across long email threads', 'Manual chasing of documents and approvals', 'Difficulty reusing past templates cleanly'],
    typicalUsers: ['Partners & leads', 'Project managers', 'Clients', 'Admin & billing staff'],
    workflows: ['Client onboarding & document collection', 'Milestone reviews & sign-offs', 'Internal knowledge lookup'],
    digitalSystems: ['Client portal', 'Document checklist workflow', 'AI-assisted knowledge search'],
    integrations: ['Cloud file drives', 'Calendar scheduling', 'Invoicing systems'],
    dataCompliance: ['Strict tenant/client data isolation', 'Clear document retention settings'],
    relatedServiceSlugs: ['web-development', 'ai-automation', 'ui-ux-design'],
  },
  {
    id: 'enterprise',
    number: '09',
    name: 'Enterprise',
    context: 'Larger multi-department organizations modernizing legacy internal tools and building reliable bridges across existing platforms.',
    challenges: ['Brittle legacy portals slowing routine changes', 'Fragmented permissions across departments', 'Balancing flexibility with governance'],
    typicalUsers: ['Department heads', 'IT & operations teams', 'Internal employees', 'External vendors'],
    workflows: ['Multi-stage internal approvals', 'Vendor onboarding & compliance checklists', 'Executive exception reporting'],
    digitalSystems: ['Internal workflow suite', 'API integration hub', 'Modernized administration console'],
    integrations: ['Enterprise identity / SSO', 'Existing ERP & HR systems', 'Audit log sinks'],
    dataCompliance: ['RBAC enforcement on backend APIs', 'Clear change-management documentation', 'Incremental migration safety'],
    relatedServiceSlugs: ['software-engineering', 'product-development', 'ai-automation'],
  },
];

export const QUALITY_PILLARS: QualityPillar[] = [
  {
    id: 'architecture',
    number: '01',
    title: 'Architecture',
    summary: 'Software stays easier to change when responsibilities are clearly separated from the beginning.',
    practices: [
      'Separation of concerns across interface, business logic, and storage',
      'Modular application design that avoids tangled dependencies',
      'API-first contracts where multiple clients or integrations meet',
      'Maintainable structure prioritizing readability over cleverness',
      'Relational or document database design matched to real query patterns',
    ],
  },
  {
    id: 'code-quality',
    number: '02',
    title: 'Code quality',
    summary: 'Consistent habits make codebases welcoming for the next engineer who reads or extends them.',
    practices: [
      'Consistent TypeScript typing and shared formatting conventions',
      'Reusable UI and domain components with clear boundaries',
      'Disciplined version control with focused, traceable changes',
      'Peer code review habits before merging shared functionality',
      'Concise technical documentation kept close to the implementation',
    ],
  },
  {
    id: 'testing',
    number: '03',
    title: 'Testing',
    summary: 'Confidence comes from verifying critical paths systematically rather than relying on manual luck.',
    practices: [
      'Unit testing for pure business rules and calculations',
      'Integration testing across API routes and database interactions',
      'Functional walkthroughs matching agreed user journeys',
      'Regression checks before significant releases',
      'Usability testing on real mobile and desktop viewports',
    ],
  },
  {
    id: 'security',
    number: '04',
    title: 'Security',
    summary: 'Responsible software treats input validation, access rules, and secret management as baseline hygiene.',
    practices: [
      'Secure authentication design using established libraries and standards',
      'Strict server-side input validation and parameterized queries',
      'Least-privilege access control verified on the backend',
      'Careful protection of credentials, tokens, and user data',
      'Routine dependency review and maintenance updates',
    ],
  },
  {
    id: 'performance',
    number: '05',
    title: 'Performance',
    summary: 'Speed is experienced as reliability—fast responses reduce friction across every everyday task.',
    practices: [
      'Efficient database queries and thoughtful indexing',
      'Frontend bundle discipline, lazy loading, and image sizing',
      'Targeted caching where data freshness rules allow',
      'Practical runtime monitoring after deployment',
      'Measured resource management rather than premature optimization',
    ],
  },
];

export const TECH_STACK: TechStackRow[] = [
  { technology: 'React', category: 'Frontend', purpose: 'Component-driven web interfaces', exampleApplication: 'Customer portals, operational dashboards' },
  { technology: 'Next.js', category: 'Frontend', purpose: 'Server-rendered & static React apps', exampleApplication: 'SEO-focused platforms, full-stack web products' },
  { technology: 'TypeScript', category: 'Frontend', purpose: 'Static typing across client & server', exampleApplication: 'Maintainable medium-to-large codebases' },
  { technology: 'JavaScript', category: 'Frontend', purpose: 'Core browser & runtime scripting', exampleApplication: 'Interactive web enhancements & tooling' },
  { technology: 'Node.js', category: 'Backend', purpose: 'Event-driven server runtime', exampleApplication: 'API services, real-time workflows, webhooks' },
  { technology: 'Express', category: 'Backend', purpose: 'Minimal HTTP routing & middleware', exampleApplication: 'REST APIs, server-side integration proxies' },
  { technology: 'Python', category: 'Backend', purpose: 'Data processing & backend automation', exampleApplication: 'Document pipelines, analytical APIs, ML services' },
  { technology: 'React Native', category: 'Mobile', purpose: 'Shared mobile codebase (iOS & Android)', exampleApplication: 'Customer apps, field workflows' },
  { technology: 'Flutter', category: 'Mobile', purpose: 'Cross-platform compiled UI framework', exampleApplication: 'Consistent multi-device mobile tools' },
  { technology: 'PostgreSQL', category: 'Databases', purpose: 'Relational ACID-compliant data store', exampleApplication: 'Financial records, structured business workflows' },
  { technology: 'MongoDB', category: 'Databases', purpose: 'Flexible document-oriented storage', exampleApplication: 'Catalogues, variable-schema content records' },
  { technology: 'MySQL', category: 'Databases', purpose: 'Widely supported relational database', exampleApplication: 'Web applications and legacy integrations' },
  { technology: 'Redis', category: 'Databases', purpose: 'In-memory caching & ephemeral state', exampleApplication: 'Rate limiting, session stores, job queues' },
  { technology: 'LLM Integrations', category: 'AI', purpose: 'API-backed language capabilities', exampleApplication: 'Summarization, drafting, structured extraction' },
  { technology: 'AI APIs', category: 'AI', purpose: 'Managed vision, speech & reasoning models', exampleApplication: 'Document parsing, classification pipelines' },
  { technology: 'Machine Learning', category: 'AI', purpose: 'Predictive & pattern analysis tasks', exampleApplication: 'Anomaly review, structured forecasting' },
  { technology: 'Workflow Automation', category: 'AI', purpose: 'Connecting triggers, checks & actions', exampleApplication: 'Approval routing, report generation' },
  { technology: 'Docker', category: 'Infrastructure', purpose: 'Reproducible containerized environments', exampleApplication: 'Consistent staging and production deployments' },
  { technology: 'Cloud Platforms', category: 'Infrastructure', purpose: 'Managed hosting, storage & compute', exampleApplication: 'Scalable web services and scheduled jobs' },
  { technology: 'Linux', category: 'Infrastructure', purpose: 'Stable server operating environment', exampleApplication: 'Backend hosting, automation scripts' },
  { technology: 'CI/CD', category: 'Infrastructure', purpose: 'Automated checks & release pipelines', exampleApplication: 'Linting, testing, and repeatable deploys' },
  { technology: 'Figma', category: 'Design', purpose: 'Collaborative interface & system design', exampleApplication: 'Wireframes, design tokens, prototypes' },
  { technology: 'Design Systems', category: 'Design', purpose: 'Shared visual & interaction standards', exampleApplication: 'Consistent multi-page product interfaces' },
  { technology: 'Prototyping', category: 'Design', purpose: 'Clickable pre-engineering validation', exampleApplication: 'Testing flows before development starts' },
];
