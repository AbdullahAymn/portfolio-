export const SITE_URL = "https://abdullah-aymn-portfolio.vercel.app";

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const PROFILE = {
  name: "Abdullah Ayman",
  osName: "ABDULLAH_OS",
  title: "Front-End Engineer",
  badge: "FRONT-END ENGINEER · REACT · NEXT.JS · TYPESCRIPT",
  headline: "Engineering scalable Front-End systems & high-performance web apps.",
  summary:
    "Front-End Engineer at CoreVera building 12+ federated React & Next.js ERP web apps, shared UI packages, and fast interfaces — with extra hands-on ability to step into React Native mobile apps, CI/CD pipelines, and backend workflows.",
  aboutParagraphs: [
    "I'm a Front-End Engineer focused on React 19, Next.js App Router, TypeScript, and Vite Module Federation micro-frontends. At CoreVera and across freelance web builds, I design and ship scalable component libraries, predictable state architectures, accessible interfaces, strong performance/SEO, and full Arabic RTL / English LTR experiences.",
    "Beyond core front-end engineering, I adapt easily to adjacent engineering workflows whenever teams need it — including hands-on work on React Native / Expo mobile apps, Azure DevOps & Docker/Nginx delivery pipelines, Vitest/Playwright testing, and collaborating across .NET / Node.js APIs.",
  ],
  levelLabel: "LVL 05",
  companyLabel: "COREVERA",
  email: "abdullahayman40474@gmail.com",
  phoneDisplay: "+20 101 573 7609",
  phoneHref: "tel:+201015737609",
  location: "Egypt (UTC+2)",
  resumeUrl: "/Abdullah-Ayman-Resume.pdf",
  resumeFilename: "Abdullah-Ayman-Resume.pdf",
  careerStartYear: 2023,
  twitterHandle: "@Aybbekk",
  stats: [
    { label: "PRIMARY ROLE", value: "FRONT-END" },
    { label: "ENTERPRISE", value: "12+ MFEs" },
    { label: "EXTRA FLOWS", value: "RN · CI/CD" },
  ],
  socialLinks: [
    {
      label: "GitHub",
      handle: "@AbdullahAymn",
      href: "https://github.com/AbdullahAymn",
    },
    {
      label: "LinkedIn",
      handle: "aabdullah-ayyman",
      href: "https://www.linkedin.com/in/aabdullah-ayyman/",
    },
    {
      label: "X (Twitter)",
      handle: "@Aybbekk",
      href: "https://x.com/Aybbekk",
    },
    {
      label: "Facebook",
      handle: "Abdullah.Ayman.Yehya",
      href: "https://www.facebook.com/Abdullah.Ayman.Yehya",
    },
  ] satisfies SocialLink[],
  focusItems: [
    "Scalable React 19, Next.js App Router & TypeScript architecture",
    "Micro-Frontends (Module Federation) & shared UI component libraries",
    "Web performance, SEO, accessibility & Arabic RTL / English i18n",
    "Cross-workflow flexibility: React Native mobile, CI/CD & API integration",
  ],
  workPrinciples: [
    "Understand business workflows deeply before coding UI",
    "Build reusable, strictly typed, production-ready modules",
    "Automate quality with Vitest, Playwright & CI/CD pipelines",
    "Deliver clean, maintainable code built to scale across teams",
  ],
};
