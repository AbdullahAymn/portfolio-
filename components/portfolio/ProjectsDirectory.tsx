"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project, ProjectGroup } from "@/data/types";

type FilterMode = "all" | ProjectGroup;
type ViewMode = "list" | "grid";

interface ProjectsDirectoryProps {
  projects: Project[];
}

function PreviewPane({ project }: { project: Project }) {
  return (
    <div className="bevel-in flex h-full flex-col justify-between gap-3 bg-[var(--os-sunken)] p-3.5">
      <div className="space-y-2.5">
        {project.thumbnail ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[var(--os-accent)] bg-[#070b0f]">
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
            <span className="absolute top-1.5 left-1.5 border border-[var(--os-amber)] bg-[#070b0f]/90 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#ffb000]">
              {project.badge}
            </span>
          </div>
        ) : (
          <div className="border border-[var(--os-accent)] bg-gradient-to-br from-[#0d222c] to-[#0c1622] p-3 font-mono text-[#d7f9ea]">
            <div className="mb-1 text-[9.5px] font-bold text-[#26d98c]">
              [{project.group.toUpperCase()} :: /portfolio/{project.id}]
            </div>
            <div className="font-pixel text-xs leading-snug text-[#ffb000]">
              {project.shortTitle}
            </div>
            <div className="mt-1 text-[10px] text-[#8b9bb0]">
              STATUS: <span className="text-[#26d98c]">{project.status}</span> ·{" "}
              {project.year}
            </div>
            {project.architectureModules && (
              <div className="mt-2.5 grid grid-cols-2 gap-1">
                {project.architectureModules.slice(0, 6).map((mod) => (
                  <span
                    key={mod}
                    className="truncate border border-[#23384d] bg-[#070b0f]/80 px-1.5 py-0.5 text-[9px] text-[#7dd3fc]"
                  >
                    ■ {mod}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        <div>
          <h2 className="font-mono text-sm font-bold text-[var(--os-text)]">
            {project.title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--os-muted)]">
            {project.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="border border-[var(--os-bevel-mid)] bg-[var(--os-panel)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--os-cyan)]"
            >
              {t}
            </span>
          ))}
        </div>

        {project.ndaNote && (
          <p className="border-l-2 border-[var(--os-amber)] pl-2 font-mono text-[10px] leading-snug text-[var(--os-muted)]">
            {project.ndaNote}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        <Link
          href={`/portfolio/${project.id}`}
          className="os-btn os-btn-primary"
        >
          INSPECT CASE ↵
        </Link>
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="os-btn"
          >
            LIVE SITE ↗
          </a>
        ) : project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="os-btn"
          >
            LIVE DEMO ↗
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? "");

  const enterpriseCount = useMemo(
    () => projects.filter((p) => p.group === "enterprise").length,
    [projects]
  );
  const freelanceCount = useMemo(
    () => projects.filter((p) => p.group === "freelance").length,
    [projects]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (filter !== "all" && project.group !== filter) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q)) ||
        project.badge.toLowerCase().includes(q)
      );
    });
  }, [projects, filter, query]);

  const activeProject = useMemo(() => {
    return filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? null;
  }, [filtered, selectedId]);

  const handleListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (filtered.length === 0) return;
    const currentIndex = filtered.findIndex((p) => p.id === activeProject?.id);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % filtered.length;
      setSelectedId(filtered[nextIndex].id);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = (currentIndex - 1 + filtered.length) % filtered.length;
      setSelectedId(filtered[prevIndex].id);
    }
  };

  return (
    <div className="flex flex-col gap-3.5">
      {/* Scope Note */}
      <div className="bevel-in flex flex-wrap items-center justify-between gap-2 bg-[var(--os-sunken)] px-3 py-2 font-mono text-[11px] text-[var(--os-muted)]">
        <span>
          <strong className="text-[var(--os-amber)]">ARCHIVE NOTE:</strong>{" "}
          Showing {enterpriseCount} NDA-safe CoreVera enterprise systems +{" "}
          {freelanceCount} selected public freelance builds —{" "}
          <span className="text-[var(--os-accent)]">
            plus many additional private &amp; client projects delivered.
          </span>
        </span>
      </div>

      {/* Filter, Search & View Controls */}
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`os-btn ${filter === "all" ? "os-btn-primary" : ""}`}
          >
            ALL [{projects.length}+]
          </button>
          <button
            type="button"
            onClick={() => setFilter("enterprise")}
            className={`os-btn ${filter === "enterprise" ? "os-btn-amber" : ""}`}
          >
            COREVERA [{enterpriseCount}]
          </button>
          <button
            type="button"
            onClick={() => setFilter("freelance")}
            className={`os-btn ${filter === "freelance" ? "os-btn-cyan" : ""}`}
          >
            FREELANCE [{freelanceCount}+]
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="project-search" className="sr-only">
            Filter projects by name or technology
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name / stack..."
            className="bevel-in min-w-0 flex-1 bg-[var(--os-sunken)] px-2.5 py-1.5 font-mono text-xs text-[var(--os-text)] placeholder:text-[var(--os-muted)] focus:border-[var(--os-amber)] focus:outline-none sm:w-52"
          />
          <button
            type="button"
            onClick={() => setViewMode(viewMode === "list" ? "grid" : "list")}
            className="os-btn"
            aria-label={`Switch to ${viewMode === "list" ? "grid" : "list"} view`}
          >
            {viewMode === "list" ? "GRID ⊞" : "LIST ☰"}
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bevel-in bg-[var(--os-sunken)] p-6 text-center font-mono text-xs text-[var(--os-muted)]">
          No matching entries for &ldquo;{query}&rdquo;. Clear search to view all
          projects.
        </div>
      ) : viewMode === "grid" ? (
        /* Grid Mode */
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="bevel-in flex flex-col justify-between gap-2.5 bg-[var(--os-sunken)] p-3"
            >
              <div className="space-y-2">
                {project.thumbnail ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--os-bevel-mid)]">
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col justify-center border border-[var(--os-accent)] bg-gradient-to-br from-[#0d222c] to-[#0c1622] p-3 font-mono">
                    <span className="text-[9px] text-[#26d98c]">
                      COREVERA ENTERPRISE
                    </span>
                    <span className="mt-1 font-pixel text-xs text-[#ffb000]">
                      {project.shortTitle}
                    </span>
                  </div>
                )}

                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-mono text-xs font-bold text-[var(--os-text)]">
                    {project.shortTitle}
                  </h2>
                  <span className="shrink-0 border border-[var(--os-amber)] px-1 py-0.5 font-mono text-[8.5px] font-bold text-[var(--os-amber)]">
                    {project.badge}
                  </span>
                </div>

                <p className="text-[11.5px] leading-snug text-[var(--os-muted)]">
                  {project.shortDescription}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                <Link
                  href={`/portfolio/${project.id}`}
                  className="os-btn os-btn-primary"
                >
                  INSPECT ↵
                </Link>
                {(project.link || project.demo) && (
                  <a
                    href={project.link ?? project.demo ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="os-btn"
                  >
                    {project.link ? "LIVE ↗" : "DEMO ↗"}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Master-Detail List Mode (Default) */
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1.15fr_0.85fr]">
          <div
            role="listbox"
            aria-label="Projects list"
            tabIndex={0}
            onKeyDown={handleListKeyDown}
            className="bevel-in flex flex-col gap-0.5 bg-[var(--os-sunken)] p-1.5 focus:outline-2 focus:outline-dotted focus:outline-[var(--os-amber)]"
          >
            {filtered.map((project, index) => {
              const prev = filtered[index - 1];
              const showGroupHeader = !prev || prev.group !== project.group;
              const isSelected = activeProject?.id === project.id;

              return (
                <div key={project.id}>
                  {showGroupHeader && (
                    <div className="mt-1 mb-1 border-b border-dashed border-[var(--os-bevel-mid)] px-2 py-1 font-mono text-[10px] font-bold tracking-wider text-[var(--os-amber)]">
                      {project.group === "enterprise"
                        ? "★ COREVERA ENTERPRISE WORK (CURRENT COMPANY)"
                        : "▤ SELECTED FREELANCE BUILDS (+ MANY MORE)"}
                    </div>
                  )}

                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(project.id)}
                    onMouseEnter={() => setSelectedId(project.id)}
                    className={`grid w-full grid-cols-[24px_1fr_auto] items-center gap-2 border px-2 py-2 text-left font-mono text-xs transition-colors ${
                      isSelected
                        ? "border-transparent bg-[var(--os-sel-bg)] font-bold text-[var(--os-sel-fg)]"
                        : "border-transparent text-[var(--os-text)] hover:border-[var(--os-cyan)] hover:bg-[var(--os-cyan)]/10"
                    }`}
                  >
                    <span className="tabular-nums">
                      {isSelected ? "▶" : String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate">{project.shortTitle}</span>
                    <span className="border border-current px-1.5 py-0.5 text-[9px] font-bold">
                      {project.badge}
                    </span>
                  </button>

                  {/* Mobile inline expandable preview */}
                  {isSelected && (
                    <div className="my-2 lg:hidden">
                      <PreviewPane project={project} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop Docked CRT Preview Monitor */}
          {activeProject && (
            <div className="hidden lg:block">
              <div className="sticky top-0">
                <PreviewPane project={activeProject} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
