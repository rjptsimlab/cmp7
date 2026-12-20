export type ContentType =
  | 'Overview'
  | 'Identity'
  | 'Catalogue'
  | 'Service Detail'
  | 'Problem Mapping'
  | 'Industry Context'
  | 'Methodology'
  | 'Portfolio'
  | 'Case Study'
  | 'Editorial'
  | 'Communication'
  | 'Legal';

export interface ContentRecord {
  id: string;
  ownerPage: string;
  contentType: ContentType;
  subject: string;
  purpose: string;
  relatedPages: string[];
  keywords: string[];
  summary: string;
  status: 'Active' | 'Editable Placeholder' | 'Illustrative';
}

/**
 * Centralized ownership registry ensuring every route owns distinct content
 * and cross-links without copying full paragraphs across pages.
 */
export const CONTENT_REGISTRY: ContentRecord[] = [
  {
    id: 'home_overview_001',
    ownerPage: '/',
    contentType: 'Overview',
    subject: 'Company discovery overview',
    purpose: 'Introduce identity, summarize capabilities, showcase one interactive system demo, and route visitors deeper.',
    relatedPages: ['/about', '/services', '/approach', '/solutions', '/work', '/insights', '/contact'],
    keywords: ['Pune software engineering', 'product engineering workshop', 'digital products'],
    summary: 'Executive overview pointing to deeper internal destinations without duplicating their full documentation.',
    status: 'Active',
  },
  {
    id: 'about_identity_001',
    ownerPage: '/about',
    contentType: 'Identity',
    subject: 'Company story, Pune origin, values, and leadership',
    purpose: 'Explain why the company exists, its cultural foundations, editable founder details, and general company FAQs.',
    relatedPages: ['/approach', '/careers', '/contact'],
    keywords: ['Pune origin', 'engineering culture', 'founders', 'values'],
    summary: 'Deep identity narrative, studio imagery, working values, and general FAQs owned solely by /about.',
    status: 'Editable Placeholder',
  },
  {
    id: 'services_catalogue_001',
    ownerPage: '/services',
    contentType: 'Catalogue',
    subject: 'Full service catalogue and technology matrix',
    purpose: 'Compare all six engineering capabilities side by side with deliverables, ideal fit, and reference technologies.',
    relatedPages: ['/services/software-engineering', '/solutions', '/approach'],
    keywords: ['software services', 'capability comparison', 'technology stack'],
    summary: 'Structured comparison matrix and reference technology table separating /services from homepage previews.',
    status: 'Active',
  },
  {
    id: 'service_software_001',
    ownerPage: '/services/software-engineering',
    contentType: 'Service Detail',
    subject: 'Custom software engineering',
    purpose: 'Explain requirement analysis, backend architecture, APIs, auth, databases, testing, deployment, and FAQs.',
    relatedPages: ['/work/modular-operations-console', '/insights/choosing-the-right-database', '/approach'],
    keywords: ['custom software', 'backend architecture', 'REST API', 'PostgreSQL'],
    summary: 'Deep technical guide to custom internal software and backend systems.',
    status: 'Active',
  },
  {
    id: 'service_product_001',
    ownerPage: '/services/product-development',
    contentType: 'Service Detail',
    subject: 'Digital product development',
    purpose: 'Cover discovery, MVP prioritization, roadmaps, prototyping, and iterative evolution.',
    relatedPages: ['/insights/plan-a-minimum-viable-product', '/solutions', '/approach'],
    keywords: ['MVP development', 'product discovery', 'product roadmap'],
    summary: 'Technical and product-thinking guide to taking an idea from hypothesis to iterating product.',
    status: 'Active',
  },
  {
    id: 'service_web_001',
    ownerPage: '/services/web-development',
    contentType: 'Service Detail',
    subject: 'Web engineering',
    purpose: 'Explain frontend architecture, state management, responsiveness, performance, accessibility, and deployment.',
    relatedPages: ['/insights/components-of-a-web-application', '/work/structured-learning-workspace'],
    keywords: ['React', 'Next.js', 'web applications', 'accessibility'],
    summary: 'Technical guide to modern browser applications and portals.',
    status: 'Active',
  },
  {
    id: 'service_mobile_001',
    ownerPage: '/services/mobile-development',
    contentType: 'Service Detail',
    subject: 'Mobile engineering',
    purpose: 'Compare native vs cross-platform approaches, navigation, offline storage, device APIs, and store lifecycles.',
    relatedPages: ['/work/field-inspection-mobile-concept', '/approach'],
    keywords: ['React Native', 'Flutter', 'offline mobile', 'iOS Android'],
    summary: 'Technical breakdown of mobile architecture, offline sync, and release lifecycles.',
    status: 'Active',
  },
  {
    id: 'service_ai_001',
    ownerPage: '/services/ai-automation',
    contentType: 'Service Detail',
    subject: 'AI and intelligent automation',
    purpose: 'Explain LLM integration, retrieval, document extraction, human review loops, and AI limitations.',
    relatedPages: ['/work/document-review-pipeline', '/services/software-engineering'],
    keywords: ['LLM integration', 'document extraction', 'automation', 'human in the loop'],
    summary: 'Grounded engineering guide covering safe automation, validation, and boundaries.',
    status: 'Active',
  },
  {
    id: 'service_ux_001',
    ownerPage: '/services/ui-ux-design',
    contentType: 'Service Detail',
    subject: 'Interface and experience design',
    purpose: 'Detail user research, information architecture, wireframes, prototyping, design systems, and usability testing.',
    relatedPages: ['/work/clinic-scheduling-interface', '/insights/designing-better-business-workflows'],
    keywords: ['UI UX design', 'design systems', 'prototyping', 'usability'],
    summary: 'Deep view of interface systems, edge-case design, and engineering handoff.',
    status: 'Active',
  },
  {
    id: 'solutions_problems_001',
    ownerPage: '/solutions',
    contentType: 'Problem Mapping',
    subject: 'Business problems and software approaches',
    purpose: 'Map 8 recurring operational problems to approaches, components, trade-offs, plus the interactive Product Planner.',
    relatedPages: ['/industries', '/services', '/contact'],
    keywords: ['workflow automation', 'manual entry', 'system integration', 'product planner'],
    summary: 'Problem-first software mapping distinct from service catalogues; exclusively hosts ProductPlanner.',
    status: 'Illustrative',
  },
  {
    id: 'industries_sectors_001',
    ownerPage: '/industries',
    contentType: 'Industry Context',
    subject: 'Nine sector-specific engineering profiles',
    purpose: 'Detail context, operational friction, typical users, workflows, integrations, and compliance considerations per sector.',
    relatedPages: ['/solutions', '/services', '/work'],
    keywords: ['education tech', 'healthcare IT', 'pharma workflows', 'manufacturing software', 'logistics'],
    summary: 'Independent industry reference covering 9 sectors without reusing Solutions page copy.',
    status: 'Illustrative',
  },
  {
    id: 'approach_methodology_001',
    ownerPage: '/approach',
    contentType: 'Methodology',
    subject: 'Complete delivery lifecycle and collaboration governance',
    purpose: 'Host the interactive 5-stage build process, 9-step lifecycle, QA matrix, communication cadence, change requests, and engagement models.',
    relatedPages: ['/services', '/contact', '/about'],
    keywords: ['delivery methodology', 'QA process', 'engagement models', 'change requests'],
    summary: 'Full operational guide to how projects run day-to-day; exclusively hosts BuildProcessSection.',
    status: 'Active',
  },
  {
    id: 'work_catalogue_001',
    ownerPage: '/work',
    contentType: 'Portfolio',
    subject: 'Demonstration, concept, and prototype case-study library',
    purpose: 'Provide filterable project library with transparent classification labels and deep case-study breakdowns.',
    relatedPages: ['/services', '/contact'],
    keywords: ['case studies', 'demonstration projects', 'prototypes'],
    summary: 'Full project archive with background, architecture, design decisions, and lessons learned.',
    status: 'Illustrative',
  },
  {
    id: 'insights_library_001',
    ownerPage: '/insights',
    contentType: 'Editorial',
    subject: 'Original technical and product engineering articles',
    purpose: 'Educate readers independently on architecture, databases, MVPs, workflows, deployment, and maintainability.',
    relatedPages: ['/services', '/work'],
    keywords: ['engineering notes', 'software architecture', 'database selection'],
    summary: 'Searchable editorial desk with 8 standalone practice articles.',
    status: 'Active',
  },
  {
    id: 'contact_enquiry_001',
    ownerPage: '/contact',
    contentType: 'Communication',
    subject: 'Structured project enquiry and downloadable brief',
    purpose: 'Focused communication workflow with validation, local draft saving, and Markdown/JSON export.',
    relatedPages: ['/approach', '/services'],
    keywords: ['contact Pune', 'project brief', 'software enquiry'],
    summary: 'Dedicated enquiry page free from duplicated company profile content.',
    status: 'Active',
  },
];
