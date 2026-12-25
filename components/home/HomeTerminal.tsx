"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useOs } from "@/components/os/OsContext";
import { PROFILE } from "@/data/profile";

interface LogEntry {
  id: number;
  kind: "cmd" | "info" | "ok" | "err" | "progress";
  text: string;
}

const COMMAND_CHIPS = [
  "cd projects",
  "run journey",
  "open skills",
  "open cv",
  "sendmail",
  "pet byte",
];

export function HomeTerminal() {
  const router = useRouter();
  const { triggerPet, setPetVisible, toggleTheme, setTheme, setCrtEnabled, trackTypingBurst } =
    useOs();

  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 1, kind: "cmd", text: "boot --interactive" },
    {
      id: 2,
      kind: "info",
      text: "Type a command or tap a chip: cd projects · run journey · open skills · open cv · sendmail · theme win95 · crt off · pet · help",
    },
  ]);

  const idRef = useRef(3);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const logBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (logBoxRef.current) {
      logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight;
    }
  }, [logs]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  const pushLog = (kind: LogEntry["kind"], text: string) => {
    const id = idRef.current++;
    setLogs((prev) => [...prev.slice(-18), { id, kind, text }]);
    return id;
  };

  const replaceLog = (id: number, text: string) => {
    setLogs((prev) =>
      prev.map((item) => (item.id === id ? { ...item, text } : item))
    );
  };

  const launchRoute = (route: string, label: string) => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      pushLog("ok", `[LAUNCH] ${label} -> ${route}`);
      triggerPet(`Navigated to ${route}!`);
      router.push(route);
      return;
    }

    const progressId = pushLog("progress", "[██░░░░░░░░] 20% resolving...");
    const t1 = setTimeout(
      () => replaceLog(progressId, "[██████░░░░] 60% mounting..."),
      140
    );
    const t2 = setTimeout(
      () => replaceLog(progressId, `[██████████] 100% LAUNCH ${label}!`),
      290
    );
    const t3 = setTimeout(() => {
      triggerPet(`Jumped to ${route}!`);
      router.push(route);
    }, 430);
    timersRef.current.push(t1, t2, t3);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    pushLog("cmd", trimmed);

    if (cmd === "clear") {
      setLogs([
        {
          id: idRef.current++,
          kind: "ok",
          text: "[CLEARED] Ready for commands. Type 'help' to list actions.",
        },
      ]);
      return;
    }

    if (cmd === "help") {
      pushLog(
        "info",
        "Commands: cd projects | ls | run journey | open skills | sendmail | open cv | download cv | theme crt | theme win95 | crt on/off | pet | pet hide/wake | whoami | clear"
      );
      return;
    }

    if (cmd === "whoami") {
      pushLog(
        "ok",
        `${PROFILE.name} — ${PROFILE.title} @ ${PROFILE.companyLabel} (${PROFILE.location})`
      );
      return;
    }

    if (cmd.includes("download") && (cmd.includes("cv") || cmd.includes("resume"))) {
      pushLog("ok", `[PDF] Downloading ${PROFILE.resumeFilename}...`);
      const a = document.createElement("a");
      a.href = PROFILE.resumeUrl;
      a.download = PROFILE.resumeFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      triggerPet("Resume PDF download started!", "↓");
      return;
    }

    if (cmd.includes("cv") || cmd.includes("resume")) {
      pushLog("ok", `[PDF] Opening ${PROFILE.resumeFilename} in a new tab...`);
      window.open(PROFILE.resumeUrl, "_blank", "noopener,noreferrer");
      triggerPet(`Opened ${PROFILE.resumeFilename}!`, "★");
      return;
    }

    if (cmd === "theme win95" || cmd === "theme w95" || cmd === "win95") {
      setTheme("win95");
      pushLog("ok", "[THEME] Switched to Win95 Classic Light.");
      return;
    }

    if (cmd === "theme crt" || cmd === "theme dark") {
      setTheme("crt");
      pushLog("ok", "[THEME] Switched to CRT Workstation Dark.");
      return;
    }

    if (cmd === "theme") {
      toggleTheme();
      pushLog("ok", "[THEME] Toggled active OS theme.");
      return;
    }

    if (cmd === "crt off") {
      setCrtEnabled(false);
      pushLog("ok", "[CRT] Scanlines disabled.");
      return;
    }

    if (cmd === "crt on") {
      setCrtEnabled(true);
      pushLog("ok", "[CRT] Scanlines enabled.");
      return;
    }

    if (cmd === "pet hide") {
      setPetVisible(false);
      pushLog("info", "[PET] BYTE tucked away. Run 'pet wake' to bring back.");
      return;
    }

    if (cmd === "pet wake" || cmd === "pet show") {
      setPetVisible(true);
      triggerPet("I'm back! Missed me?", "♥");
      pushLog("ok", "[PET] BYTE is online!");
      return;
    }

    if (cmd.startsWith("pet")) {
      setPetVisible(true);
      pushLog("ok", "[PET] Poking BYTE companion...");
      triggerPet();
      return;
    }

    if (cmd.includes("project") || cmd === "ls" || cmd === "dir") {
      launchRoute("/portfolio", "PROJECTS.DIR");
      return;
    }

    if (cmd.includes("skill")) {
      launchRoute("/about#skills", "SKILLS MATRIX");
      return;
    }

    if (cmd.includes("journey") || cmd.includes("about")) {
      launchRoute("/about", "JOURNEY.ARC");
      return;
    }

    if (cmd.includes("mail") || cmd.includes("contact")) {
      launchRoute("/contact", "SENDMAIL.SH");
      return;
    }

    pushLog(
      "err",
      `[ERR] Unknown command '${trimmed}'. Try 'help', 'cd projects', 'open cv', or 'mail'.`
    );
  };

  return (
    <section
      aria-label="Interactive navigation terminal"
      className="bevel-in flex flex-col gap-2.5 bg-[var(--os-term-bg)] p-3 font-mono text-xs text-[var(--os-term-fg)]"
    >
      <div
        ref={logBoxRef}
        className="os-scroll-sm max-h-36 min-h-[76px] space-y-1 overflow-y-auto pr-1 leading-relaxed"
      >
        {logs.map((entry) => (
          <div key={entry.id} className="break-words">
            {entry.kind === "cmd" && (
              <>
                <span className="font-bold text-[#26d98c]">
                  abdullah@os:~$
                </span>{" "}
                <span className="text-[#ffb000]">{entry.text}</span>
              </>
            )}
            {entry.kind === "info" && (
              <span className="text-[#8b9bb0]">{entry.text}</span>
            )}
            {entry.kind === "ok" && (
              <span className="text-[#26d98c]">{entry.text}</span>
            )}
            {entry.kind === "progress" && (
              <span className="text-[#38bdf8]">{entry.text}</span>
            )}
            {entry.kind === "err" && (
              <span className="text-[#ff4d5a]">{entry.text}</span>
            )}
          </div>
        ))}
      </div>

      {/* Clickable Quick Command Pills */}
      <div className="flex flex-wrap gap-1.5">
        {COMMAND_CHIPS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="border border-[#23384d] bg-[#101b26] px-2 py-1 font-mono text-[11px] font-semibold text-[#38bdf8] transition-colors hover:border-[#26d98c] hover:bg-[#26d98c] hover:text-[#05120c]"
          >
            $ {cmd}
          </button>
        ))}
      </div>

      {/* Live Command Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput("");
        }}
        className="flex items-center gap-2 border-t border-dashed border-[#1f3042] pt-2"
      >
        <label htmlFor="home-cli-input" className="font-bold text-[#26d98c]">
          $
        </label>
        <input
          id="home-cli-input"
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            trackTypingBurst();
          }}
          placeholder="Type command + Enter (e.g. cd projects)..."
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 border border-[#26394d] bg-[#0e1620] px-2 py-1.5 font-mono text-xs text-[#ffb000] placeholder:text-[#5b7188] focus:border-[#26d98c] focus:outline-none"
        />
        <button type="submit" className="os-btn os-btn-primary">
          RUN
        </button>
      </form>
    </section>
  );
}
