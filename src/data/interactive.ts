export interface BuildStage {
  id: string;
  stageNumber: string;
  title: string;
  subtitle: string;
  description: string;
  outputs: string[];
  visualState: 'sketch' | 'wireframe' | 'components' | 'application' | 'evolution';
  note: string;
}

export const BUILD_STAGES: BuildStage[] = [
  {
    id: 'discovery',
    stageNumber: '01',
    title: 'Discovery',
    subtitle: 'Examine the problem before proposing a build.',
    description:
      'Understand the business context, the people affected, existing workarounds, operational constraints, and the outcomes that genuinely matter.',
    outputs: ['Problem brief', 'User & stakeholder map', 'Constraints & risks list'],
    visualState: 'sketch',
    note: 'A product begins as a clear sketch of the real problem.',
  },
  {
    id: 'definition',
    stageNumber: '02',
    title: 'Definition',
    subtitle: 'Shape structure, scope, and priorities.',
    description:
      'Define what belongs in the first release, agree on success criteria, map core data relationships, and outline the supporting architecture.',
    outputs: ['Prioritized scope outline', 'System architecture map', 'Milestone sequence'],
    visualState: 'wireframe',
    note: 'Rough notes tighten into structured wireframes and contracts.',
  },
  {
    id: 'design',
    stageNumber: '03',
    title: 'Design',
    subtitle: 'Translate flows into usable interfaces.',
    description:
      'Craft user journeys, wireframes, reusable interface systems, and interactive prototypes covering normal states, edge cases, and accessibility.',
    outputs: ['Interactive prototype', 'Interface component system', 'Annotated user flows'],
    visualState: 'components',
    note: 'Screens evolve into reusable, consistent component systems.',
  },
  {
    id: 'engineering',
    stageNumber: '04',
    title: 'Engineering',
    subtitle: 'Build, connect, test, and refine.',
    description:
      'Develop frontend, backend, data, and integration layers with version control, automated checks, functional testing, and steady review.',
    outputs: ['Modular application code', 'Verified API & data layers', 'Test & review records'],
    visualState: 'application',
    note: 'Components assemble into working, tested software.',
  },
  {
    id: 'evolution',
    stageNumber: '05',
    title: 'Evolution',
    subtitle: 'Support real use and improve deliberately.',
    description:
      'Deploy thoughtfully, observe how teams actually use the product, maintain dependencies, and prioritize meaningful refinements over time.',
    outputs: ['Production deployment', 'Monitoring & support notes', 'Iterative enhancement plan'],
    visualState: 'evolution',
    note: 'Software stays useful through measured continuous improvement.',
  },
];

export interface WorkbenchLayer {
  id: string;
  label: string;
  shortLabel: string;
  role: string;
  whyItExists: string;
  communication: string;
  exampleTech: string[];
  considerations: string[];
  group: 'core' | 'supporting';
  flowStep: string;
}

