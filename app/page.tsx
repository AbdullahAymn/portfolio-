import Image from "next/image";
import Link from "next/link";
import profilePhoto from "@/assets/images/abdullah.webp";
import { HomeTerminal } from "@/components/home/HomeTerminal";
import { ResumeDocIcon } from "@/components/os/PixelIcons";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export default function HomePage() {
  const featuredEnterprise = PROJECTS.filter((p) => p.group === "enterprise").slice(
    0,
    2
  );
  const featuredFreelance = PROJECTS.filter((p) => p.group === "freelance").slice(
    0,
    2
  );
  const featured = [...featuredEnterprise, ...featuredFreelance];

  return (
    <div className="flex flex-col gap-4">
      {/* Hero Section */}
      <section className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[120px_1fr] sm:gap-5">
        <div className="bevel-in mx-auto flex w-fit flex-col items-center gap-1.5 bg-[var(--os-sunken)] p-2 sm:mx-0">
          <div className="relative h-24 w-24 overflow-hidden border-2 border-[var(--os-accent)] bg-[#0c2b26] sm:h-[104px] sm:w-[104px]">
            <Image
              src={profilePhoto}
              alt={PROFILE.name}
              width={112}
              height={112}
              sizes="112px"
              priority
              draggable={false}
              className="h-full w-full object-cover object-[center_15%]"
            />
            <span className="absolute right-0.5 bottom-0.5 bg-[var(--os-amber)] px-1 py-0.5 font-pixel text-[8px] font-bold text-[var(--os-amber-fg)]">
              {PROFILE.levelLabel}
            </span>
          </div>
          <span className="font-mono text-[9.5px] font-bold text-[var(--os-accent)]">
            ● {PROFILE.companyLabel}
          </span>
        </div>

        <div className="min-w-0 text-center sm:text-left">
          <span className="inline-block border border-[var(--os-amber)] bg-[var(--os-sunken)] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[var(--os-amber)]">
            {PROFILE.badge}
          </span>

          <h1 className="mt-2 font-pixel text-xl leading-snug text-[var(--os-text)] sm:text-2xl lg:text-[26px]">
            HI, I&apos;M {PROFILE.name.toUpperCase()}
          </h1>

          <p className="mt-1 text-sm font-semibold text-[var(--os-accent)] sm:text-base">
            {PROFILE.headline}
          </p>

          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[var(--os-muted)] sm:text-sm">
            {PROFILE.summary}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <Link href="/contact" className="os-btn os-btn-primary">
              ▶ SENDMAIL
            </Link>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="os-btn os-btn-cyan"
            >
              <ResumeDocIcon size={12} />
              VIEW CV
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="os-btn"
            >
              ↓ CV.PDF
            </a>
            <Link href="/portfolio" className="os-btn os-btn-amber">
              ▤ PROJECTS [12+]
            </Link>
            <Link href="/about" className="os-btn">
              ★ JOURNEY
            </Link>
          </div>
        </div>
      </section>

      {/* Telemetry Stat Strip */}
      <section
        aria-label="Engineering highlights"
        className="grid grid-cols-3 gap-2 sm:gap-3"
      >
        {PROFILE.stats.map((stat) => (
          <div
            key={stat.label}
            className="bevel-in bg-[var(--os-sunken)] px-2.5 py-2 sm:px-3.5 sm:py-2.5"
          >
            <div className="font-mono text-[9px] uppercase tracking-wider text-[var(--os-muted)] sm:text-[10px]">
              {stat.label}
            </div>
            <div className="mt-0.5 font-pixel text-xs text-[var(--os-accent)] sm:text-sm">
              {stat.value}
            </div>
          </div>
        ))}
      </section>

      {/* Interactive Navigating CLI */}
      <HomeTerminal />

      {/* Quick Featured Projects */}
      <section aria-label="Featured work" className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--os-bevel-mid)] pb-1.5">
          <h2 className="font-pixel text-xs text-[var(--os-amber)]">
            ★ FEATURED BUILDS
          </h2>
          <Link
            href="/portfolio"
            className="font-mono text-[11px] font-semibold text-[var(--os-cyan)] hover:underline"
          >
            VIEW FULL DIRECTORY [12+] ►
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {featured.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.id}`}
              className="bevel-in group flex flex-col justify-between gap-1.5 bg-[var(--os-sunken)] p-3 transition-colors hover:border-[var(--os-accent)]"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[var(--os-text)] group-hover:text-[var(--os-accent)]">
                  {project.shortTitle}
                </span>
                <span className="shrink-0 border border-[var(--os-amber)] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[var(--os-amber)]">
                  {project.badge}
                </span>
              </div>
              <p className="text-[11.5px] leading-snug text-[var(--os-muted)]">
                {project.shortDescription}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
