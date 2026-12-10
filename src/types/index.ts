export type ProjectStatus = "COMPLETED" | "ONGOING" | "IN PROGRESS";

export interface Project {
  id: string;
  slug: string;
  projectNumber: string;
  title: string;
  headline: string;
  category: string;
  status: ProjectStatus;
  overview: string;
  keyResponsibilities: string[];
  technologies: string[];
  architectureFlow: {
    steps: {
      name: string;
      description?: string;
      type: "client" | "gateway" | "service" | "db" | "queue" | "output";
    }[];
  };
  features?: string[];
  highlights?: string[];
  imagePath?: string;
}

export interface ExperienceMilestone {
  id: string;
  period: string;
  role: string;
  company: string;
  type: "Internship" | "Full-Time" | "SaaS Development";
  location: string;
  description: string;
  achievements: string[];
  responsibilities: string[];
  technologies: string[];
  isCurrent?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  concepts: string[];
  projectReferences: {
    name: string;
    slug: string;
  }[];
}

export interface NavItem {
  name: string;
  href: string;
  badge?: string;
  isExternal?: boolean;
}

export interface ProfileInfo {
  name: string;
  shortName: string;
  role: string;
  location: string;
  brandStatement: string;
  supportingStatements: string[];
  bio: string;
  heroHeadline: {
    line1: string;
    line2: string;
  };
  heroContent: string;
  technicalLabels: string[];
  stats: {
    label: string;
    value: string;
    detail: string;
  }[];
  socials: {
    github: string;
    linkedin: string;
    email: string;
    phone?: string;
    resume?: string;
  };
  education: {
    degree: string;
    field: string;
    institution: string;
    period: string;
    score: string;
    highlights: string[];
  };
  interests: string[];
  philosophy: string;
}
