import type { Metadata } from "next";
import { ProjectsDirectory } from "@/components/portfolio/ProjectsDirectory";
import { PROFILE, SITE_URL } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects Directory",
  description:
    "Explore CoreVera enterprise front-end micro-frontend systems and selected public freelance web apps built with React, Next.js, and TypeScript — plus extra mobile & delivery platform work.",
  openGraph: {
    title: `Projects Directory | ${PROFILE.name}`,
    description:
      "Enterprise front-end micro-frontends & selected freelance web builds, plus extra React Native mobile & CI/CD work.",
    url: `${SITE_URL}/portfolio`,
    type: "website",
  },
};

export default function PortfolioPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="border-b border-[var(--os-bevel-mid)] pb-3">
        <span className="font-mono text-[10px] font-bold tracking-wider text-[var(--os-amber)]">
          ~/abdullah/portfolio
        </span>
        <h1 className="mt-1 font-pixel text-xl text-[var(--os-text)] sm:text-2xl">
          PROJECTS.DIR
        </h1>
        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[var(--os-muted)] sm:text-sm">
          Enterprise front-end micro-frontends from CoreVera and selected
          freelance web builds — plus extra mobile and CI/CD workflow work.
        </p>
      </div>

      <ProjectsDirectory projects={PROJECTS} />
    </div>
  );
}
