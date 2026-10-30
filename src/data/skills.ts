import { SkillGroup } from "@/types";

export const skillsData: SkillGroup[] = [
  {
    id: "backend-engineering",
    title: "Backend Engineering & API Architecture",
    description:
      "Designing clean, maintainable, and high-throughput server-side applications following MVC principles and modular service boundaries.",
    technologies: ["Node.js", "Express.js", "REST APIs", "MVC Pattern", "Server-Side Rendering (SSR)", "Middleware Pipelines"],
    concepts: [
      "RESTful API design and status code consistency",
      "Request lifecycle management & global error handlers",
      "Idempotency and transactional service design",
      "Payload sanitization, serialization, and compression",
    ],
    projectReferences: [
      { name: "Payroll Management System", slug: "payroll-system" },
      { name: "Teksversity SSR Platform", slug: "ssr-platform" },
      { name: "ERP Platform", slug: "erp-platform" },
    ],
  },
  {
    id: "database-engineering",
    title: "Database Engineering & Optimization",
    description:
      "Architecting relational data models, managing transactional integrity, and tuning queries to guarantee high availability and sub-100ms latencies.",
    technologies: ["MySQL", "Sequelize ORM", "SQL", "MongoDB", "Transactions", "Composite Indexing"],
    concepts: [
      "Relational schema normalization & foreign key constraints",
      "ACID compliance & row-level transactional locking",
      "Query optimization, EXPLAIN analysis, and indexing strategies",
      "Migration management and seed versioning",
    ],
    projectReferences: [
      { name: "Payroll Management System", slug: "payroll-system" },
      { name: "Asset Management Module", slug: "asset-management" },
      { name: "ERP Platform", slug: "erp-platform" },
    ],
  },
  {
    id: "workflow-engineering",
    title: "Business Workflow Engineering",
    description:
      "Transforming complex business rules, multi-stage approval hierarchies, and deterministic financial logic into resilient code.",
    technologies: ["Payroll Engine", "State Machines", "Approval Hierarchies", "Audit Logging", "Revision Tracking"],
    concepts: [
      "Deterministic financial computation with strict precision",
      "State transition gating (Available -> Allocated -> Retired)",
      "Multi-tenant company boundary isolation",
      "Immutable audit trails for compliance audits",
    ],
    projectReferences: [
      { name: "Payroll Management System", slug: "payroll-system" },
      { name: "Asset Management Module", slug: "asset-management" },
      { name: "Placement Eligibility Engine", slug: "erp-platform" },
    ],
  },
  {
    id: "security-authorization",
    title: "Security, Auth & Bot Mitigation",
    description:
      "Hardening public endpoints, implementing multi-tier permission matrices, and stopping automated abuse at the network edge.",
    technologies: ["RBAC", "Authentication & Authorization", "Google reCAPTCHA", "Input Validation (Zod)", "CORS & Headers"],
    concepts: [
      "Role-Based Access Control across multi-tier user hierarchies",
      "Server-side reCAPTCHA token verification",
      "Defense-in-depth against SQL injection and parameter tampering",
      "Graceful rate limiting and abuse throttling",
    ],
    projectReferences: [
      { name: "Unified Lead Platform", slug: "lead-platform" },
      { name: "ERP Platform", slug: "erp-platform" },
    ],
  },
  {
    id: "infrastructure-integration",
    title: "Infrastructure & System Integration",
    description:
      "Connecting disparate distributed systems, coordinating external CRM routing, and managing reliable notification delivery.",
    technologies: ["CRM Webhooks", "Resend / SendGrid", "REST Integrations", "Redis (Concepts)", "BullMQ (Concepts)"],
    concepts: [
      "Centralized API gateway design for multi-site ingestion",
      "Fail-safe retry mechanisms on external dispatch failure",
      "Dynamic sitemap.xml and robots.txt generation",
      "Decoupled asynchronous event and notification dispatch",
    ],
    projectReferences: [
      { name: "Unified Lead Platform", slug: "lead-platform" },
      { name: "Teksversity SSR Platform", slug: "ssr-platform" },
    ],
  },
  {
    id: "tools-practices",
    title: "Engineering Tools & Disciplined Practices",
    description:
      "Employing rigorous version control, detailed API documentation, and strict testing practices to guarantee production readiness.",
    technologies: ["Git & GitHub", "Postman", "Swagger / OpenAPI", "TypeScript", "VS Code", "ESLint"],
    concepts: [
      "Feature branch discipline and semantic commit histories",
      "Mocking and automated request simulation",
      "Type safety throughout request and response lifecycles",
      "Continuous local testing and performance verification",
    ],
    projectReferences: [
      { name: "Portfolio Master V2", slug: "" },
      { name: "All Production Systems", slug: "" },
    ],
  },
];
