export interface ServiceTechnicalTopic {
  title: string;
  detail: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  homeBlurb: string;
  tagline: string;
  whoNeedsIt: string;
  problemsAddressed: string[];
  summary: string;
  description: string[];
  capabilities: string[];
  technicalTopics: ServiceTechnicalTopic[];
  useCases: string[];
  deliverables: string[];
  considerations: string[];
  relatedTech: string[];
  faqs: ServiceFaq[];
  relatedWorkSlugs: string[];
  relatedInsightSlugs: string[];
  comparisonRow: {
    idealFor: string;
    primaryOutput: string;
    startingStep: string;
  };
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'software-engineering',
    code: '01',
    title: 'Custom Software Engineering',
    shortTitle: 'Software Engineering',
    homeBlurb: 'Internal platforms, APIs, and workflow software shaped around real operational rules.',
    tagline: 'Structured internal platforms, APIs, and workflow software built around how your teams actually operate.',
    whoNeedsIt: 'Operations leads and growing organizations outgrowing disconnected spreadsheets, rigid SaaS templates, or brittle internal tools.',
    problemsAddressed: [
      'Manual reconciliation across disconnected sheets and email threads',
      'Workflow bottlenecks where nobody can see pending ownership',
      'Inability to enforce custom business rules or role-based approvals',
    ],
    summary:
      'Business management platforms, enterprise applications, workflow software, administration systems, API development, and data-driven applications.',
    description: [
      'Off-the-shelf software often forces teams to reshape useful working habits around rigid templates. Custom software makes sense when a workflow, data model, or operational constraint is genuinely central to how your organization works.',
      'We structure applications with clear separation across UI, backend services, and storage so changes remain predictable long after the first release.',
    ],
    capabilities: [
      'Business management platforms',
      'Enterprise applications',
      'Workflow software',
      'Custom administration systems',
      'API development and integration',
      'Data-driven applications',
    ],
    technicalTopics: [
      { title: 'Requirement analysis', detail: 'Model core business entities, permissions, legal state transitions, and operational exceptions before writing schema migrations.' },
      { title: 'Application architecture', detail: 'Modular layered boundaries keeping domain logic independent from HTTP routing and UI components.' },
      { title: 'Backend & API design', detail: 'Predictable REST contracts, schema validation at every boundary, consistent error payloads, and idempotent writes.' },
      { title: 'Database design', detail: 'Normalized relational tables, foreign-key integrity, targeted indexes, and repeatable versioned migrations.' },
      { title: 'Authentication & authorization', detail: 'Standards-based sessions, least-privilege role policies, and backend verification on every protected route.' },
      { title: 'Testing, deployment & maintenance', detail: 'Unit and integration coverage for critical paths, containerized releases, backups, and routine dependency hygiene.' },
    ],
    useCases: [
      'Replacing fragmented spreadsheets with a unified operational platform',
      'Building role-aware approval and tracking workflows across departments',
      'Connecting legacy accounting, inventory, or CRM tools via reliable APIs',
      'Creating internal administration consoles for customer-facing products',
    ],
    deliverables: [
      'System architecture and data model diagram',
      'API specifications and endpoint documentation',
      'Modular application codebase with version control',
      'Role-based access control design and validation rules',
      'Automated tests for critical business logic',
      'Deployment guide and operational handover notes',
    ],
    considerations: [
      'Confirm whether a custom build outperforms configuring an existing tool.',
      'Model core entities carefully before building secondary screens.',
      'Plan audit trails and permissions early for multi-user workflows.',
    ],
    relatedTech: ['TypeScript', 'Node.js', 'Express', 'Python', 'PostgreSQL', 'Redis'],
    faqs: [
      {
        question: 'When should we build custom software instead of buying SaaS?',
        answer: 'Buy when your process matches standard industry patterns. Build custom software when unique workflow rules, cross-system integration, or long-term control make off-the-shelf workarounds more expensive.',
      },
      {
        question: 'Can you integrate with our existing accounting or ERP tools?',
        answer: 'Yes, provided those platforms expose APIs, webhooks, or structured export/import formats. We isolate integrations behind dedicated adapter layers so external changes remain contained.',
      },
    ],
    relatedWorkSlugs: ['modular-operations-console', 'enterprise-approval-workflow'],
    relatedInsightSlugs: ['choosing-the-right-database', 'build-software-that-can-be-maintained'],
    comparisonRow: {
      idealFor: 'Internal workflows & backend systems',
      primaryOutput: 'Custom platform, APIs & DB schema',
      startingStep: 'Entity & workflow mapping',
    },
  },
  {
    slug: 'product-development',
    code: '02',
    title: 'Digital Product Development',
    shortTitle: 'Product Development',
    homeBlurb: 'From early concept and scoped MVP through iterative releases and modernization.',
    tagline: 'Moving thoughtfully from early concept and scoped MVP to a dependable, evolving software product.',
    whoNeedsIt: 'Founders, internal innovation leads, and product owners turning a new software idea into a testable first release or upgrading an early build.',
    problemsAddressed: [
      'Oversized version-one roadmaps that delay real user feedback',
      'Unclear trade-offs between product ambition and engineering effort',
      'Early prototypes that collapse under real customer workflows',
    ],
    summary:
      'Product discovery, MVP development, product architecture, feature development, product iteration, and platform modernization.',
    description: [
      'Building a new digital product involves more uncertainty than automating a known process. Early versions should prove real user value cleanly without over-engineering speculative features.',
      'We combine discovery, pragmatic architecture, iterative releases, and post-launch learning so roadmap decisions stay grounded in actual usage.',
    ],
    capabilities: [
      'Product discovery and scoping',
      'MVP development',
      'Product architecture',
      'Feature development',
      'Product iteration and refinement',
      'Platform modernization',
    ],
    technicalTopics: [
      { title: 'Product discovery', detail: 'Clarify target users, the recurring job-to-be-done, current alternatives, and what constitutes a meaningful test.' },
      { title: 'MVP planning & prioritization', detail: 'Sequence features into one complete core value loop while explicitly documenting release-two deferrals.' },
      { title: 'Product roadmaps', detail: 'Outcome-based increments pairing technical readiness with user feedback milestones rather than rigid feature wishlists.' },
      { title: 'Prototype development', detail: 'Clickable interface flows validated with stakeholders before locking in database and API commitments.' },
      { title: 'Architecture for change', detail: 'Clean modular foundations that avoid premature microservices while leaving clear extension seams.' },
      { title: 'Iterative improvement', detail: 'Short release cycles reviewing real usage friction, support questions, and prioritized refinements.' },
    ],
    useCases: [
      'Validating a new software product idea with a focused first release',
      'Translating rough founder notes into structured user flows and prototypes',
      'Modernizing an early prototype into a maintainable production codebase',
      'Expanding an existing product with new modules and cleaner architecture',
    ],
    deliverables: [
      'Problem framing and MVP scope outline',
      'Prioritized feature sequence and milestone plan',
      'Interactive UI prototype for early validation',
      'Iterative working software releases',
      'Technical architecture documentation',
      'Post-launch refinement backlog',
    ],
    considerations: [
      'Keep the first release focused on the core loop that delivers value.',
      'Design data structures to evolve gracefully without premature abstraction.',
      'Establish feedback loops early so iteration stays evidence-led.',
    ],
    relatedTech: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Figma'],
    faqs: [
      {
        question: 'Does an MVP mean cutting corners on security and quality?',
        answer: 'No. Scope is reduced by building fewer features—not by skipping input validation, clean access control, backups, or maintainable structure.',
      },
      {
        question: 'Can we start with discovery before committing to a full build?',
        answer: 'Yes. A time-boxed discovery and prototyping phase helps validate assumptions and clarify realistic scope before full engineering begins.',
      },
    ],
    relatedWorkSlugs: ['structured-learning-workspace', 'enterprise-approval-workflow'],
    relatedInsightSlugs: ['plan-a-minimum-viable-product', 'define-software-product-before-development'],
    comparisonRow: {
      idealFor: 'New digital products & MVPs',
      primaryOutput: 'Scoped release & evolving roadmap',
      startingStep: 'Discovery & hypothesis framing',
    },
  },
  {
    slug: 'web-development',
    code: '03',
    title: 'Web Engineering',
    shortTitle: 'Web Engineering',
    homeBlurb: 'Fast, accessible browser applications, portals, storefronts, and company platforms.',
    tagline: 'Fast, accessible, and structured web applications, portals, and commerce experiences.',
    whoNeedsIt: 'Businesses needing browser-based customer portals, internal dashboards, high-clarity company sites, or custom commerce experiences.',
    problemsAddressed: [
      'Slow, bloated web apps that struggle on mobile devices or modest connections',
      'Inconsistent UI states causing user confusion during multi-step tasks',
      'Poor accessibility, weak SEO fundamentals, or fragile frontend state',
    ],
    summary:
      'Web applications, business websites, customer portals, e-commerce platforms, progressive web applications, and API-driven web products.',
    description: [
      'The browser is the primary workspace for most modern business software. Strong web engineering balances clear visual communication with predictable state management, accessibility, and resilient network behaviour.',
      'We build semantic, responsive interfaces backed by clean API integrations and sensible performance budgets.',
    ],
    capabilities: [
      'Web applications',
      'Business websites',
      'Customer and partner portals',
      'E-commerce platforms',
      'Progressive web applications',
      'API-driven web products',
    ],
    technicalTopics: [
      { title: 'Frontend architecture', detail: 'Composable React/TypeScript components separating presentational views, server state, and domain helpers.' },
      { title: 'Backend integration', detail: 'Typed API clients with explicit loading, empty, retry, and error states across every asynchronous action.' },
      { title: 'Responsive implementation', detail: 'Fluid layouts tested across phones, tablets, laptops, and wide desktops without horizontal overflow.' },
      { title: 'Performance discipline', detail: 'Lean bundles, lazy-loaded routes, optimized media dimensions, and minimal unnecessary re-renders.' },
      { title: 'Accessibility', detail: 'Semantic landmarks, keyboard navigation, visible focus states, screen-reader labels, and WCAG-conscious contrast.' },
      { title: 'Deployment & SEO', detail: 'Structured metadata, Open Graph cards, canonical tags, sitemaps, and repeatable CI/CD build pipelines.' },
    ],
    useCases: [
      'Self-service customer portals for orders, requests, and documents',
      'Browser-based operations dashboards with filtering and export tools',
      'Content-driven corporate websites designed for long-term maintainability',
      'E-commerce storefronts integrated with inventory and fulfilment APIs',
    ],
    deliverables: [
      'Responsive frontend architecture across mobile, tablet, and desktop',
      'Reusable UI component library with clear accessibility states',
      'Semantic HTML, structured metadata, and SEO foundations',
      'API integration layer with loading, empty, and error handling',
      'Performance optimization and build verification',
    ],
    considerations: [
      'Design for slower connections and small viewports from day one.',
      'Keep client-side state simple and derive views predictably from data.',
      'Validate accessibility, keyboard navigation, and contrast continuously.',
    ],
    relatedTech: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'PostgreSQL', 'Docker'],
    faqs: [
      {
        question: 'When should we choose React SPA versus Next.js?',
        answer: 'A Vite + React SPA fits authenticated portals and internal apps cleanly. Next.js is ideal when server-side rendering, static generation, or strong public search indexing across many content pages is critical.',
      },
      {
        question: 'Do you handle responsive and mobile layouts automatically?',
        answer: 'Yes. Every interface is built mobile-first across narrow phone widths through wide desktop monitors with touch-friendly interactive targets.',
      },
    ],
    relatedWorkSlugs: ['structured-learning-workspace', 'modular-operations-console'],
    relatedInsightSlugs: ['components-of-a-web-application', 'why-software-architecture-matters'],
    comparisonRow: {
      idealFor: 'Portals, web apps & public websites',
      primaryOutput: 'Responsive accessible web app',
      startingStep: 'Information & route architecture',
    },
  },
  {
    slug: 'mobile-development',
    code: '04',
    title: 'Mobile Engineering',
    shortTitle: 'Mobile Engineering',
    homeBlurb: 'Android and iOS applications tailored for field workflows and everyday mobile use.',
    tagline: 'Dependable mobile applications shaped around thumb-friendly workflows and everyday field conditions.',
    whoNeedsIt: 'Organizations serving customers on smartphones or equipping field inspectors, drivers, and remote staff with reliable mobile tools.',
    problemsAddressed: [
      'Mobile web forms that feel cramped or lose entries during signal drops',
      'Costly duplicate codebases across Android and iOS for standard apps',
      'Clunky multi-step navigation designed for desktop rather than one hand',
    ],
    summary:
      'Android applications, iOS applications, React Native, Flutter, mobile-first workflows, and application integrations.',
    description: [
      'Mobile software is often used in motion, on modest hardware, and with intermittent connectivity. A strong mobile app removes unnecessary steps and makes the next action immediately obvious.',
      'We help select between cross-platform and native options honestly based on hardware requirements, team capacity, and release expectations.',
    ],
    capabilities: [
      'Android applications',
      'iOS applications',
      'React Native development',
      'Flutter development',
      'Mobile-first field workflows',
      'Application and backend integrations',
    ],
    technicalTopics: [
      { title: 'Platform selection: native vs cross-platform', detail: 'React Native and Flutter share most code efficiently; pure native Swift/Kotlin fits heavy OS-specific sensors or custom rendering.' },
      { title: 'Mobile navigation', detail: 'Shallow tab/stack hierarchies keeping primary actions reachable with a thumb and preserving state smoothly.' },
      { title: 'Device integrations', detail: 'Careful handling of camera capture, barcode scanning, geolocation, file storage, and runtime permission prompts.' },
      { title: 'Push notifications', detail: 'Actionable, restrained notification routing tied to meaningful events rather than noisy alerts.' },
      { title: 'Offline considerations', detail: 'Local draft persistence, queued uploads, idempotent retry endpoints, and clear sync state feedback.' },
      { title: 'Application lifecycle', detail: 'Version compatibility, store review checklists, crash diagnostics, and graceful handling of forced updates.' },
    ],
    useCases: [
      'Field service or inspection apps with offline-friendly form capture',
      'Customer companion apps for scheduling, tracking, and notifications',
      'Learning or assessment apps tailored for daily mobile sessions',
      'Internal team utilities connecting mobile devices to central operations',
    ],
    deliverables: [
      'Mobile navigation and interaction flows',
      'Cross-platform Android and iOS application codebase',
      'Secure token storage and API synchronization layer',
      'Device permission handling and resilient error states',
      'Release preparation checklist for app stores',
    ],
    considerations: [
      'Account for offline gaps, retries, and conflict handling in field apps.',
      'Keep touch targets generous and primary actions easy to reach one-handed.',
      'Plan app-store review requirements and version updates early.',
    ],
    relatedTech: ['React Native', 'Flutter', 'TypeScript', 'Node.js', 'REST APIs'],
    faqs: [
      {
        question: 'Do we actually need a mobile app instead of a responsive web app?',
        answer: 'If you need reliable offline capture, camera/sensor workflows, push notifications, or frequent daily sessions, a dedicated app makes sense. Otherwise, a fast responsive web app is often simpler to maintain.',
      },
      {
        question: 'How do you handle weak mobile network connectivity?',
        answer: 'We persist drafts locally on device, compress uploaded images, queue requests safely, and design idempotent backend endpoints so retries never create duplicate records.',
      },
    ],
    relatedWorkSlugs: ['field-inspection-mobile-concept'],
    relatedInsightSlugs: ['what-happens-after-software-deployment'],
    comparisonRow: {
      idealFor: 'iOS, Android & field workflows',
      primaryOutput: 'Mobile app + sync API layer',
      startingStep: 'Platform & offline assessment',
    },
  },
  {
    slug: 'ai-automation',
    code: '05',
    title: 'AI and Intelligent Automation',
    shortTitle: 'AI & Automation',
    homeBlurb: 'Grounded LLM integrations, document extraction, and human-reviewed automation.',
    tagline: 'Practical, bounded automation and AI-assisted workflows that support human judgement rather than obscuring it.',
    whoNeedsIt: 'Teams processing repetitive unstructured documents, high volumes of routine queries, or multi-step workflows suited for assisted automation.',
    problemsAddressed: [
      'Hours spent re-keying structured fields from PDFs, emails, and forms',
      'Internal knowledge buried across long documents nobody can search quickly',
      'Over-ambitious AI prototypes without accuracy checks or fallback paths',
    ],
    summary:
      'LLM integration, AI-assisted workflows, intelligent document processing, business automation, AI-enabled applications, and data extraction.',
    description: [
      'AI features work best when anchored to concrete, narrow tasks—like summarizing long records, extracting structured fields, or accelerating internal search.',
      'We treat models as one unreliable component inside a disciplined software system, paired with schema validation, server-side key isolation, human review loops, and honest boundaries.',
    ],
    capabilities: [
      'LLM integration into existing applications',
      'AI-assisted internal workflows',
      'Intelligent document processing',
      'Business process automation',
      'AI-enabled product interfaces',
      'Structured data extraction and classification',
    ],
    technicalTopics: [
      { title: 'AI integration architecture', detail: 'All model calls routed through server-side proxy endpoints so API keys and data policies never leak to the browser.' },
      { title: 'LLM applications & structured output', detail: 'Strict JSON schemas, deterministic post-processing, and fallback paths whenever model outputs fail validation.' },
      { title: 'Retrieval workflows', detail: 'Grounding answers in approved internal documents with clear source citations rather than open-ended guessing.' },
      { title: 'Document extraction', detail: 'Split-view review pairing source PDFs/images beside extracted fields so staff verify low-confidence values quickly.' },
      { title: 'Human review & validation', detail: 'Explicit approval gates, confidence flags, and audit trails wherever automated mistakes carry financial or operational cost.' },
      { title: 'AI limitations & cost discipline', detail: 'Evaluate deterministic rules first; document hallucination risks, privacy implications, latency, and usage caps honestly.' },
    ],
    useCases: [
      'Extracting structured entries from invoices, forms, or PDF documents',
      'Drafting consistent summaries and routing support requests for review',
      'Connecting repetitive multi-step business actions across APIs',
      'Building internal search and question-answering tools over approved docs',
    ],
    deliverables: [
      'Task feasibility review and evaluation checklist',
      'Server-side AI integration proxy with API key isolation',
      'Structured output validation and fallback handling',
      'Human-in-the-loop review interface patterns',
      'Automation workflow documentation and usage guidance',
    ],
    considerations: [
      'Never expose model API keys directly in client-side code.',
      'Design clear verification steps where automated mistakes carry cost.',
      'Compare deterministic rules against model-based automation before choosing.',
    ],
    relatedTech: ['Python', 'Node.js', 'LLM APIs', 'Machine Learning', 'PostgreSQL'],
    faqs: [
      {
        question: 'Should we use AI for every automation problem?',
        answer: 'No. Structured, predictable rules are faster, cheaper, and 100% deterministic. AI makes sense specifically when inputs are messy, unstructured text or documents.',
      },
      {
        question: 'How do you prevent incorrect AI outputs from reaching live records?',
        answer: 'We validate responses against strict schemas, keep original source references linked, and route uncertain or high-stakes actions through human approval screens.',
      },
    ],
    relatedWorkSlugs: ['document-review-pipeline'],
    relatedInsightSlugs: ['build-software-that-can-be-maintained'],
    comparisonRow: {
      idealFor: 'Document extraction & assisted ops',
      primaryOutput: 'Validated automation pipeline',
      startingStep: 'Feasibility & deterministic check',
    },
  },
  {
    slug: 'ui-ux-design',
    code: '06',
    title: 'Interface and Experience Design',
    shortTitle: 'UI & UX Design',
    homeBlurb: 'Information architecture, prototypes, and interface systems ready for engineering.',
    tagline: 'Clear information architecture, interactive prototypes, and disciplined interface systems built for engineering handoff.',
    whoNeedsIt: 'Product teams launching complex interfaces, untangling dense legacy tools, or aligning design tokens with a growing frontend codebase.',
    problemsAddressed: [
      'Dense screens that slow operators down and invite avoidable input errors',
      'Design mockups that overlook loading, empty, or validation states',
      'Inconsistent buttons, spacing, and patterns across different pages',
    ],
    summary:
      'User research, interaction design, wireframes, prototyping, interface systems, and product usability reviews.',
    description: [
      'Interface design is deciding what belongs on screen, how tasks are grouped, and how someone recovers smoothly when something unexpected happens.',
      'Because design stays tightly coupled to engineering constraints, prototypes and component systems translate directly into maintainable code.',
    ],
    capabilities: [
      'User research and workflow mapping',
      'Interaction design',
      'Low- and high-fidelity wireframes',
      'Clickable prototyping',
      'Interface design systems',
      'Product usability evaluations',
    ],
    technicalTopics: [
      { title: 'User research', detail: 'Observe real task sequences, vocabulary, and error patterns instead of designing around internal org charts.' },
      { title: 'User journeys & task flows', detail: 'Map entry points, decision branches, permission errors, and recovery routes across every core workflow.' },
      { title: 'Information architecture', detail: 'Organize navigation, tables, filters, and detail views so visitors locate the right action without guessing.' },
      { title: 'Wireframes & prototyping', detail: 'Low-cost structural sketches first, evolving into interactive clickable prototypes for rapid stakeholder review.' },
      { title: 'Design systems', detail: 'Coherent type scales, spacing math, colour roles, contrast rules, and reusable component state specifications.' },
      { title: 'Usability testing', detail: 'Task-based walkthroughs on realistic data lengths and mobile/desktop screens before expensive build begins.' },
    ],
    useCases: [
      'Redesigning a dense internal tool to reduce errors and training time',
      'Prototyping a new product idea before investing in full engineering',
      'Establishing a shared component system for a growing multi-app product',
      'Reviewing an existing web or mobile flow to uncover usability friction',
    ],
    deliverables: [
      'User journeys and task-flow diagrams',
      'Structured wireframes covering key edge cases',
      'Interactive Figma prototypes',
      'Design tokens, typography scale, and component states',
      'Engineering handoff annotations and usability notes',
    ],
    considerations: [
      'Design empty, loading, validation, and error states alongside the happy path.',
      'Test key workflows with realistic data lengths and real constraints.',
      'Keep visual contrast and keyboard navigation central to the component library.',
    ],
    relatedTech: ['Figma', 'Design Systems', 'Prototyping', 'React', 'TypeScript'],
    faqs: [
      {
        question: 'Do you design empty states, errors, and mobile views too?',
        answer: 'Yes. Happy-path desktop screens are only half the product. Every workflow includes loading, empty, validation error, and responsive breakpoints.',
      },
      {
        question: 'Can we engage UI/UX design separately before development?',
        answer: 'Yes. Delivering wireframes and a tested prototype first lets teams validate direction and obtain sharper engineering estimates.',
      },
    ],
    relatedWorkSlugs: ['clinic-scheduling-interface', 'structured-learning-workspace'],
    relatedInsightSlugs: ['designing-better-business-workflows'],
    comparisonRow: {
      idealFor: 'Prototypes, UX audits & design systems',
      primaryOutput: 'Prototype + component tokens',
      startingStep: 'Task-flow & usability audit',
    },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
