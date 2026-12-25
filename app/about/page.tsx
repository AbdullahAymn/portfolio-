import type { Metadata } from "next";
import { AboutInteractive } from "@/components/about/AboutInteractive";
import { PROFILE, SITE_URL } from "@/data/profile";

export const metadata: Metadata = {
  title: "About, Journey & Skills",
  description:
    "Front-End Engineering profile, CoreVera enterprise experience, 8-stage career journey, and extra cross-workflow skills across React Native mobile, Azure CI/CD, and backend APIs.",
  openGraph: {
    title: `About, Journey & Skills | ${PROFILE.name}`,
    description:
      "8-stage arcade career quest and categorized front-end core + extra mobile, CI/CD, and API skills matrix.",
    url: `${SITE_URL}/about`,
    type: "profile",
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="border-b border-[var(--os-bevel-mid)] pb-3">
        <span className="font-mono text-[10px] font-bold tracking-wider text-[var(--os-amber)]">
          ~/abdullah/about
        </span>
        <h1 className="mt-1 font-pixel text-xl text-[var(--os-text)] sm:text-2xl">
          JOURNEY.ARC
        </h1>
        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[var(--os-muted)] sm:text-sm">
          Front-End Engineering profile, 8-stage career quest log, and skills
          matrix covering core web expertise plus extra mobile, CI/CD, and API
          workflows.
        </p>
      </div>

      <AboutInteractive />
    </div>
  );
}
