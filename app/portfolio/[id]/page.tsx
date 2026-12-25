import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScreenshotGallery } from "@/components/portfolio/ScreenshotGallery";
import { PROFILE, SITE_URL } from "@/data/profile";
import {
  PROJECTS,
  getAdjacentProjects,
  getProjectById,
} from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.seoDescription,
    openGraph: {
      title: `${project.title} | ${PROFILE.name}`,
      description: project.seoDescription,
      url: `${SITE_URL}/portfolio/${project.id}`,
      type: "article",
      ...(project.thumbnail ? { images: [{ url: project.thumbnail }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${PROFILE.name}`,
      description: project.seoDescription,
      ...(project.thumbnail ? { images: [project.thumbnail] } : {}),
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.id);

  return (
    <div className="flex flex-col gap-4">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--os-bevel-mid)] pb-3">
        <Link href="/portfolio" className="os-btn">
          ◄ BACK TO PROJECTS
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <span className="border border-[var(--os-amber)] bg-[var(--os-sunken)] px-2 py-1 font-mono text-[10px] font-bold text-[var(--os-amber)]">
            {project.badge}
          </span>
          <span className="border border-[var(--os-accent)] bg-[var(--os-sunken)] px-2 py-1 font-mono text-[10px] font-bold text-[var(--os-accent)]">
            {project.status} · {project.year}
          </span>
        </div>
      </div>

      {/* Title & External Links */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-pixel text-lg leading-snug text-[var(--os-text)] sm:text-2xl">
            {project.title}
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[var(--os-muted)] sm:text-sm">
            {project.shortDescription}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="os-btn os-btn-primary"
            >
              LIVE SITE ↗
            </a>
          )}
          {project.demo && project.demo !== project.link && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="os-btn os-btn-amber"
            >
              LIVE DEMO ↗
            </a>
          )}
        </div>
      </div>

      {/* Hero Visual (Freelance Screenshot vs Enterprise Architecture Blueprint) */}
      {project.thumbnail ? (
        <div className="bevel-in relative aspect-[16/9] w-full overflow-hidden bg-[#070b0f]">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 900px"
            priority
            className="object-cover"
          />
        </div>
      ) : (
        <div className="bevel-in bg-gradient-to-br from-[#0d222c] to-[#0c1622] p-4 font-mono text-[#d7f9ea] sm:p-5">
          <div className="text-[10px] font-bold tracking-wider text-[#26d98c]">
            [ENTERPRISE ARCHITECTURE BLUEPRINT :: {project.id.toUpperCase()}]
          </div>
          {project.architectureModules && (
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {project.architectureModules.map((mod) => (
                <div
                  key={mod}
                  className="border border-[#23384d] bg-[#070b0f]/85 px-2.5 py-2 text-xs text-[#7dd3fc]"
                >
                  <span className="mr-1.5 text-[#ffb000]">■</span>
                  {mod}
                </div>
              ))}
            </div>
          )}
          {project.ndaNote && (
            <p className="mt-3 border-l-2 border-[#ffb000] pl-2.5 text-[11px] leading-relaxed text-[#9eb0c4]">
              {project.ndaNote}
            </p>
          )}
        </div>
      )}

      {/* Overview */}
      <section className="bevel-in bg-[var(--os-sunken)] p-4">
        <h2 className="font-pixel text-xs text-[var(--os-accent)]">
          ■ OVERVIEW
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--os-text)]">
          {project.description}
        </p>
      </section>

      {/* Contributions & Tech Stack */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.3fr_0.7fr]">
        <section className="bevel-in bg-[var(--os-sunken)] p-4">
          <h2 className="font-pixel text-xs text-[var(--os-amber)]">
            ★ KEY CONTRIBUTIONS
          </h2>
          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[var(--os-text)] sm:text-sm">
            {project.contributions.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-0.5 font-mono font-bold text-[var(--os-accent)]">
                  [+]
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bevel-in bg-[var(--os-sunken)] p-4">
          <h2 className="font-pixel text-xs text-[var(--os-cyan)]">
            ▤ TECH STACK
          </h2>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {project.tech.map((item) => (
              <span
                key={item}
                className="border border-[var(--os-bevel-mid)] bg-[var(--os-panel)] px-2 py-1 font-mono text-[11px] text-[var(--os-cyan)]"
              >
                {item}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Screenshots Lightbox (only rendered when images exist) */}
      <ScreenshotGallery
        title={project.title}
        screenshots={project.screenshots}
      />

      {/* Previous / Next Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--os-bevel-mid)] pt-3">
        {prev ? (
          <Link href={`/portfolio/${prev.id}`} className="os-btn">
            ◄ {prev.shortTitle}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/portfolio/${next.id}`} className="os-btn os-btn-amber">
            {next.shortTitle} ►
          </Link>
        ) : (
          <Link href="/portfolio" className="os-btn">
            ALL PROJECTS ▤
          </Link>
        )}
      </div>
    </div>
  );
}
