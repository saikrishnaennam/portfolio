import { ExperienceMilestone } from "@/types";

export const experienceData: ExperienceMilestone[] = [
  {
    id: "hrms-saas-developer",
    period: "Nov 2025 – Nov 2026",
    role: "Software Developer (Full-Time), Backend-Focused",
    company: "Kapil Knowledge Hub Pvt. Ltd. (Info Mark Labs)",
    type: "Full-Time",
    location: "Hyderabad, India",
    description:
      "Promoted from Intern to Full-Time within 3 months of joining. Contributed to 5 production products across multi-tenant HRMS SaaS, GST/TDS Accounting & Financial Management, unified CRM lead ingestion, and internal ERP ecosystems.",
    achievements: [
      "Accounting & Financial Management Tool: Designed and validated Vendor & Customer creation flows enforcing GST type (Regular, Composition, Unregistered, SEZ), TDS applicability/sections, and bank details at creation",
      "Emplai HRMS (15-member team): Architected the end-to-end multi-tenant Payroll engine with configurable earnings/deductions, salary revisions, automated payslips, multi-level approval state machines, and immutable audit trails",
      "Asset Management Module: Led backend development for asset registration, allocation, return workflows, status transitions, and granular RBAC",
      "Lemai CRM Gateway: Consolidated fragmented per-site lead scripts from 5–8 websites into one unified Node.js/Express ingestion gateway with server-side Google reCAPTCHA verification",
      "Internal ERP Ecosystem: Engineered Self-Learning media streaming, TUC Cards student identity module, Live Session & Demo engine, and rule-driven Placement Eligibility engine",
    ],
    responsibilities: [
      "Architecting scalable REST APIs and multi-tenant schemas using Node.js, TypeScript, Express.js, MySQL, Sequelize, and Redis",
      "Enforcing RBAC middleware, Ajv schema validation, ACID transactions, and immutable audit trails",
      "Leveraging Claude-assisted development and structured prompting to accelerate schema design and edge-case discovery",
      "Optimizing MySQL queries & indexing and publishing API contracts for frontend and mobile teams",
    ],
    technologies: [
      "Node.js",
      "TypeScript",
      "Express.js",
      "MySQL",
      "Sequelize",
      "Redis",
      "RBAC",
      "Google reCAPTCHA",
      "Claude AI",
    ],
    isCurrent: true,
  },
  {
    id: "backend-intern",
    period: "26 Aug 2025 – Nov 2025",
    role: "Node.js Backend Developer (Intern)",
    company: "Kapil Knowledge Hub Pvt. Ltd. (Info Mark Labs)",
    type: "Internship",
    location: "Hyderabad, India",
    description:
      "Took solo end-to-end ownership of a production SSR Educational Platform (teksacademy.com), shipping the complete backend in 3 months and converting to a Full-Time Software Developer role.",
    achievements: [
      "Independently architected, built, and shipped the production SSR platform backend within 3 months",
      "Built REST APIs with pagination and dynamic multi-parameter filtering for fast, SEO-friendly server-side rendered pages",
      "Engineered automated technical SEO infrastructure dynamically generating sitemap.xml and robots.txt endpoints",
    ],
    responsibilities: [
      "Designing Express.js REST endpoints and MySQL schemas for course, blog, and SEO content delivery",
      "Implementing pagination, multi-field filtering, and fast search capabilities",
      "Managing production deployment discipline, Git workflows, and Postman API verification",
    ],
    technologies: ["Node.js", "Express.js", "MySQL", "SSR Architecture", "SEO (sitemap.xml / robots.txt)", "Git"],
    isCurrent: false,
  },
];
