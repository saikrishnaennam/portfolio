import { SkillGroup } from "@/types";

export const skillsData: SkillGroup[] = [
  {
    id: "backend-engineering",
    title: "Backend & Multi-Tenant Architecture",
    description:
      "Designing high-throughput REST APIs, MVC services, state-machine workflows, and SSR backends in Node.js, TypeScript, Express.js, and Next.js.",
    technologies: ["Node.js", "TypeScript", "Express.js", "Next.js", "REST APIs", "MVC Architecture", "SSR"],
    concepts: [
      "Multi-tenant SaaS isolation & middleware pipelines",
      "State-machine workflows & approval hierarchies",
      "Idempotent service design & global error handling",
      "Published OpenAPI / Swagger contracts for cross-functional teams",
    ],
    projectReferences: [
      { name: "Emplai HRMS Payroll Engine", slug: "payroll-system" },
      { name: "Accounting & Financial Tool", slug: "accounting-tool" },
      { name: "Teksversity SSR Platform", slug: "ssr-platform" },
    ],
  },
  {
    id: "database-engineering",
    title: "Databases, Caching & Validation",
    description:
      "Architecting normalized relational schemas, ACID transactions, Redis caching layers, and strict Ajv schema validation for sub-100ms queries.",
    technologies: ["MySQL", "Redis", "MongoDB", "Sequelize ORM", "Mongoose", "Ajv Validation"],
    concepts: [
      "Relational schema design, indexing & query optimization",
      "ACID transactions & row-level integrity",
      "Redis caching for hot compliance & session lookups",
      "Strict request payload validation with Ajv & Zod",
    ],
    projectReferences: [
      { name: "Emplai HRMS Payroll Engine", slug: "payroll-system" },
      { name: "Accounting & Financial Tool", slug: "accounting-tool" },
      { name: "Internal ERP Ecosystem", slug: "erp-platform" },
    ],
  },
  {
    id: "security-authorization",
    title: "Security, RBAC & Bot Defense",
    description:
      "Hardening public ingestion gateways with server-side Google reCAPTCHA, enforcing granular RBAC, and maintaining immutable audit trails.",
    technologies: ["RBAC", "Google reCAPTCHA", "Auth & Authz", "Input Validation", "Audit Trails"],
    concepts: [
      "Granular Role-Based Access Control across multi-tier roles",
      "Server-side Google reCAPTCHA rejecting bots pre-DB write",
      "Immutable audit trails for payroll, assets & compliance",
      "Rate limiting & defense-in-depth input sanitization",
    ],
    projectReferences: [
      { name: "Lemai CRM Lead Gateway", slug: "lead-platform" },
      { name: "HRMS Asset Management", slug: "asset-management" },
      { name: "Internal ERP Ecosystem", slug: "erp-platform" },
    ],
  },
  {
    id: "workflow-engineering",
    title: "Domain & Compliance Engines",
    description:
      "Translating complex statutory GST/TDS rules, payroll calculations, and placement eligibility thresholds into deterministic backend engines.",
    technologies: ["Payroll Processing", "GST & TDS", "HRMS & ERP", "Reporting APIs", "State Machines"],
    concepts: [
      "GST classifications (Regular, Composition, Unregistered, SEZ)",
      "TDS applicability, sections & bank detail verification",
      "Deterministic gross-to-net payroll & revision workflows",
      "Automated placement eligibility & seat-locked demo booking",
    ],
    projectReferences: [
      { name: "Accounting & Financial Tool", slug: "accounting-tool" },
      { name: "Emplai HRMS Payroll Engine", slug: "payroll-system" },
      { name: "Internal ERP Ecosystem", slug: "erp-platform" },
    ],
  },
  {
    id: "infrastructure-integration",
    title: "Integrations, Media & Technical SEO",
    description:
      "Building unified multi-site CRM gateways, secure video media streaming pipelines, and automated technical SEO infrastructure.",
    technologies: ["CRM Integration", "Media Streaming", "Third-Party APIs", "sitemap.xml", "robots.txt"],
    concepts: [
      "Config-driven payload normalization across 5–8 websites",
      "Secure video lecture upload, streaming & progress tracking",
      "Dynamic sitemap.xml & robots.txt generation for SSR",
      "Resilient webhook & third-party API synchronization",
    ],
    projectReferences: [
      { name: "Lemai CRM Lead Gateway", slug: "lead-platform" },
      { name: "Internal ERP Ecosystem", slug: "erp-platform" },
      { name: "Teksversity SSR Platform", slug: "ssr-platform" },
    ],
  },
  {
    id: "tools-practices",
    title: "AI-Assisted Engineering & Tooling",
    description:
      "Accelerating schema architecture, edge-case discovery, and API verification using Claude AI, structured prompting, Postman, and Swagger.",
    technologies: ["Claude AI", "Prompt Engineering", "Git & GitHub", "Postman", "Swagger/OpenAPI", "Power BI"],
    concepts: [
      "Claude-assisted schema design & edge-case discovery",
      "Structured prompt engineering for backend reliability",
      "OpenAPI / Swagger contract publishing & Postman suites",
      "Agile/Scrum delivery in 15-member cross-functional teams",
    ],
    projectReferences: [
      { name: "Accounting & Financial Tool", slug: "accounting-tool" },
      { name: "Emplai HRMS Payroll Engine", slug: "payroll-system" },
    ],
  },
];
