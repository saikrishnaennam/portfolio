import { ExperienceMilestone } from "@/types";

export const experienceData: ExperienceMilestone[] = [
  {
    id: "hrms-saas-developer",
    period: "June 2026 – Present",
    role: "Backend Developer — HRMS SaaS",
    company: "Infoz IT Solutions Pvt. Ltd.",
    type: "SaaS Development",
    location: "Hyderabad, India",
    description:
      "Spearheading backend engineering for flagship multi-tenant HRMS products, focusing on high-stakes financial modules, enterprise workflows, and centralized multi-site ingestion systems.",
    achievements: [
      "Completed and shipped the core Payroll Management System with custom salary structure rules, automated calculations, and approval workflows",
      "Architected the Unified Lead Capture Platform, centralizing form ingestion and bot verification across multiple commercial websites",
      "Actively architecting the backend Asset Management lifecycle module with strict custodian audit logging",
    ],
    responsibilities: [
      "Designing relational schemas and transactional boundaries in MySQL via Sequelize",
      "Writing deterministic payroll computation engines with zero calculation discrepancies",
      "Implementing server-side Google reCAPTCHA validation and CRM synchronization pipelines",
      "Collaborating with product managers to translate complex business workflows into robust API contracts",
    ],
    technologies: ["Node.js", "Express.js", "MySQL", "Sequelize", "REST APIs", "reCAPTCHA", "SaaS Architecture"],
    isCurrent: true,
  },
  {
    id: "erp-backend-developer",
    period: "November 2025 – June 2026",
    role: "Backend Developer — ERP System",
    company: "Infoz IT Solutions Pvt. Ltd.",
    type: "Full-Time",
    location: "Hyderabad, India",
    description:
      "Core engineer responsible for building scalable business operational modules across education ERP systems, ensuring robust access control and high database throughput.",
    achievements: [
      "Engineered Self-Learning course content delivery APIs supporting multimedia uploads and progress tracking",
      "Built Session & Demo scheduling infrastructure managing student registrations and real-time mentor availability",
      "Devised an automated Placement Eligibility engine evaluating candidate test metrics against dynamic company benchmarks",
      "Implemented comprehensive Role-Based Access Control (RBAC) across multi-tier user hierarchies",
    ],
    responsibilities: [
      "Developing performant RESTful endpoints using Express.js and MVC design patterns",
      "Enforcing strict authorization middlewares and data sanitization routines",
      "Optimizing complex SQL joins and indexing to maintain sub-100ms query performance",
      "Supporting cross-module integrations and automated batch tasks",
    ],
    technologies: ["Node.js", "Express.js", "MySQL", "Sequelize", "RBAC", "MVC Pattern"],
    isCurrent: false,
  },
  {
    id: "backend-intern",
    period: "August 2025 – November 2025",
    role: "Node.js Backend Developer Intern",
    company: "Infoz IT Solutions Pvt. Ltd.",
    type: "Internship",
    location: "Hyderabad, India",
    description:
      "Immersed in production backend engineering, tasked with taking an educational platform from initial specifications to live production deployment.",
    achievements: [
      "Independently designed, built, and shipped the production SSR platform backend within three months",
      "Automated dynamic sitemap.xml and robots.txt generation, significantly enhancing search engine crawlability",
      "Built structured JSON-LD integration APIs enabling rich search result snippets",
    ],
    responsibilities: [
      "Creating dynamic API endpoints consumed by server-rendered client applications",
      "Implementing pagination, multi-field filtering, and fast keyword search capabilities",
      "Learning production deployment routines, git branching discipline, and API testing in Postman",
    ],
    technologies: ["Node.js", "Express.js", "SSR Architectures", "Postman", "Git"],
    isCurrent: false,
  },
];
