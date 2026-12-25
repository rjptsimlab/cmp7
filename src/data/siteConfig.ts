export interface FounderField {
  id: string;
  name: string;
  role: string;
  bio: string;
  note: string;
}

export interface EngagementModel {
  id: string;
  number: string;
  title: string;
  summary: string;
  whenAppropriate: string;
  scoping: string;
  collaboration: string;
  deliverables: string[];
}

export interface Principle {
  number: string;
  title: string;
  summary: string;
  diagramType: 'problem' | 'assumptions' | 'purpose' | 'real-use';
  note: string;
}

export const SITE_CONFIG = {
  brandName: 'Oltrexia Software Labs',
  logo: '/logo.png',
  legalNamePlaceholder: '[Company Legal Name]',
  tagline: 'Think Clearly. Build Carefully. Improve Continuously.',
  secondaryTagline: 'From Pune, with a mindset for building better technology.',
  footerSignature: 'Thoughtfully designed. Carefully engineered.',
  origin: 'Pune, Maharashtra, India',
  coordinates: '18.5204° N, 73.8567° E',
  addressPlaceholder: '[Actual Office Address, Pune, Maharashtra]',
  emailPlaceholder: 'hello@oltrexialabs.com',
  phonePlaceholder: '+91 20 4000 0000',
  /** Contact API — conwy-tech-backend. Override with VITE_CONTACT_FORM_ENDPOINT. */
  api: {
    contactEndpoint:
      (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() ||
      'http://localhost:5001/api/contact',
    websiteSource:
      (import.meta.env.VITE_WEBSITE_SOURCE as string | undefined)?.trim() ||
      'oltrexia',
  },
  socialLinks: [
    { label: 'LinkedIn', href: '', note: '[Profile URL pending confirmation]' },
    { label: 'GitHub', href: '', note: '[Organization URL pending confirmation]' },
    { label: 'X', href: '', note: '[Handle pending confirmation]' },
  ],
  founders: [
    {
      id: 'founder-1',
      name: '[Founder Name]',
      role: '[Role / Title]',
      bio: 'Replace this editable profile block in src/data/siteConfig.ts with verified founder background, technical focus, and product engineering responsibilities.',
      note: 'Editable placeholder field',
    },
    {
      id: 'founder-2',
      name: '[Co-Founder or Lead Engineer]',
      role: '[Role / Title]',
      bio: 'Optional second profile block. Remove or populate with verified team details before launch.',
      note: 'Editable placeholder field',
    },
  ] as FounderField[],
  images: {
    puneWorkshopStudio: '/src/assets/images/pune_workshop_studio_1797677112055.jpg',
    workOpsPlatform: '/src/assets/images/work_ops_platform_1797677111799.jpg',
    workLearningSystem: '/src/assets/images/work_learning_system_1797677111581.jpg',
    workClinicalInterface: '/src/assets/images/work_clinical_interface_1797677111032.jpg',
    workAiDocFlow: '/src/assets/images/work_ai_doc_flow_1797677113003.jpg',
  },
  principles: [
    {
      number: '01',
      title: 'Understand the problem',
      summary:
        'Before sketching screens or choosing frameworks, we map who is affected, where friction lives, and what a useful outcome actually looks like.',
      diagramType: 'problem',
      note: 'Context precedes architecture.',
    },
    {
      number: '02',
      title: 'Challenge assumptions',
      summary:
        'Not every workflow needs a complex platform, and not every feature belongs in version one. We test requirements early to reduce avoidable effort.',
      diagramType: 'assumptions',
      note: 'Subtract before adding.',
    },
    {
      number: '03',
      title: 'Design with purpose',
      summary:
        'Interfaces, data structures, and API contracts are shaped together so the product feels clear to operate and straightforward to extend.',
      diagramType: 'purpose',
      note: 'Structure guides usability.',
    },
    {
      number: '04',
      title: 'Engineer for real use',
      summary:
        'Software meets unreliable networks, shifting business rules, and busy operators. We design for clarity, maintainability, and steady improvement.',
      diagramType: 'real-use',
      note: 'Built to be maintained.',
    },
  ] as Principle[],
  engagementModels: [
    {
      id: 'project-based',
      number: '01',
      title: 'Project-based development',
      summary:
        'A defined piece of software engineered against an agreed scope, milestone schedule, and clear handover documentation.',
      whenAppropriate:
        'Well-suited for internal tools, customer portals, web platforms, or clearly bounded automation workflows.',
      scoping:
        'Short discovery phase to align on requirements, technical risks, milestones, and acceptance criteria before build begins.',
      collaboration:
        'Regular working demos, shared issue tracking, and direct access to the engineers designing and implementing the system.',
      deliverables: [
        'Scope and architecture summary',
        'Design prototypes and interface components',
        'Tested application source code',
        'Deployment and handover documentation',
      ],
    },
    {
      id: 'product-partnership',
      number: '02',
      title: 'Product development partnership',
      summary:
        'Longer-term collaboration taking a digital product from initial concept and MVP through iterative releases and real-world learning.',
      whenAppropriate:
        'Suited for founders and product leads who want a unified design and engineering team shaping roadmap decisions together.',
      scoping:
        'Iterative cycles organized around prioritized product outcomes rather than rigid upfront specification documents.',
      collaboration:
        'Weekly planning reviews, continuous staging deployments, and joint evaluation of user feedback after each release.',
      deliverables: [
        'Product roadmap breakdown',
        'Incremental production releases',
        'Evolving design system and component library',
        'Ongoing technical decision records',
      ],
    },
    {
      id: 'dedicated-support',
      number: '03',
      title: 'Dedicated development support',
      summary:
        'Focused engineering capacity working alongside an existing internal team to accelerate delivery or strengthen a specific layer.',
      whenAppropriate:
        'Helpful when an organization already has product ownership but needs additional frontend, backend, mobile, or systems expertise.',
      scoping:
        'Defined monthly capacity with clear ownership boundaries, code review habits, and shared engineering conventions.',
      collaboration:
        'Integrated into your existing repositories, pull-request workflow, stand-ups, and release cadence.',
      deliverables: [
        'Reviewed pull requests inside your repository',
        'Automated test coverage for delivered modules',
        'Technical documentation aligned with team standards',
        'Knowledge transfer sessions',
      ],
    },
    {
      id: 'consultation',
      number: '04',
      title: 'Technical consultation',
      summary:
        'Structured thinking sessions covering architecture reviews, database modelling, technology selection, or MVP feasibility.',
      whenAppropriate:
        'Ideal before committing significant budget or when an existing system shows signs of slowing down delivery.',
      scoping:
        'Time-boxed review focused on specific questions, bottlenecks, or upcoming architectural decisions.',
      collaboration:
        'Stakeholder interviews, codebase or specification inspection, and a candid walkthrough of trade-offs.',
      deliverables: [
        'Written technical findings report',
        'Option comparison with trade-offs',
        'Recommended implementation sequence',
        'Risk register and mitigation notes',
      ],
    },
    {
      id: 'modernization',
      number: '05',
      title: 'Application modernization',
      summary:
        'Careful restructuring of aging software to improve usability, reliability, performance, and maintainability without halting operations.',
      whenAppropriate:
        'Best for organizations outgrowing spreadsheets, legacy portals, or brittle monoliths that resist everyday changes.',
      scoping:
        'Incremental migration plan that isolates high-risk components and validates parity before switching traffic.',
      collaboration:
        'Close coordination with operational users so essential edge cases are preserved while friction is removed.',
      deliverables: [
        'Current-state system map',
        'Incremental migration plan',
        'Refactored modules and cleaner API contracts',
        'Updated operational documentation',
      ],
    },
    {
      id: 'maintenance',
      number: '06',
      title: 'Ongoing improvement and maintenance',
      summary:
        'Stewarding deployed products through dependency updates, defect resolution, performance tuning, and measured enhancements.',
      whenAppropriate:
        'Valuable once a product enters daily use and requires reliable technical care beyond initial launch.',
      scoping:
        'Agreed support window, change-request prioritization, and routine health checks.',
      collaboration:
        'Scheduled review cycles summarizing resolved items, observed bottlenecks, and recommended improvements.',
      deliverables: [
        'Routine dependency and security maintenance',
        'Defect diagnosis and resolution',
        'Performance monitoring reviews',
        'Prioritized enhancement releases',
      ],
    },
  ] as EngagementModel[],
  navigation: [
    { index: '01', label: 'About', path: '/about' },
    { index: '02', label: 'Capabilities', path: '/services' },
    { index: '03', label: 'Approach', path: '/approach' },
    { index: '04', label: 'Solutions', path: '/solutions' },
    { index: '05', label: 'Work', path: '/work' },
    { index: '06', label: 'Insights', path: '/insights' },
  ],
} as const;