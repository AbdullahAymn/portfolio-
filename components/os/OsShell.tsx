"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PROFILE } from "@/data/profile";
import { useOs } from "./OsContext";
import { PetByteButton, PetByteToast } from "./PetByte";
import {
  HomeArcadeIcon,
  JourneyTrophyIcon,
  MailTerminalIcon,
  ProjectsCartridgeIcon,
} from "./PixelIcons";

function resolveWindowMeta(pathname: string): {
  title: string;
  pathLabel: string;
} {
  if (pathname === "/") {
    return {
      title: `${PROFILE.osName} // HOME.EXE`,
      pathLabel: "~/abdullah/home",
    };
  }
  if (pathname === "/portfolio") {
    return {
      title: `${PROFILE.osName} // PROJECTS.DIR`,
      pathLabel: "~/abdullah/portfolio",
    };
  }
  if (pathname.startsWith("/portfolio/")) {
    const slug = pathname.replace("/portfolio/", "");
    return {
      title: `${PROFILE.osName} // INSPECTOR.EXE`,
      pathLabel: `~/portfolio/${slug}`,
    };
  }
  if (pathname === "/about") {
    return {
      title: `${PROFILE.osName} // JOURNEY.ARC`,
      pathLabel: "~/abdullah/about",
    };
  }
  if (pathname === "/contact") {
    return {
      title: `${PROFILE.osName} // SENDMAIL.SH`,
      pathLabel: "~/abdullah/contact",
    };
  }
  return {
    title: `${PROFILE.osName} // KERNEL_PANIC.ERR`,
    pathLabel: "~/error/404",
  };
}

const NAV_ITEMS = [
  {
    href: "/",
    desktopLabel: "HOME.EXE",
    taskLabel: "HOME",
    Icon: HomeArcadeIcon,
    match: (p: string) => p === "/",
  },
  {
    href: "/portfolio",
    desktopLabel: "PROJECTS",
    taskLabel: "PROJECTS",
    Icon: ProjectsCartridgeIcon,
    match: (p: string) => p.startsWith("/portfolio"),
  },
  {
    href: "/about",
    desktopLabel: "JOURNEY",
    taskLabel: "JOURNEY",
    Icon: JourneyTrophyIcon,
    match: (p: string) => p.startsWith("/about"),
  },
  {
    href: "/contact",
    desktopLabel: "MAIL.SH",
    taskLabel: "MAIL",
    Icon: MailTerminalIcon,
    match: (p: string) => p.startsWith("/contact"),
  },
] as const;

