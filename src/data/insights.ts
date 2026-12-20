export interface InsightArticle {
  slug: string;
  number: string;
  title: string;
  category:
    | 'Software Engineering'
    | 'Product Development'
    | 'AI and Automation'
    | 'System Architecture'
    | 'Application Security'
    | 'User Experience'
    | 'Technology Research'
    | 'Engineering Practice';
  publishedDate: string;
  readingTime: string;
  author: string;
  summary: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    codeSnippet?: {
      label: string;
      code: string;
    };
  }[];
  relatedSlugs: string[];
}

export const INSIGHT_CATEGORIES = [
  'All',
  'Product Development',
  'System Architecture',
  'Software Engineering',
  'User Experience',
  'AI and Automation',
  'Application Security',
  'Engineering Practice',
] as const;

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'define-software-product-before-development',
    number: '01',
    title: 'How to Define a Software Product Before Development',
    category: 'Product Development',
    publishedDate: 'Editorial Note · Draft Ready',
    readingTime: '5 min read',
    author: 'Engineering Desk (Editable)',
    summary:
      'A practical checklist for clarifying users, core workflows, constraints, and non-goals before writing the first line of code.',
    keyTakeaways: [
      'Start with the recurring problem and current workaround rather than a feature wishlist.',
      'Write down explicit non-goals so version one stays buildable and testable.',
      'Surface data ownership, integrations, and operational edge cases during discovery.',
    ],
    sections: [
      {
        heading: 'Begin with the current workaround',
        paragraphs: [
          'Every useful software product replaces something people are already doing—even if that workaround is a mix of spreadsheets, phone calls, paper logs, and manual follow-ups. Watching how the workaround behaves exposes the real rules that matter far more reliably than a long wish list.',
          'Before discussing technology stacks, document who performs each step, what information enters the process, where delays accumulate, and what counts as a completed outcome.',
        ],
      },
      {
        heading: 'Separate must-haves from comfortable extras',
        paragraphs: [
          'Early scope documents often collapse essential mechanics and speculative ideas into one flat list. Grouping requirements into “required for first real use,” “helpful shortly after,” and “uncertain until tested” keeps architecture clean and timelines honest.',
          'Writing explicit non-goals is equally valuable. Deciding what the first release will not automate protects both schedule and clarity.',
        ],
      },
      {
        heading: 'Capture constraints in plain language',
        paragraphs: [
          'Connectivity conditions, existing software systems, approval roles, and regulatory boundaries shape technical choices directly. A brief two-page problem specification that answers these questions saves weeks of rework once development begins.',
        ],
      },
    ],
    relatedSlugs: ['plan-a-minimum-viable-product', 'components-of-a-web-application'],
  },
  {
    slug: 'components-of-a-web-application',
    number: '02',
    title: 'Understanding the Components of a Web Application',
    category: 'System Architecture',
    publishedDate: 'Editorial Note · Draft Ready',
    readingTime: '6 min read',
    author: 'Engineering Desk (Editable)',
    summary:
      'A plain-language map of how interfaces, application logic, APIs, databases, authentication, and hosting cooperate on every request.',
    keyTakeaways: [
      'A web application is a coordinated sequence of layers rather than a single monolithic screen.',
      'Clear boundaries between UI, business logic, and data storage make changes safer.',
      'Most unexpected bugs live at the seams between components—validation, auth, and integrations.',
    ],
    sections: [
      {
        heading: 'Following one user action end to end',
        paragraphs: [
          'When someone clicks Save on a web form, the interface validates obvious formatting issues and sends a structured request over HTTPS to an API endpoint. That backend layer verifies who is logged in, checks whether they are permitted to perform the action, applies business rules, and writes the updated record to a database.',
          'Seeing the system as a clean chain—User → Interface → Application → API → Database → Response—helps non-technical and technical stakeholders speak the same language.',
        ],
      },
      {
        heading: 'Where integrations and automation fit',
        paragraphs: [
          'External services such as email delivery, payment gateways, or document processing sit beside the core application layer. Keeping them behind dedicated adapters means a temporary outage in one external provider does not corrupt your primary database records.',
        ],
      },
    ],
    relatedSlugs: ['why-software-architecture-matters', 'choosing-the-right-database'],
  },
  {
    slug: 'why-software-architecture-matters',
    number: '03',
    title: 'Why Software Architecture Matters',
    category: 'System Architecture',
    publishedDate: 'Editorial Note · Draft Ready',
    readingTime: '5 min read',
    author: 'Engineering Desk (Editable)',
    summary:
      'Architecture is simply the set of decisions that are expensive to reverse later—and why proportionate design beats over-engineering.',
    keyTakeaways: [
      'Good architecture reduces the cost of change without adding needless ceremony.',
      'Choose simple, modular boundaries before splitting into complex distributed services.',
      'Record key decisions briefly so future contributors understand the trade-offs.',
    ],
    sections: [
      {
        heading: 'Making change predictable',
        paragraphs: [
          'Small products rarely fail because they lacked complex infrastructure on day one. More often they slow down because business rules are duplicated inside UI components, database tables mirror transient screens, and credentials or configuration live inconsistently across files.',
          'Proportionate architecture focuses on clean module boundaries, clear data ownership, and straightforward deployment—leaving room to split components later if actual traffic demands it.',
        ],
      },
      {
        heading: 'Documenting why, not only what',
        paragraphs: [
          'A short architectural note explaining why a relational database was chosen or why an external API is wrapped behind a queue prevents repeated debates months later. Good architecture communicates intent clearly.',
        ],
      },
    ],
    relatedSlugs: ['build-software-that-can-be-maintained', 'choosing-the-right-database'],
  },
  {
    slug: 'plan-a-minimum-viable-product',
    number: '04',
    title: 'How to Plan a Minimum Viable Product',
    category: 'Product Development',
    publishedDate: 'Editorial Note · Draft Ready',
    readingTime: '4 min read',
    author: 'Engineering Desk (Editable)',
    summary:
      'Scoping an MVP that is small enough to ship promptly yet complete enough to test a real hypothesis with actual users.',
    keyTakeaways: [
      'Minimum does not mean unfinished or fragile—it means tightly scoped.',
      'Protect reliability in the single core workflow and defer peripheral polish.',
      'Define what you expect to learn from the first release before building it.',
    ],
    sections: [
      {
        heading: 'One complete loop beats ten half-built tabs',
        paragraphs: [
          'The most useful first release completes one end-to-end journey cleanly: a user signs in, creates or reviews something meaningful, saves it safely, and reaches a dependable outcome. Broad dashboards filled with partial features rarely prove whether the core idea works.',
        ],
      },
      {
        heading: 'Pairing MVP speed with engineering care',
        paragraphs: [
          'Shortcuts that make sense in an MVP include simpler visual themes, fewer automated notification channels, and manual back-office tooling. Shortcuts that rarely pay off include skipping input validation, ignoring backups, or hardcoding access permissions.',
        ],
      },
    ],
    relatedSlugs: ['define-software-product-before-development', 'designing-better-business-workflows'],
  },
  {
    slug: 'designing-better-business-workflows',
    number: '05',
    title: 'Designing Better Business Workflows',
    category: 'User Experience',
    publishedDate: 'Editorial Note · Draft Ready',
    readingTime: '5 min read',
    author: 'Engineering Desk (Editable)',
    summary:
      'Practical principles for translating messy operational habits into software flows that feel calm, transparent, and hard to misuse.',
    keyTakeaways: [
      'Make ownership of the next step unmistakable on every record.',
      'Design explicit paths for exceptions, edits, and cancellations—not just the happy path.',
      'Keep forms aligned to the order information naturally arrives.',
    ],
    sections: [
      {
        heading: 'Design for exceptions early',
        paragraphs: [
          'Real business processes rarely move smoothly from step one to done. Orders are partially fulfilled, documents arrive incomplete, and reviewers go on leave. Software feels trustworthy when those everyday deviations have clear, calm recovery paths.',
        ],
      },
      {
        heading: 'Show state changes cleanly',
        paragraphs: [
          'A concise activity trail answering who changed what, when, and why eliminates endless status-check messages. Clear workflow visibility is often the highest-value improvement custom software provides.',
        ],
      },
    ],
    relatedSlugs: ['define-software-product-before-development', 'what-happens-after-software-deployment'],
  },
  {
    slug: 'choosing-the-right-database',
    number: '06',
    title: 'Choosing the Right Database',
    category: 'Software Engineering',
    publishedDate: 'Editorial Note · Draft Ready',
    readingTime: '6 min read',
    author: 'Engineering Desk (Editable)',
    summary:
      'How data relationships, consistency requirements, and common query patterns point clearly toward relational or document storage.',
    keyTakeaways: [
      'Start with how your data relates and how it will be queried, not what is trendy.',
      'Relational databases like PostgreSQL remain a strong default for structured business systems.',
      'Pairing a primary store with Redis caching solves targeted performance needs cleanly.',
    ],
    sections: [
      {
        heading: 'Matching structure to real queries',
        paragraphs: [
          'Business software built around orders, users, permissions, approvals, and line items benefits directly from relational tables, foreign keys, and transactional guarantees. Document stores fit naturally when records vary widely in shape and are usually read as self-contained items.',
        ],
        codeSnippet: {
          label: 'Example relational boundary (SQL)',
          code: `CREATE TABLE workflow_events (
  id UUID PRIMARY KEY,
  request_id UUID NOT NULL REFERENCES requests(id),
  actor_id UUID NOT NULL,
  previous_state TEXT NOT NULL,
  next_state TEXT NOT NULL,
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);`,
        },
      },
      {
        heading: 'Think about backups and migrations early',
        paragraphs: [
          'A schema evolves as the product matures. Choosing a database with straightforward migration tooling, reliable backups, and clear indexing diagnostics keeps operations calm over years of use.',
        ],
      },
    ],
    relatedSlugs: ['why-software-architecture-matters', 'build-software-that-can-be-maintained'],
  },
  {
    slug: 'what-happens-after-software-deployment',
    number: '07',
    title: 'What Happens After Software Deployment',
    category: 'Engineering Practice',
    publishedDate: 'Editorial Note · Draft Ready',
    readingTime: '4 min read',
    author: 'Engineering Desk (Editable)',
    summary:
      'Why launch marks the start of operational learning: monitoring, user feedback, maintenance updates, and disciplined iteration.',
    keyTakeaways: [
      'Real usage surfaces edge cases no staging checklist can predict completely.',
      'Basic error logging, uptime checks, and backup verification belong in launch readiness.',
      'Schedule routine maintenance so technical debt stays manageable.',
    ],
    sections: [
      {
        heading: 'Moving from build mode to stewardship',
        paragraphs: [
          'Once a product reaches real operators, the team gains immediate feedback on which screens save time and which steps create confusion. Pairing light observability with direct user conversations turns that first month into the clearest roadmap input you will ever have.',
        ],
      },
      {
        heading: 'Keeping the foundation current',
        paragraphs: [
          'Dependencies evolve, security advisories appear, and usage patterns shift. Small, predictable maintenance windows keep systems healthy and prevent disruptive emergency rewrites years later.',
        ],
      },
    ],
    relatedSlugs: ['build-software-that-can-be-maintained', 'designing-better-business-workflows'],
  },
  {
    slug: 'build-software-that-can-be-maintained',
    number: '08',
    title: 'How to Build Software That Can Be Maintained',
    category: 'Application Security',
    publishedDate: 'Editorial Note · Draft Ready',
    readingTime: '5 min read',
    author: 'Engineering Desk (Editable)',
    summary:
      'Everyday habits—clarity over cleverness, strict typing, isolated secrets, and focused tests—that keep software workable for years.',
    keyTakeaways: [
      'Code is read far more often than it is written; optimize for calm comprehension.',
      'Validate inputs at system boundaries and keep environment secrets outside source control.',
      'Automate repetitive formatting, type checking, and core test runs.',
    ],
    sections: [
      {
        heading: 'Boring, readable code ages well',
        paragraphs: [
          'Maintainability rarely comes from exotic abstractions. It comes from predictable folder structures, clear naming, small focused functions, and explicit data types that explain what each module expects and returns.',
        ],
        codeSnippet: {
          label: 'Example explicit boundary check (TypeScript)',
          code: `export function canTransition(
  current: 'draft' | 'in_review' | 'approved',
  next: 'draft' | 'in_review' | 'approved'
): boolean {
  const allowed: Record<typeof current, Array<typeof next>> = {
    draft: ['in_review'],
    in_review: ['draft', 'approved'],
    approved: [],
  };
  return allowed[current].includes(next);
}`,
        },
      },
      {
        heading: 'Security as everyday hygiene',
        paragraphs: [
          'Keeping secrets in server-side environment variables, validating incoming payloads explicitly, checking authorization on every protected endpoint, and auditing dependencies routinely turn security into a repeatable engineering habit rather than a last-minute scramble.',
        ],
      },
    ],
    relatedSlugs: ['why-software-architecture-matters', 'what-happens-after-software-deployment'],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}
