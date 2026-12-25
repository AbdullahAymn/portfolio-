import type { JourneyStage } from "./types";

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    stage: "01",
    shortLabel: "STUDENT",
    title: "LVL 01 — A Curious Student Phase",
    role: "Self-Learner & CS Foundations",
    period: "Foundation",
    description:
      "Started my journey with a strong foundation in computer science and self-learning. Dissecting how browsers, networking, and web applications work under the hood pushed me early into JavaScript, React, and structured problem-solving.",
    highlights: [
      "Computer science fundamentals & problem solving",
      "Deep dive into HTML, CSS, JavaScript & React internals",
    ],
  },
  {
    stage: "02",
    shortLabel: "FREELANCE",
    title: "LVL 02 — Freelancing & Real-World Delivery",
    role: "Independent Front-End Developer",
    period: "2023–2024",
    description:
      "Jumped into freelancing and shipped many real-world projects — company portfolios, educational academies, admin dashboards, and custom web apps. Learned to translate business requirements into reliable UI under real deadlines.",
    highlights: [
      "Shipped 8+ public showcase builds plus many private client projects",
      "Pixel-accurate Figma-to-Next.js conversions & custom CMS dashboards",
    ],
  },
  {
    stage: "03",
    shortLabel: "PROTECH",
    title: "LVL 03 — ProTech Operations Systems",
    role: "Front-End Developer",
    period: "Team Systems",
    description:
      "Collaborated with ProTech, a dedicated engineering team building large-scale internal systems. Developed an office management platform for field agents covering live tracking, collections, and coordination across admins, accountants, and agents.",
    highlights: [
      "Multi-role operational dashboards for admins, accountants & field teams",
      "Complex workflow state and real-world collection tracking",
    ],
  },
  {
    stage: "04",
    shortLabel: "SECURITY",
    title: "LVL 04 — Smart Security Systems",
    role: "Front-End Contributor",
    period: "Real-Time Maps",
    description:
      "Contributed to a smart security management platform that tracks personnel on a live interactive map, enforces access-zone controls, logs attendance, and surfaces real-time location alerts for operations teams.",
    highlights: [
      "Live map tracking & zone-based access management UI",
      "Attendance logs and responsive monitoring dashboards",
    ],
  },
  {
    stage: "05",
    shortLabel: "SHARAKAT",
    title: "LVL 05 — Sharakat Niche Ecosystems",
    role: "Front-End Developer",
    period: "2024",
    description:
      "Worked with Sharakat on specialized Saudi platforms — including a full ecosystem for camel services, veterinary care, racing news, events, and conferences — alongside structured agricultural farm management marketplaces and dashboards.",
    highlights: [
      "Mitra Camel & Mitra Farm multi-role marketplace workflows",
      "Event, veterinary & service-request management dashboards",
    ],
  },
  {
    stage: "06",
    shortLabel: "COREVERA ★",
    title: "LVL 06 — CoreVera Enterprise ERP (Current)",
    role: "Front-End Engineer",
    period: "Current Quest",
    description:
      "Currently focused on front-end architecture for CoreVera's full-scale Education ERP in Saudi Arabia: building the host shell and 12+ federated React 19 micro-frontends (Students, HR Suite, Payroll, Fingerprints, LMS, Accounting, Inventory, Live Chat) plus our shared internal npm UI package. As extra cross-workflow support, I also contribute to the React Native / Expo mobile companion app and Azure DevOps / Docker CI/CD pipelines.",
    highlights: [
      "Primary focus: 12+ federated Vite Module Federation web apps & shared UI package",
      "Azure MSAL SSO, SignalR real-time UI & full Arabic RTL / English LTR parity",
      "Extra workflow support: React Native / Expo mobile app & Azure/Docker CI/CD YAML",
    ],
    isCurrent: true,
  },
  {
    stage: "07",
    shortLabel: "FE + FLOWS",
    title: "LVL 07 — Front-End Craft & Extra Workflows",
    role: "Front-End First, Versatile Across Teams",
    period: "Ongoing",
    description:
      "Dedicated first to clean front-end architecture, high-FPS performance, and accessible UI systems — while staying flexible enough to jump into extra workflows like React Native mobile features, Docker/Azure CI/CD automation, Vitest/Playwright testing, and .NET / Node.js API collaboration whenever a team needs it.",
    highlights: [
      "Core craft: performance, design systems, Vitest & Playwright E2E testing",
      "Extra versatility: mobile (React Native), CI/CD pipelines & backend collaboration",
    ],
  },
  {
    stage: "08",
    shortLabel: "NEXT LVL",
    title: "LVL 08 — Looking Ahead",
    role: "Building Products That Matter",
    period: "Next Quest",
    description:
      "I'm not just building pages — I'm engineering scalable front-end architectures and web products designed to last, backed by the flexibility to support mobile and delivery workflows when needed. And honestly? I'm just getting started.",
    highlights: [
      "Open to Front-End Engineering, UI architecture & product engineering roles",
      "Strong web core with extra adaptability across mobile & CI/CD workflows",
    ],
  },
];