export const WORKBENCH_LAYERS: WorkbenchLayer[] = [
  {
    id: 'interface',
    label: 'Interface Layer',
    shortLabel: 'Interface',
    role: 'Presents information clearly, captures user intent, guides navigation, and renders immediate feedback across mobile and desktop screens.',
    whyItExists: 'People never interact directly with raw databases—clarity, speed, and accessibility live here.',
    communication: 'Sends structured HTTPS requests to the API Layer and renders validated JSON responses back to the screen.',
    exampleTech: ['React', 'Next.js', 'TypeScript', 'React Native', 'Flutter'],
    considerations: ['Loading, empty, and error states', 'Responsive layout & keyboard access', 'Minimizing accidental input errors'],
    group: 'core',
    flowStep: '01 · User-facing screen',
  },
  {
    id: 'application',
    label: 'Application Layer',
    shortLabel: 'Application',
    role: 'Enforces business rules, workflow state transitions, calculations, and coordination across different parts of the product.',
    whyItExists: 'Centralizes critical logic on a trusted server so rules behave consistently across web, mobile, and integrations.',
    communication: 'Invoked by the API Layer; reads and writes through the Database Layer and triggers Integrations or Automation jobs.',
    exampleTech: ['Node.js', 'TypeScript', 'Python'],
    considerations: ['Separation of concerns', 'Idempotent operations for retries', 'Unit tests around core rules'],
    group: 'core',
    flowStep: '03 · Rules & workflows',
  },
  {
    id: 'api',
    label: 'API Layer',
    shortLabel: 'API',
    role: 'Acts as the structured contract between client interfaces, partner tools, and backend application logic.',
    whyItExists: 'Validates every incoming payload, manages request shaping, and decouples frontend evolution from backend internals.',
    communication: 'Receives requests from the Interface Layer, verifies identity with Authentication, and delegates work to the Application Layer.',
    exampleTech: ['Express', 'REST APIs', 'OpenAPI schemas'],
    considerations: ['Strict input validation', 'Predictable error formats', 'Versioning and rate limiting'],
    group: 'core',
    flowStep: '02 · Request contract',
  },
  {
    id: 'database',
    label: 'Database',
    shortLabel: 'Database',
    role: 'Stores structured application records persistently with integrity constraints, indexing, and backup safety.',
    whyItExists: 'Ensures product state survives restarts, concurrent updates, and multi-user collaboration without corruption.',
    communication: 'Accessed exclusively through the Application/data-access layer—never directly from untrusted browser clients.',
    exampleTech: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
    considerations: ['Relational integrity & migrations', 'Query efficiency & indexing', 'Routine backup verification'],
    group: 'core',
    flowStep: '04 · Persistent storage',
  },
  {
    id: 'auth',
    label: 'Authentication',
    shortLabel: 'Auth',
    role: 'Verifies who is making a request and enforces role-based permissions before sensitive operations run.',
    whyItExists: 'Protects private user and organization data so each person can only view or change what they are permitted to access.',
    communication: 'Checked by the API Layer on protected endpoints using signed sessions or standards-based tokens.',
    exampleTech: ['Session cookies', 'OAuth 2.0', 'RBAC policies'],
    considerations: ['Least-privilege permission defaults', 'Secure password/token handling', 'Audit trail for sensitive actions'],
    group: 'supporting',
    flowStep: 'Cross-cutting guard',
  },
  {
    id: 'integrations',
    label: 'Integrations',
    shortLabel: 'Integrations',
    role: 'Connects the product reliably to external services such as payment providers, email delivery, ERPs, or maps.',
    whyItExists: 'Lets the product focus on its core problem while reusing dependable specialized services.',
    communication: 'Wrapped behind dedicated adapter modules invoked by the Application Layer, often with retries and webhook verification.',
    exampleTech: ['Webhooks', 'REST adapters', 'Message queues'],
    considerations: ['Timeout and fallback behaviour', 'Webhook signature verification', 'Isolating provider changes'],
    group: 'supporting',
    flowStep: 'External bridge',
  },
  {
    id: 'automation',
    label: 'Automation',
    shortLabel: 'Automation',
    role: 'Handles scheduled jobs, notifications, document extraction, or AI-assisted processing outside the immediate click path.',
    whyItExists: 'Keeps user-facing screens responsive while reducing repetitive manual work in the background.',
    communication: 'Triggered by Application events or schedules; validates results before saving or surfacing them for human review.',
    exampleTech: ['Background workers', 'Python pipelines', 'LLM APIs'],
    considerations: ['Human-in-the-loop checks where needed', 'Server-side secret isolation', 'Clear failure alerts'],
    group: 'supporting',
    flowStep: 'Async workflow',
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    shortLabel: 'Infrastructure',
    role: 'Provides the hosting runtime, containers, environment configuration, SSL, monitoring, and automated deployment pipeline.',
    whyItExists: 'Turns working local code into a dependable, repeatable, and observable product reachable by users.',
    communication: 'Hosts and monitors all backend layers while routing HTTPS traffic securely to the Interface and API Layers.',
    exampleTech: ['Docker', 'Cloud platforms', 'Linux', 'CI/CD'],
    considerations: ['Separation of staging & production', 'Environment variable hygiene', 'Log retention & uptime checks'],
    group: 'supporting',
    flowStep: 'Runtime foundation',
  },
];

export interface PlannerOption {
  id: string;
  label: string;
}

export const PLANNER_BUSINESS_TYPES: PlannerOption[] = [
  { id: 'operations', label: 'Manufacturing / Operations' },
  { id: 'education', label: 'Education / Training' },
  { id: 'healthcare', label: 'Healthcare / Clinic' },
  { id: 'commerce', label: 'Retail / Commerce' },
  { id: 'enterprise', label: 'Professional Services' },
  { id: 'startup', label: 'New Digital Product' },
];

export const PLANNER_PROBLEMS: PlannerOption[] = [
  { id: 'spreadsheets', label: 'Scattered spreadsheets & manual tracking' },
  { id: 'approvals', label: 'Slow approvals & unclear handoffs' },
  { id: 'portal', label: 'No self-service portal for customers' },
  { id: 'documents', label: 'Manual document entry & review' },
  { id: 'new_product', label: 'Launching a new software idea (MVP)' },
  { id: 'legacy', label: 'Outgrowing an aging internal tool' },
];

export const PLANNER_USERS: PlannerOption[] = [
  { id: 'internal', label: 'Internal staff & managers' },
  { id: 'customers', label: 'External customers / learners' },
  { id: 'field', label: 'Field or mobile operators' },
  { id: 'partners', label: 'Vendors, distributors, or partners' },
];

export const PLANNER_PLATFORMS: PlannerOption[] = [
  { id: 'web', label: 'Web application' },
  { id: 'mobile', label: 'Android / iOS app' },
  { id: 'admin', label: 'Admin console' },
  { id: 'api', label: 'API / system connector' },
];

export const PLANNER_FEATURES: PlannerOption[] = [
  { id: 'roles', label: 'Role-based access & permissions' },
  { id: 'workflows', label: 'Multi-step approvals & audit logs' },
  { id: 'reporting', label: 'Dashboards & CSV/PDF exports' },
  { id: 'payments', label: 'Payments or invoicing' },
  { id: 'ai_assist', label: 'AI-assisted extraction or search' },
  { id: 'offline', label: 'Offline-friendly mobile capture' },
];
