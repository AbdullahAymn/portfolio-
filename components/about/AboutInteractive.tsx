"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ResumeDocIcon } from "@/components/os/PixelIcons";
import { JOURNEY_STAGES } from "@/data/journey";
import { PROFILE } from "@/data/profile";
import { SKILLS, SKILL_CATEGORIES } from "@/data/skills";
import type { SkillCategory } from "@/data/types";

type ActiveTab = "journey" | "skills";
type JourneyViewMode = "arcade" | "log";
type SkillFilter = "all" | SkillCategory;

function buildAsciiBar(percent: number): string {
  const total = 10;
  const filled = Math.round((percent / 100) * total);
  return `${"█".repeat(filled)}${"░".repeat(total - filled)}`;
}

export function AboutInteractive() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("journey");
  const [journeyMode, setJourneyMode] = useState<JourneyViewMode>("arcade");
  const [stageIndex, setStageIndex] = useState(5); // Default to LVL 06 COREVERA
  const [skillFilter, setSkillFilter] = useState<SkillFilter>("all");
  const [expYears, setExpYears] = useState("3.5+");

  // Compute experience years & honour #skills hash without sync setState in effect
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      if (window.location.hash === "#skills") {
        setActiveTab("skills");
        window.requestAnimationFrame(() => {
          document
            .getElementById("skills")
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      const now = new Date();
      const months =
        (now.getFullYear() - PROFILE.careerStartYear) * 12 + now.getMonth();
      const rounded = Math.max(1, Math.floor((months / 12) * 2) / 2);
      setExpYears(`${rounded.toFixed(1)}+`);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const currentStage = JOURNEY_STAGES[stageIndex];
  const filteredSkills =
    skillFilter === "all"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === skillFilter);

  return (
    <div className="flex flex-col gap-4">
      {/* System Spec Bio Header */}
      <section className="bevel-in bg-[var(--os-sunken)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--os-bevel-mid)] pb-2">
          <span className="font-mono text-[11px] font-bold text-[var(--os-accent)]">
            $ uname -a :: {PROFILE.name} ({expYears} yrs exp)
          </span>
          <span className="border border-[var(--os-amber)] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[var(--os-amber)]">
            {PROFILE.companyLabel} · {PROFILE.location}
          </span>
        </div>

        <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-[var(--os-text)] sm:text-sm">
          {PROFILE.aboutParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        {/* Focus & Principles Cards (100% static Tailwind classes) */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="border border-[var(--os-accent)]/50 bg-[var(--os-panel)] p-3">
            <h2 className="font-pixel text-[11px] text-[var(--os-accent)]">
              ■ WHAT I FOCUS ON
            </h2>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--os-text)]">
              {PROFILE.focusItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-mono font-bold text-[var(--os-accent)]">
                    ▸
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[var(--os-cyan)]/50 bg-[var(--os-panel)] p-3">
            <h2 className="font-pixel text-[11px] text-[var(--os-cyan)]">
              ■ HOW I WORK
            </h2>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--os-text)]">
              {PROFILE.workPrinciples.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-mono font-bold text-[var(--os-cyan)]">
                    ▸
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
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
            ↓ DOWNLOAD CV
          </a>
          <Link href="/contact" className="os-btn os-btn-primary">
            ▶ LET&apos;S TALK
          </Link>
        </div>
      </section>

      {/* Main Tab Switcher */}
      <div
        id="skills"
        className="flex flex-wrap items-center justify-between gap-2 scroll-mt-4"
      >
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("journey")}
            className={`os-btn ${
              activeTab === "journey" ? "os-btn-primary" : ""
            }`}
          >
            ★ JOURNEY [{JOURNEY_STAGES.length}]
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("skills")}
            className={`os-btn ${
              activeTab === "skills" ? "os-btn-amber" : ""
            }`}
          >
            ▤ FRONT-END &amp; EXTRA SKILLS [{SKILLS.length}]
          </button>
        </div>

        {activeTab === "journey" && (
          <button
            type="button"
            onClick={() =>
              setJourneyMode(journeyMode === "arcade" ? "log" : "arcade")
            }
            className="os-btn"
          >
            {journeyMode === "arcade" ? "FULL LOG ☰" : "STAGE SELECT ★"}
          </button>
        )}
      </div>

      {/* Journey View */}
      {activeTab === "journey" ? (
        journeyMode === "arcade" ? (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {JOURNEY_STAGES.map((item, idx) => {
                const active = idx === stageIndex;
                return (
                  <button
                    key={item.stage}
                    type="button"
                    onClick={() => setStageIndex(idx)}
                    className={`flex flex-col gap-0.5 border px-2.5 py-2 text-left font-mono transition-colors ${
                      active
                        ? "border-[var(--os-amber)] bg-[var(--os-sel-bg)] font-bold text-[var(--os-sel-fg)]"
                        : "border-[var(--os-bevel-mid)] bg-[var(--os-sunken)] text-[var(--os-text)] hover:border-[var(--os-amber)]"
                    }`}
                  >
                    <span className="font-pixel text-[9px] opacity-85">
                      LVL {item.stage}
                    </span>
                    <span className="truncate text-[10.5px]">
                      {item.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <article className="bevel-in flex flex-col justify-between gap-4 bg-[var(--os-sunken)] p-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-pixel text-sm text-[var(--os-amber)] sm:text-base">
                    {currentStage.title}
                  </h2>
                  <span className="border border-[var(--os-cyan)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--os-cyan)]">
                    {currentStage.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs font-semibold text-[var(--os-accent)]">
                  {currentStage.role}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--os-text)]">
                  {currentStage.description}
                </p>

                <ul className="mt-3 space-y-1.5 text-xs text-[var(--os-muted)] sm:text-sm">
                  {currentStage.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="font-mono font-bold text-[var(--os-accent)]">
                        [+]
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--os-bevel-mid)] pt-3 font-mono text-[11px] text-[var(--os-muted)]">
                <span>
                  PROGRESS: [{buildAsciiBar(((stageIndex + 1) / JOURNEY_STAGES.length) * 100)}]{" "}
                  {stageIndex + 1}/{JOURNEY_STAGES.length}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setStageIndex(
                        (stageIndex - 1 + JOURNEY_STAGES.length) %
                          JOURNEY_STAGES.length
                      )
                    }
                    className="os-btn"
                  >
                    ◄ PREV
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setStageIndex((stageIndex + 1) % JOURNEY_STAGES.length)
                    }
                    className="os-btn os-btn-amber"
                  >
                    NEXT ►
                  </button>
                </div>
              </div>
            </article>
          </div>
        ) : (
          /* Full Vertical Timeline Log */
          <div className="flex flex-col gap-2.5">
            {JOURNEY_STAGES.map((item) => (
              <article
                key={item.stage}
                className={`bevel-in bg-[var(--os-sunken)] p-3.5 ${
                  item.isCurrent ? "border-[var(--os-amber)]" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-pixel text-xs text-[var(--os-amber)] sm:text-sm">
                    {item.title}
                  </h2>
                  <span className="font-mono text-[10px] font-bold text-[var(--os-cyan)]">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] font-semibold text-[var(--os-accent)]">
                  {item.role}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--os-text)] sm:text-sm">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        )
      ) : (
        /* Skills & Cloud Matrix View */
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSkillFilter(cat.id)}
                className={`os-btn ${
                  skillFilter === cat.id ? "os-btn-cyan" : ""
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="bevel-in flex flex-col gap-1.5 bg-[var(--os-sunken)] p-3"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-xs font-bold text-[var(--os-text)]">
                  <span>{skill.name}</span>
                  <span className="tabular-nums text-[var(--os-amber)]">
                    {skill.level}%
                  </span>
                </div>
                <div
                  className="font-mono text-xs tracking-wider text-[var(--os-accent)]"
                  aria-hidden="true"
                >
                  {buildAsciiBar(skill.level)}
                </div>
                <p className="text-[11.5px] leading-snug text-[var(--os-muted)]">
                  {skill.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
