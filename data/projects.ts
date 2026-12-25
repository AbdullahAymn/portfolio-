import type { Project } from "./types";

export const PROJECTS: Project[] = [
  // =========================================================================
  // Tier 1 — CoreVera Enterprise Work (NDA-safe architectural summaries)
  // =========================================================================
  {
    id: "eduvera-erp",
    group: "enterprise",
    title: "EduVera ERP — Micro-Frontend Ecosystem (12+ Modules)",
    shortTitle: "EduVera ERP (12+ MFEs)",
    status: "In Production",
    badge: "COMPANY",
    year: "2025–Present",
    thumbnail: null,
    shortDescription:
      "Large-scale enterprise education ERP built with a host shell and 12+ federated React 19 micro-frontends.",
    seoDescription:
      "EduVera ERP — Enterprise school management platform architected as 12+ federated React 19 micro-frontends with TypeScript, Zustand, SignalR, and Azure MSAL.",
    description:
      "Core enterprise school management ERP engineered as a modular micro-frontend architecture using Vite Module Federation. A unified host shell orchestrates 12+ independently deployable domain apps covering student operations, executive dashboards, real-time messaging, accounting entries, inventory, and an end-to-end HR Enterprise Suite — all with Arabic RTL / English LTR parity and SSO authentication.",
    contributions: [
      "Host shell and federated remote integration with @originjs/vite-plugin-federation",
      "React 19 + React Compiler & TypeScript modules shared cleanly across ERP domains",
      "Enterprise SSO integration using Azure MSAL and centralized Zustand state",
      "Real-time notifications and messaging workflows powered by SignalR",
      "High-density data grids, reporting, and exports via DevExtreme, Chart.js, jsPDF & ExcelJS",
      "Full bilingual Arabic (RTL) / English (LTR) support with i18next",
    ],
    tech: [
      "React 19",
      "Vite Federation",
      "TypeScript",
      "Zustand",
      "SignalR",
      "Azure MSAL",
      "DevExtreme",
      "i18next RTL",
    ],
    screenshots: [],
    architectureModules: [
      "Host Shell & Navigation",
      "Students & Admissions",
      "Executive Dashboard",
      "Real-Time Chat (SignalR)",
      "Accounting Entries",
      "Inventory Management",
      "Core HR Suite",
      "HR Financial & Payroll",
      "Biometric Fingerprints",
      "HR Governance",
      "HR Legal Affairs",
      "Recruitment & Vacations",
    ],
    ndaNote:
      "Private enterprise system — public summary only (no proprietary client data, endpoints, or internal screenshots disclosed).",
  },
  {
    id: "eduvera-lms",
    group: "enterprise",
    title: "EduVera LMS Module",
    shortTitle: "EduVera LMS Module",
    status: "In Production",
    badge: "COMPANY",
    year: "2025–Present",
    thumbnail: null,
    shortDescription:
      "Federated Learning Management System featuring rich math/STEM editing, QR workflows, and analytics.",
    seoDescription:
      "EduVera LMS — Federated Learning Management micro-frontend featuring TipTap, KaTeX STEM editing, SignalR updates, and RTL localization.",
    description:
      "Specialized Learning Management micro-frontend plugged directly into the EduVera ERP host shell. Built to support teachers and students with structured rich-text authoring, STEM math rendering, dynamic QR code workflows, real-time notifications, interactive reporting dashboards, and seamless Arabic/English switching.",
    contributions: [
      "Rich-text & STEM authoring experience using TipTap extensions and KaTeX math rendering",
      "Branded QR code generation and interactive document workflows",
      "DevExtreme reporting views, Recharts/Chart.js analytics & PDF/Excel exports",
      "SignalR real-time status events inside the federated LMS bundle",
      "Containerized Docker + Nginx deployment config for multi-environment delivery",
    ],
    tech: [
      "React 19",
      "TipTap",
      "KaTeX",
      "SignalR",
      "DevExtreme",
      "QR Styling",
      "Docker",
      "i18next RTL",
    ],
    screenshots: [],
    architectureModules: [
      "TipTap Rich Content Editor",
      "KaTeX Math Formula Engine",
      "QR Workflow Utilities",
      "Analytics & Export Pipeline",
      "Bilingual RTL/LTR Views",
    ],
    ndaNote:
      "Private enterprise module — summarized at the architectural & engineering role level only.",
  },
  {
    id: "corevera-mobile",
    group: "enterprise",
    title: "CoreVera Mobile App (iOS & Android)",
    shortTitle: "CoreVera Mobile App",
    status: "In Production",
    badge: "RN MOBILE",
    year: "2025–Present",
    thumbnail: null,
    shortDescription:
      "Cross-platform React Native & Expo companion app with SignalR live updates, OAuth2, and native modules.",
    seoDescription:
      "CoreVera Mobile App — Cross-platform React Native & Expo application for iOS and Android featuring OAuth2 SSO, SignalR, push notifications, and RTL support.",
    description:
      "Cross-platform iOS and Android companion application built with React Native and Expo for the CoreVera ecosystem. Connects securely via OAuth2/AppAuth, delivers real-time updates through SignalR, integrates native device capabilities (camera, location, document picker, media sharing, push notifications), and supports Arabic Cairo typography and RTL layouts across multi-environment EAS builds.",
    contributions: [
      "Built cross-platform mobile navigation flows with React Navigation (iOS & Android)",
      "Integrated OAuth2 authentication (react-native-app-auth & expo-auth-session)",
      "Wired real-time SignalR messaging, push notifications & background updates",
      "Integrated native camera, location, file system, document/image picker & sharing",
      "Configured multi-environment EAS Build / OTA updates and custom Expo config plugins",
    ],
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "EAS Build",
      "SignalR",
      "OAuth2",
      "Push Notifications",
      "i18next RTL",
    ],
    screenshots: [],
    architectureModules: [
      "Expo + EAS Multi-Env (Dev/UAT/Prod)",
      "OAuth2 / AppAuth Config Plugins",
      "SignalR Real-Time Channel",
      "Camera, Location & File Modules",
      "Cairo Font & RTL Arabic UX",
    ],
    ndaNote:
      "Private enterprise mobile application — high-level technical overview only.",
  },
  {
    id: "corevera-platform-devops",
    group: "enterprise",
    title: "Shared UI Package & Azure CI/CD Automation",
    shortTitle: "Shared UI Pkg & Azure CI/CD",
    status: "In Production",
    badge: "DEVOPS",
    year: "2025–Present",
    thumbnail: null,
    shortDescription:
      "Internal shared npm library, Docker/Nginx builds, Azure DevOps pipelines, automated testing & .NET Auth collaboration.",
    seoDescription:
      "Shared UI Component Package & Azure CI/CD Automation — Private npm library with semantic-release, Docker/Nginx, Azure Pipelines, Playwright/Vitest, and .NET Auth collaboration.",
    description:
      "Platform engineering and delivery layer powering CoreVera's micro-frontend fleet. Combines a versioned private npm package (shared UI components, auth helpers, API clients, and i18n utilities published via semantic-release) with containerized Docker/Nginx builds, Azure DevOps CI/CD pipelines, automated multi-tenant company onboarding YAML workflows, Vitest/Playwright testing, and hands-on collaboration with the .NET Authentication service.",
    contributions: [
      "Maintained shared npm package with conventional commits & semantic-release automation",
      "Worked hands-on with Azure Pipelines YAML builds and multi-tenant onboarding automation",
      "Configured Docker & Nginx template deployments across dev, UAT, and production",
      "Added automated unit & end-to-end test workflows using Vitest, RTL, and Playwright",
      "Collaborated across frontend and .NET Authentication backend service contracts",
    ],
    tech: [
      "npm Package",
      "semantic-release",
      "Azure Pipelines",
      "Docker",
      "Nginx",
      "Playwright",
      "Vitest",
      ".NET Auth",
    ],
    screenshots: [],
    architectureModules: [
      "Shared UI & Auth npm Package",
      "Semantic Release Automation",
      "Azure DevOps CI/CD YAML",
      "Multi-Tenant Onboarding Pipeline",
      "Docker + Nginx Reverse Proxy",
      ".NET Auth Service Collaboration",
    ],
    ndaNote:
      "Internal platform & CI/CD architecture — no pipeline secrets, URLs, or tenant configs disclosed.",
  },

  // =========================================================================
  // Tier 2 — Selected Freelance & Public Showcase (+ many private builds)
  // =========================================================================
  {
    id: "i-fish",
    group: "freelance",
    title: "I Fish – ERP System",
    shortTitle: "I Fish – ERP System",
    status: "Completed",
    badge: "DEMO",
    year: "2024",
    thumbnail: "/projects/I-fish/ifish-thumb.jpg",
    shortDescription:
      "A full ERP system for fishing vessel operations, reporting, dashboards, and management.",
    seoDescription:
      "I Fish ERP System – Full operational dashboards, reporting, and management tools built with React.",
    description:
      "Developed the complete front-end of a large-scale ERP system for fishing vessels, employee tracking, and operational management. Built dashboards, reporting modules with PDF/Excel export, and highly optimized responsive layouts.",
    contributions: [
      "Complete UI architecture using React & Tailwind",
      "Operational dashboards with vessel & employee tracking",
      "Advanced reporting with PDF & Excel export",
      "Interactive charts and analytics",
      "Fully responsive layouts optimized for all devices",
    ],
    tech: ["React", "TailwindCSS", "Charts.js", "PDF Export", "Excel Export"],
    screenshots: [
      "/projects/I-fish/ifish-1.jpg",
      "/projects/I-fish/ifish-2.jpg",
    ],
    link: null,
    demo: "https://i-fish.vercel.app/",
  },
  {
    id: "vay-pocket",
    group: "freelance",
    title: "Vay Pocket Management System",
    shortTitle: "Vay Pocket System",
    status: "Completed",
    badge: "FREELANCE",
    year: "2024",
    thumbnail: "/projects/vaypocket/vaypocket-thumb.jpg",
    shortDescription:
      "Multi-role company/employee management system with dashboards and reporting.",
    seoDescription:
      "Vay Pocket – Role-based company and employee management system with reporting and dashboards.",
    description:
      "Developed a complete front-end system supporting Admin, Manager, Employee, and HR roles with advanced reporting, dashboards, and access control.",
    contributions: [
      "Role-based UI & access control",
      "Dynamic analytics dashboards",
      "PDF & Excel exportable reports",
      "Responsive data tables & forms",
      "High-performance architecture",
    ],
    tech: ["React", "TailwindCSS", "Charts.js"],
    screenshots: [
      "/projects/vaypocket/vp-1.jpg",
      "/projects/vaypocket/vp-2.jpg",
      "/projects/vaypocket/vp-3.jpg",
      "/projects/vaypocket/vp-4.jpg",
    ],
    link: null,
    demo: "https://pettycash-eight.vercel.app/",
  },
  {
    id: "zahrat-elsalam",
    group: "freelance",
    title: "Zahrat El Salam",
    shortTitle: "Zahrat El Salam + CMS",
    status: "Completed",
    badge: "LIVE",
    year: "2024",
    thumbnail: "/projects/zahrat/zahrat-thumb.jpg",
    shortDescription: "Portfolio website with full admin dashboard.",
    seoDescription:
      "Zahrat El Salam – Portfolio website with full admin dashboard.",
    description:
      "Built a responsive portfolio website for a company along with a complete admin control dashboard for managing content.",
    contributions: [
      "Full responsive website",
      "Content management dashboard",
      "Brand-focused UI",
    ],
    tech: ["Next.js", "TailwindCSS"],
    screenshots: [
      "/projects/zahrat/zahrat-thumb.jpg",
      "/projects/zahrat/zahrat-1.jpg",
      "/projects/zahrat/zahrat-4.jpg",
      "/projects/zahrat/zahrat-22.jpg",
      "/projects/zahrat/zahrat-3.jpg",
    ],
    link: "https://zahratelsalam.com/",
    demo: "https://el-salam-furn.vercel.app/",
  },
  {
    id: "zekra-academy",
    group: "freelance",
    title: "Zekra Academy Website",
    shortTitle: "Zekra Academy",
    status: "Completed",
    badge: "LIVE",
    year: "2024",
    thumbnail: "/projects/zekra/zekra-thumb.jpg",
    shortDescription:
      "Figma-to-code conversion for an academy website offering Arabic & Quran services.",
    seoDescription:
      "Zekra Academy – Portfolio website for Arabic learning and Quran services.",
    description:
      "Converted full Figma UI into a responsive and animated website for an academy offering Arabic teaching and Quran services.",
    contributions: [
      "Pixel-perfect Figma to web",
      "Responsive sections & layout",
      "Modern clean UI animations",
    ],
    tech: ["Next.js", "TailwindCSS"],
    screenshots: [
      "/projects/zekra/zekra-1.jpg",
      "/projects/zekra/zekra-2.jpg",
      "/projects/zekra/zekra-3.jpg",
      "/projects/zekra/zekra-4.png",
    ],
    link: "https://zekra-academy.vercel.app/",
    demo: "https://zekra-academy.vercel.app/",
  },
  {
    id: "hurghada-avenue",
    group: "freelance",
    title: "Hurghada Avenue",
    shortTitle: "Hurghada Avenue",
    status: "Completed",
    badge: "LIVE",
    year: "2024",
    thumbnail: "/projects/hurghada/hurghada-thumb.webp",
    shortDescription:
      "Corporate portfolio website showcasing projects and company identity.",
    seoDescription:
      "Hurghada Avenue – Corporate portfolio website built with responsive modern UI.",
    description:
      "Developed the company portfolio website with a clean modern UI, responsive sections, and smooth animations.",
    contributions: [
      "Responsive corporate layout",
      "Project highlights & sections",
      "Performance optimization",
    ],
    tech: ["Next.js", "TailwindCSS"],
    screenshots: [
      "/projects/hurghada/hurghada-1.jpg",
      "/projects/hurghada/hurghada-2.jpg",
      "/projects/hurghada/hurghada-3.jpg",
    ],
    link: "https://hurghada-avenue.vercel.app/",
    demo: "https://hurghada-avenue.vercel.app/",
  },
  {
    id: "bio-geniuses",
    group: "freelance",
    title: "Bio Geniuses — Education Platform",
    shortTitle: "Bio Geniuses Platform",
    status: "Completed",
    badge: "FREELANCE",
    year: "2024",
    thumbnail: "/projects/bio/bio-thumb.jpg",
    shortDescription:
      "Education platform with dashboards, reporting, course uploads, and payments.",
    seoDescription:
      "Bio Geniuses – Modern education platform with analytics, course management, and payment integration.",
    description:
      "Worked on core modules of a modern education platform including course uploads, instructor/admin dashboards, reporting, analytics, and payment integration.",
    contributions: [
      "Admin & instructor dashboards",
      "Reporting & analytics pages",
      "Course upload & management",
      "Student profile page",
      "Payment gateway integration",
    ],
    tech: ["React", "TailwindCSS", "REST APIs"],
    screenshots: [],
    link: null,
    demo: "https://platform-blush-mu.vercel.app/",
  },
  {
    id: "mitra-farm",
    group: "freelance",
    title: "Mitra Farm Platform",
    shortTitle: "Mitra Farm Platform",
    status: "Discontinued",
    badge: "ARCHIVE",
    year: "2024",
    thumbnail: "/projects/mitra-farm/mitra-farm-thumb.jpg",
    shortDescription:
      "A multi-role agricultural service platform for farms, engineers, technicians, and customers.",
    seoDescription:
      "Mitra Farm – Saudi-based agricultural service and product platform for farms, engineers, and customers.",
    description:
      "Front-end development for a large-scale agricultural ecosystem in Saudi Arabia. The system connected farms, engineers, technicians, and customers into one marketplace with dashboards and management tools.",
    contributions: [
      "Role-based dashboards for farmers, customers, and service providers",
      "Product & service marketplace UI",
      "Customer–service provider request flows",
      "Admin management dashboards",
      "Mobile-first responsive design",
    ],
    tech: ["React", "TailwindCSS", "REST APIs", "Charts.js", "Swiper.js"],
    screenshots: [
      "/projects/mitra-farm/mitra-farm-1.jpg",
      "/projects/mitra-farm/mitra-farm-2.jpg",
      "/projects/mitra-farm/mitra-farm-3.jpg",
      "/projects/mitra-farm/mitra-farm-4.jpg",
    ],
    link: "https://mitrafarm.com/",
    demo: "https://farm-eight-neon.vercel.app/",
  },
  {
    id: "mitra-camel",
    group: "freelance",
    title: "Mitra Camel Platform",
    shortTitle: "Mitra Camel Platform",
    status: "Discontinued",
    badge: "ARCHIVE",
    year: "2024",
    thumbnail: "/projects/mitra-camel/mitra-camel-thumb.webp",
    shortDescription:
      "A camel-focused platform offering services, veterinary workflows, and event management.",
    seoDescription:
      "Mitra Camel – Camel service marketplace with veterinary features and event/race management.",
    description:
      "A platform specialized for camel owners. Included veterinary service requests, event/race management, products, and admin tools.",
    contributions: [
      "Camel services & marketplace UI",
      "Veterinary workflow pages",
      "Race & event management UI",
      "Admin dashboards for users, health records, and events",
    ],
    tech: ["React", "TailwindCSS", "REST APIs", "Charts.js", "Swiper.js"],
    screenshots: [
      "/projects/mitra-camel/mitra-camel-1.webp",
      "/projects/mitra-camel/mitra-camel-2.webp",
      "/projects/mitra-camel/mitra-camel-3.webp",
      "/projects/mitra-camel/mitra-camel-4.webp",
    ],
    link: "https://mitracamel.com/",
    demo: "https://camels-seven.vercel.app/",
  },
];

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}

export function getAdjacentProjects(id: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = PROJECTS.findIndex((p) => p.id === id);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? PROJECTS[index - 1] : null,
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null,
  };
}
