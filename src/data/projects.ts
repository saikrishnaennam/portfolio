import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: "payroll-system",
    slug: "payroll-system",
    projectNumber: "01",
    title: "Emplai HRMS — Multi-Tenant Payroll Engine",
    headline: "FROM SALARY STRUCTURES TO DISBURSEMENT-READY EXECUTION.",
    category: "Enterprise SaaS / HRMS",
    status: "COMPLETED",
    overview:
      "Architected and delivered the end-to-end multi-tenant Payroll engine for Emplai HRMS within a 15-member cross-functional team (Backend, Frontend, Mobile), covering configuration, compliance-aligned calculation, multi-level approval state machines, and automated payslip generation.",
    keyResponsibilities: [
      "Configurable earnings and deduction templates across multi-tenant company boundaries",
      "Reusable compliance-aligned deterministic calculation engine",
      "Salary revision workflows with full historical versioning",
      "Multi-level approval state machines and payroll status management",
      "Immutable audit trails for full financial traceability",
      "Summary and reporting APIs powering HR and finance dashboards",
      "Optimized MySQL schemas, composite indexing, and published API contracts",
    ],
    technologies: ["Node.js", "Express.js", "MySQL", "Sequelize", "RBAC", "REST APIs"],
    architectureFlow: {
      steps: [
        { name: "Tenant Config", description: "Company pay cycles & compliance templates", type: "client" },
        { name: "Earnings & Deductions", description: "Configurable salary structure rules", type: "service" },
        { name: "Revision Engine", description: "Salary revision & effective-date tracking", type: "service" },
        { name: "Calculation Core", description: "Deterministic gross-to-net execution", type: "service" },
        { name: "Approval State Machine", description: "Multi-level sign-offs & lock states", type: "gateway" },
        { name: "Immutable Audit", description: "Append-only traceability & payslips", type: "output" },
      ],
    },
    features: [
      "Strict multi-tenant isolation preventing cross-company data leakage",
      "ACID transactional payroll commits eliminating partial batch states",
      "Automated payslip generation and management reporting APIs",
    ],
    highlights: [
      "Delivered end-to-end payroll lifecycle inside a 15-member cross-functional team",
      "Zero calculation discrepancies via deterministic rule execution",
      "Immutable audit trails for every salary revision and approval transition",
    ],
  },
  {
    id: "accounting-tool",
    slug: "accounting-tool",
    projectNumber: "02",
    title: "Accounting & Financial Management Tool",
    headline: "GST & TDS COMPLIANCE ENFORCED AT RECORD CREATION.",
    category: "FinTech / Compliance Core",
    status: "COMPLETED",
    overview:
      "Designed and validated the Vendor and Customer creation foundation governing downstream ledger, invoicing, and statutory compliance workflows with strict GST and TDS validation.",
    keyResponsibilities: [
      "Architected Vendor & Customer onboarding schemas with TypeScript & Sequelize",
      "Enforced GST type capture (Regular, Composition, Unregistered, SEZ) at creation",
      "Validated TDS applicability, statutory sections, and bank account details",
      "Used Claude-assisted development and structured prompting for edge-case discovery",
      "Cached master compliance lookups in Redis for low-latency validation",
    ],
    technologies: ["Node.js", "TypeScript", "Express.js", "MySQL", "Sequelize", "Redis", "Claude AI"],
    architectureFlow: {
      steps: [
        { name: "Entity Onboarding", description: "Vendor / Customer creation payload", type: "client" },
        { name: "Ajv & Type Guard", description: "Strict schema & type verification", type: "gateway" },
        { name: "GST & TDS Rules", description: "Regular/Composition/SEZ & TDS sections", type: "service" },
        { name: "Redis Cache", description: "Fast statutory code & tax lookup", type: "queue" },
        { name: "Ledger Foundation", description: "ACID-committed MySQL records", type: "db" },
      ],
    },
    features: [
      "Zero downstream invoicing failures via upfront statutory validation",
      "Supports Regular, Composition, Unregistered, and SEZ GST classifications",
      "Bank & TDS section integrity enforced before ledger entry",
    ],
    highlights: [
      "Protected accounting integrity across all downstream ledger and invoicing flows",
      "Accelerated edge-case discovery with structured AI-assisted workflows",
    ],
  },
  {
    id: "lead-platform",
    slug: "lead-platform",
    projectNumber: "03",
    title: "Lemai CRM — Unified Lead Ingestion Gateway",
    headline: "ONE GATEWAY. 5–8 WEBSITES. ZERO DUPLICATE CODE.",
    category: "System Integration / Security",
    status: "COMPLETED",
    overview:
      "Consolidated fragmented per-site lead scripts into one unified Node.js/Express ingestion gateway serving 5–8 company websites, hardening public endpoints with server-side Google reCAPTCHA verification and configurable routing pipelines.",
    keyResponsibilities: [
      "Unified 5–8 disparate web property lead forms into one Express.js gateway",
      "Hardened public endpoints with server-side Google reCAPTCHA verification",
      "Rejected bot traffic prior to any database write or CRM dispatch",
      "Designed configurable site-specific routing pipelines that normalize payloads",
      "Enabled zero-duplicate-backend-code onboarding for new web properties",
    ],
    technologies: ["Node.js", "Express.js", "Google reCAPTCHA", "REST APIs", "CRM Webhooks"],
    architectureFlow: {
      steps: [
        { name: "5–8 Web Properties", description: "Distributed marketing & product sites", type: "client" },
        { name: "Ingestion Gateway", description: "Unified origin-aware Express router", type: "gateway" },
        { name: "reCAPTCHA Guard", description: "Server-side bot rejection pre-DB", type: "service" },
        { name: "Payload Normalizer", description: "Configurable site-specific pipelines", type: "queue" },
        { name: "Lemai CRM", description: "Normalized lead dispatch & logging", type: "output" },
      ],
    },
    features: [
      "Config-driven site onboarding with zero duplicate backend code",
      "Server-side bot mitigation blocking spam before DB writes",
      "Normalized CRM payload contracts across heterogeneous forms",
    ],
    highlights: [
      "Unified 5–8 commercial websites behind a single hardened API gateway",
      "Eliminated bot pollution in CRM pipelines via server-side reCAPTCHA",
    ],
  },
  {
    id: "erp-platform",
    slug: "erp-platform",
    projectNumber: "04",
    title: "Internal ERP Ecosystem",
    headline: "SELF-LEARNING, TUC CARDS, LIVE SESSIONS & PLACEMENT ENGINE.",
    category: "Enterprise Operations / EdTech",
    status: "COMPLETED",
    overview:
      "Engineered core ERP modules across the stack with consistent API contracts and RBAC middleware — spanning Self-Learning video streaming, TUC student identity cards, Live Session & Demo scheduling, and an automated Placement Eligibility engine.",
    keyResponsibilities: [
      "Self-Learning media pipeline: secure file upload and video lecture streaming with progress tracking",
      "TUC Cards module: APIs & relational schemas to issue, update, track, and validate student IDs",
      "Live Session & Demo engine: scheduling, seat availability counters, registration, and attendance logging",
      "Rule-driven Placement Eligibility engine evaluating exam scores and course completion",
      "Enforced granular RBAC middleware across all internal endpoints",
    ],
    technologies: ["Node.js", "TypeScript", "Express.js", "MySQL", "Sequelize", "Redis", "RBAC"],
    architectureFlow: {
      steps: [
        { name: "RBAC Middleware", description: "Role & permission enforcement", type: "gateway" },
        { name: "Media Pipeline", description: "Secure upload, streaming & progress", type: "service" },
        { name: "TUC & Live Engine", description: "ID validation & seat-locked demos", type: "service" },
        { name: "Placement Rules", description: "Exam & completion shortlisting", type: "queue" },
        { name: "MySQL + Redis", description: "Normalized schemas & hot cache", type: "db" },
      ],
    },
    features: [
      "Seat-availability counters preventing overbooking in live demo sessions",
      "Configurable placement thresholds automating student shortlisting",
      "End-to-end media streaming and progress persistence",
    ],
    highlights: [
      "Unified 4 mission-critical ERP subsystems under consistent API contracts",
      "Automated placement shortlisting replacing manual spreadsheet evaluation",
    ],
  },
  {
    id: "asset-management",
    slug: "asset-management",
    projectNumber: "05",
    title: "HRMS Asset Management Module",
    headline: "CUSTODIAN TRACEABILITY WITH GRANULAR RBAC.",
    category: "Enterprise HRMS Extension",
    status: "COMPLETED",
    overview:
      "Led backend development of the Asset Management module inside Emplai HRMS — governing registration, allocation, return workflows, status transitions, and historical audit logs with granular RBAC.",
    keyResponsibilities: [
      "Asset registration, serial tracking, and inventory state modeling",
      "Employee allocation and return workflows with custodian history",
      "Strict status transition state machine preventing invalid states",
      "Granular RBAC and standardized operational audit logging",
    ],
    technologies: ["Node.js", "Express.js", "MySQL", "Sequelize", "RBAC", "Audit Trails"],
    architectureFlow: {
      steps: [
        { name: "Registration", description: "Asset metadata & serial indexing", type: "client" },
        { name: "RBAC Gate", description: "Authorized HR/IT admin verification", type: "gateway" },
        { name: "Allocation", description: "Employee binding & handover state", type: "service" },
        { name: "Return & Inspect", description: "Condition check & pool restoration", type: "service" },
        { name: "Audit History", description: "Standardized custodian change logs", type: "output" },
      ],
    },
    features: [
      "State-machine guarded transitions (Available -> Allocated -> Returned)",
      "Zero orphaned hardware during employee offboarding",
    ],
    highlights: [
      "Full custodian traceability integrated with Emplai HRMS directory",
    ],
  },
  {
    id: "ssr-platform",
    slug: "ssr-platform",
    projectNumber: "06",
    title: "Teksversity SSR Platform (teksacademy.com)",
    headline: "SHIPPED SOLO IN 3 MONTHS. BUILT FOR SPEED & SEO.",
    category: "Public Educational Web Platform",
    status: "COMPLETED",
    overview:
      "Took solo end-to-end ownership of a production SSR platform backend as an Intern, shipping the complete Node.js/Express/MySQL backend in 3 months and earning promotion to Full-Time Software Developer.",
    keyResponsibilities: [
      "Solo end-to-end backend architecture and production deployment in 3 months",
      "REST APIs with pagination and dynamic multi-parameter filtering for fast SSR",
      "Automated technical SEO infrastructure generating dynamic sitemap.xml and robots.txt",
    ],
    technologies: ["Node.js", "Express.js", "MySQL", "SSR Architecture", "SEO APIs"],
    architectureFlow: {
      steps: [
        { name: "Search Bots & Users", description: "Crawlers & SSR page requests", type: "client" },
        { name: "Express Router", description: "Filter parsing & route dispatch", type: "gateway" },
        { name: "Paginated API", description: "Multi-parameter MySQL queries", type: "service" },
        { name: "Dynamic SEO", description: "Live sitemap.xml & robots.txt", type: "output" },
      ],
    },
    features: [
      "Dynamic sitemap.xml & robots.txt endpoints for instant crawler indexing",
      "Low-TTFB paginated and filtered content APIs",
    ],
    highlights: [
      "Earned promotion from Intern to Full-Time Software Developer within 3 months",
    ],
  },
  {
    id: "student-performance",
    slug: "student-performance",
    projectNumber: "07",
    title: "Student Performance Prediction",
    headline: "STATISTICAL FEATURE ANALYSIS & REGRESSION MODELING.",
    category: "Machine Learning / Analytics",
    status: "COMPLETED",
    overview:
      "Academic ML project building Linear Regression and Decision Tree models with data cleaning, feature analysis, and visual distribution reporting in Python.",
    keyResponsibilities: [
      "Data cleaning, missing value imputation, and feature correlation analysis",
      "Trained and benchmarked Linear Regression and Decision Tree models",
      "Visualized feature importance and predictive error distributions",
    ],
    technologies: ["Python", "Scikit-Learn", "Pandas", "Matplotlib"],
    architectureFlow: {
      steps: [
        { name: "Raw Dataset", description: "Academic & study-hour features", type: "client" },
        { name: "Data Cleaning", description: "Imputation & normalization", type: "service" },
        { name: "ML Models", description: "Linear Regression & Decision Trees", type: "service" },
        { name: "Insights", description: "Feature analysis & evaluation", type: "output" },
      ],
    },
    highlights: [
      "Demonstrates analytical depth alongside production backend engineering",
    ],
  },
];
