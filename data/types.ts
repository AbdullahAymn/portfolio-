export type ProjectGroup = "enterprise" | "freelance";

export interface Project {
  id: string;
  group: ProjectGroup;
  title: string;
  shortTitle: string;
  status: string;
  badge: string;
  year: string;
  thumbnail: string | null;
  shortDescription: string;
  seoDescription: string;
  description: string;
  contributions: string[];
  tech: string[];
  screenshots: string[];
  link?: string | null;
  demo?: string | null;
  architectureModules?: string[];
  ndaNote?: string;
}

export type SkillCategory = "frontend" | "mobile" | "ui" | "cloud";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  level: number;
  detail: string;
}

export interface JourneyStage {
  stage: string;
  shortLabel: string;
  title: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  isCurrent?: boolean;
}