export function OsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const { theme, toggleTheme, crtEnabled, toggleCrt, pokePet } = useOs();

  const coordRef = useRef<HTMLSpanElement | null>(null);
  const petEyesRef = useRef<SVGGElement | null>(null);
  const clockRef = useRef<HTMLSpanElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const [year, setYear] = useState(2026);

  const meta = resolveWindowMeta(pathname);

  // Reset internal window scroll position on route change unless jumping to a valid hash
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash && document.getElementById(hash)) return;
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [pathname]);

  // Live clock + current year updated via DOM refs/async frame
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      if (clockRef.current) {
        clockRef.current.textContent = now.toTimeString().slice(0, 5);
      }
    };
    const rafId = window.requestAnimationFrame(() => {
      setYear(new Date().getFullYear());
      updateClock();
    });
    const timer = window.setInterval(updateClock, 15_000);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(timer);
    };
  }, []);

  // Zero-re-render pointer coordinate readout & subtle PET BYTE eye glance
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let rafPending = false;
    let lastX = 0;
    let lastY = 0;

    const onMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(() => {
        rafPending = false;
        if (coordRef.current) {
          const xStr = String(Math.max(0, Math.round(lastX))).padStart(3, "0");
          const yStr = String(Math.max(0, Math.round(lastY))).padStart(3, "0");
          coordRef.current.textContent = `X:${xStr} Y:${yStr}`;
        }
        if (petEyesRef.current) {
          const ex = lastX > 120 ? 0.5 : -0.3;
          const ey = lastY < window.innerHeight - 160 ? -0.4 : 0.3;
          petEyesRef.current.setAttribute(
            "transform",
            `translate(${ex},${ey})`
          );
        }
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="os-root os-desktop-bg relative flex h-dvh flex-col overflow-hidden text-[var(--os-text)]">
      {crtEnabled && <div className="os-scanlines" aria-hidden="true" />}

      {/* Main Retro Workstation Area — pinned to viewport; scrolling stays inside window <main> */}
      <div className="mx-auto grid w-full max-w-6xl min-h-0 flex-1 grid-cols-1 gap-3 overflow-hidden p-2 sm:p-3.5 md:grid-cols-[84px_1fr]">
        {/* Desktop Icon Rail (permanently pinned, never scrolls away) */}
        <aside
          aria-label="Desktop navigation"
          className="hidden h-full flex-col items-center justify-between overflow-hidden py-1 md:flex"
        >
          <nav className="flex flex-col items-center gap-2.5">
            {NAV_ITEMS.map(({ href, desktopLabel, Icon, match }) => {
              const active = match(pathname);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`desk-icon ${active ? "desk-icon-active" : ""}`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center border-2 ${
                      active
                        ? "border-t-[var(--os-bevel-hi)] border-l-[var(--os-bevel-hi)] border-r-[var(--os-bevel-lo)] border-b-[var(--os-bevel-lo)] bg-[#0c131a]"
                        : "border-t-[var(--os-bevel-hi)] border-l-[var(--os-bevel-hi)] border-r-[var(--os-bevel-lo)] border-b-[var(--os-bevel-lo)] bg-[var(--os-panel)]"
                    }`}
                  >
                    <Icon size={20} />
                  </span>
                  <span>{desktopLabel}</span>
                </Link>
              );
            })}
          </nav>

          <div className="shrink-0 pt-2">
            <PetByteButton variant="desktop" eyesRef={petEyesRef} />
          </div>
        </aside>

        {/* Active OS Window */}
        <div className="bevel-out os-window-shadow flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-[var(--os-win-bg)]">
          {/* Gradient Titlebar */}
          <header
            className="flex shrink-0 items-center justify-between gap-2 px-2.5 py-1.5 text-[var(--os-title-text)]"
            style={{
              background:
                "linear-gradient(90deg, var(--os-title-a), var(--os-title-b))",
            }}
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5 shrink-0 border border-black bg-[var(--os-amber)]"
                aria-hidden="true"
              />
              <span className="truncate font-pixel text-[11px] tracking-wide sm:text-xs">
                {meta.title}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <span
                className="bevel-out inline-flex h-[18px] w-[18px] items-center justify-center bg-[var(--os-btn-bg)] font-mono text-[10px] font-bold text-[var(--os-btn-fg)]"
                aria-hidden="true"
              >
                _
              </span>
              <span
                className="bevel-out inline-flex h-[18px] w-[18px] items-center justify-center bg-[var(--os-btn-bg)] font-mono text-[10px] font-bold text-[var(--os-btn-fg)]"
                aria-hidden="true"
              >
                □
              </span>
              <Link
                href="/"
                aria-label="Return to Home window"
                title="Return to Home"
                className="bevel-out inline-flex h-[18px] w-[18px] items-center justify-center bg-[var(--os-btn-bg)] font-mono text-[10px] font-bold text-[var(--os-btn-fg)] hover:bg-[var(--os-danger)] hover:text-white"
              >
                ×
              </Link>
            </div>
          </header>

          {/* Menubar + Live Theme/CRT Toggles */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--os-bevel-mid)] bg-[var(--os-panel)] px-2.5 py-1 font-mono text-[10.5px] text-[var(--os-muted)]">
            <div className="hidden items-center gap-3 sm:flex">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--os-amber)] hover:underline"
              >
                <u>R</u>esume.pdf
              </a>
              <Link
                href="/portfolio"
                className="hover:text-[var(--os-amber)] hover:underline"
              >
                <u>P</u>rojects
              </Link>
              <Link
                href="/about"
                className="hover:text-[var(--os-amber)] hover:underline"
              >
                <u>J</u>ourney
              </Link>
              <button
                type="button"
                onClick={pokePet}
                className="hover:text-[var(--os-amber)] hover:underline"
              >
                <u>B</u>yte
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={toggleTheme}
                className="bevel-out bg-[var(--os-btn-bg)] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[var(--os-btn-fg)] hover:brightness-110"
                title="Switch between CRT Dark and Win95 Classic themes"
              >
                {theme === "crt" ? "THEME: CRT" : "THEME: W95"}
              </button>
              <button
                type="button"
                onClick={toggleCrt}
                aria-pressed={crtEnabled}
                className={`bevel-out px-1.5 py-0.5 font-mono text-[9.5px] font-bold ${
                  crtEnabled
                    ? "bg-[var(--os-accent)] text-[var(--os-accent-fg)]"
                    : "bg-[var(--os-btn-bg)] text-[var(--os-btn-fg)]"
                }`}
                title="Toggle CRT monitor scanlines overlay"
              >
                CRT: {crtEnabled ? "ON" : "OFF"}
              </button>
              <span className="hidden font-semibold text-[var(--os-cyan)] lg:inline">
                {meta.pathLabel}
              </span>
            </div>
          </div>

          {/* Active Route Scrollable Window Viewport */}
          <main ref={mainRef} className="os-window-scroll min-h-0 flex-1 p-3 sm:p-5">
            {children}
          </main>

          {/* Window Statusbar */}
          <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[var(--os-bevel-mid)] bg-[var(--os-panel)] px-2.5 py-1 font-mono text-[10px] text-[var(--os-muted)]">
            <span>
              READY // 60FPS ·{" "}
              <a
                href={PROFILE.socialLinks[1].href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--os-accent)] hover:underline"
              >
                {PROFILE.name} © {year}
              </a>
            </span>
            <span className="text-[var(--os-cyan)]">ROUTE: {pathname}</span>
          </footer>
        </div>
      </div>

      {/* Auto-dismissing PET BYTE toast */}
      <PetByteToast />

      {/* Bottom Taskbar & Mobile Pocket Arcade Dock (pinned in flex flow) */}
      <nav
        aria-label="Taskbar"
        className="z-40 flex shrink-0 items-center justify-between gap-2 border-t-2 border-[var(--os-bevel-hi)] bg-[var(--os-taskbar)] px-2 py-1.5 sm:px-3"
      >
        <div className="flex flex-1 items-center justify-between gap-1 sm:flex-none sm:justify-start sm:gap-1.5">
          {NAV_ITEMS.map(({ href, taskLabel, Icon, match }) => {
            const active = match(pathname);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                aria-label={taskLabel}
                className={`os-btn flex-1 px-2 py-1.5 sm:flex-none sm:px-2.5 ${
                  active ? "os-btn-pressed border-[var(--os-accent)]" : ""
                }`}
              >
                <Icon size={14} />
                <span className="hidden sm:inline">{taskLabel}</span>
              </Link>
            );
          })}
          <PetByteButton variant="mobile" />
        </div>

        <div className="bevel-in hidden items-center gap-2 bg-[var(--os-sunken)] px-2.5 py-1 font-mono text-[10px] tabular-nums text-[var(--os-accent)] sm:flex">
          <span ref={coordRef}>X:000 Y:000</span>
          <span className="text-[var(--os-muted)]">|</span>
          <span ref={clockRef}>--:--</span>
        </div>
      </nav>
    </div>
  );
}
