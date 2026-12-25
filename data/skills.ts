import type { SkillCategory, SkillItem } from "./types";

export const SKILL_CATEGORIES: Array<{
  id: "all" | SkillCategory;
  label: string;
}> = [
  { id: "all", label: "ALL [16]" },
  { id: "frontend", label: "CORE FRONT-END" },
  { id: "ui", label: "UI, DATA & I18N" },
  { id: "mobile", label: "EXTRA: MOBILE & REAL-TIME" },
  { id: "cloud", label: "EXTRA: CLOUD, CI/CD & API" },
];

export const SKILLS: SkillItem[] = [
  // Frontend & Architecture
  {
    name: "React 19 & Next.js (App Router)",
    category: "frontend",
    level: 96,
    detail: "SSR, static generation, React Compiler & scalable modular architecture",
  },
  {
    name: "Micro-Frontends (Module Federation)",
    category: "frontend",
    level: 92,
    detail: "12+ federated Vite ERP apps connected through a unified host shell",
  },
  {
    name: "TypeScript & Clean Architecture",
    category: "frontend",
    level: 92,
    detail: "Strict typing, domain boundaries, maintainable multi-team codebases",
  },
  {
    name: "Zustand & State Management",
    category: "frontend",
    level: 90,
    detail: "Predictable cross-module client state and secure session flows",
  },
  {
    name: "Shared npm UI Packages",
    category: "frontend",
    level: 88,
    detail: "Internal reusable component library released via semantic-release",
  },

  // Extra Workflow: Mobile & Real-Time
  {
    name: "React Native & Expo (iOS / Android)",
    category: "mobile",
    level: 84,
    detail:
      "Extra cross-workflow capability: EAS builds, native camera, location, files & push notifications",
  },
  {
    name: "SignalR & Real-Time WebSockets",
    category: "mobile",
    level: 86,
    detail: "Live chat, push status updates, and event-driven ERP screens",
  },
  {
    name: "Auth & SSO (Azure MSAL / OAuth2)",
    category: "mobile",
    level: 88,
    detail: "Enterprise web SSO, AppAuth mobile flows & role-based access control",
  },

  // UI, Data & i18n
  {
    name: "Tailwind CSS & Design Systems",
    category: "ui",
    level: 95,
    detail: "Semantic CSS tokens, responsive layouts, accessible UI patterns",
  },
  {
    name: "DevExtreme & Data Dashboards",
    category: "ui",
    level: 88,
    detail: "High-density enterprise grids, Chart.js & Recharts analytics views",
  },
  {
    name: "PDF & Excel Export Pipelines",
    category: "ui",
    level: 87,
    detail: "Automated client reports using ExcelJS, jsPDF, pdf-lib & mammoth",
  },
  {
    name: "Rich Text & STEM (TipTap / KaTeX)",
    category: "ui",
    level: 84,
    detail: "Structured LMS editors, math rendering & branded QR code workflows",
  },
  {
    name: "i18n (Arabic RTL / English LTR) & SEO",
    category: "ui",
    level: 95,
    detail: "Full RTL parity via i18next, metadata, sitemaps & Core Web Vitals",
  },

  // Cloud, CI/CD & Backend (Hands-On)
  {
    name: "Azure DevOps Pipelines & Automation",
    category: "cloud",
    level: 82,
    detail: "CI/CD YAML pipelines & multi-tenant new-company provisioning scripts",
  },
  {
    name: "Docker & Nginx Containerization",
    category: "cloud",
    level: 80,
    detail: "Container builds, SPA routing templates & multi-stage environment configs",
  },
  {
    name: "Testing & Hands-On Backend (.NET / Node)",
    category: "cloud",
    level: 78,
    detail:
      "Extra cross-workflow support: Vitest, RTL, Playwright E2E, Node.js APIs & .NET Auth collaboration",
  },
];
