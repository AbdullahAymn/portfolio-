"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useOs } from "@/components/os/OsContext";
import { ResumeDocIcon } from "@/components/os/PixelIcons";
import { PROFILE } from "@/data/profile";

interface LogEntry {
  id: number;
  kind: "cmd" | "info" | "ok" | "err" | "progress";
  text: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function TerminalMail() {
  const router = useRouter();
  const { triggerPet, trackTypingBurst } = useOs();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [cliInput, setCliInput] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      kind: "info",
      text: "SENDMAIL.SH v2.2 — Multi-Line Terminal Mailer",
    },
    {
      id: 2,
      kind: "ok",
      text: "[READY] Enter adds a newline · Ctrl+Enter or button transmits signal.",
    },
  ]);

  const idRef = useRef(3);
  const logBoxRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (logBoxRef.current) {
      logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight;
    }
  }, [logs]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const pushLog = (kind: LogEntry["kind"], text: string) => {
    const id = idRef.current++;
    setLogs((prev) => [...prev.slice(-24), { id, kind, text }]);
    return id;
  };

  const replaceLog = (id: number, text: string) => {
    setLogs((prev) =>
      prev.map((item) => (item.id === id ? { ...item, text } : item))
    );
  };

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedKey(null), 1800);
      pushLog("ok", `[CLIPBOARD] Copied ${key} to clipboard.`);
    } catch {
      pushLog("err", "[CLIPBOARD] Copy blocked by browser permission.");
    }
  };

  const validateLocal = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) {
      errs.name = "Please enter at least 2 characters.";
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters.";
    } else if (message.trim().length > 2000) {
      errs.message = "Message must be 2000 characters or fewer.";
    }
    return errs;
  };

  const submitMail = async () => {
    if (submitting) return;
    const localErrors = validateLocal();
    setFieldErrors(localErrors);

    if (Object.keys(localErrors).length > 0) {
      pushLog("err", "[ERR] Validation failed. Check highlighted fields.");
      return;
    }

    setSubmitting(true);
    const lineCount = message.trim().split(/\r?\n/).length;
    pushLog(
      "cmd",
      `sendmail --from "${name.trim()}" --lines ${lineCount}`
    );
    pushLog("progress", "[1/3] Validating & sanitizing payload... OK");
    const progressId = pushLog(
      "progress",
      "[2/3] Transmitting [███░░░░░░░] 30%"
    );

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.success) {
        replaceLog(progressId, "[2/3] Transmission aborted [!!]");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        pushLog(
          "err",
          `[${response.status}] ${data.error || "Failed to send message."}`
        );
        return;
      }

      replaceLog(progressId, "[2/3] Transmitting [██████████] 100%");
      pushLog("ok", "[250 OK] SIGNAL DELIVERED! ★ +100 XP");
      triggerPet("Multi-line mail transmitted! +100 XP!", "♥");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      setFieldErrors({});
    } catch {
      replaceLog(progressId, "[2/3] Network error [!!]");
      pushLog(
        "err",
        "[ERR] Could not reach /api/contact. Check your connection or email directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const runCli = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    pushLog("cmd", raw.trim());

    if (cmd === "clear") {
      setLogs([
        {
          id: idRef.current++,
          kind: "ok",
          text: "[CLEARED] Ready for commands or mail transmission.",
        },
      ]);
      return;
    }
    if (cmd === "help") {
      pushLog("info", "Commands: whoami | cv | ls | home | clear");
      return;
    }
    if (cmd === "whoami") {
      pushLog("ok", `${PROFILE.name} — ${PROFILE.title} (${PROFILE.location})`);
      return;
    }
    if (cmd.includes("cv") || cmd.includes("resume")) {
      window.open(PROFILE.resumeUrl, "_blank", "noopener,noreferrer");
      pushLog("ok", `[PDF] Opening ${PROFILE.resumeFilename}...`);
      return;
    }
    if (cmd === "ls") {
      router.push("/portfolio");
      return;
    }
    if (cmd === "home") {
      router.push("/");
      return;
    }
    pushLog("err", `[ERR] Unknown command '${raw.trim()}'. Try 'help'.`);
  };

  return (
    <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-[240px_1fr]">
      {/* Left COMMS_DIR.CFG Panel */}
      <aside className="bevel-in flex flex-col justify-between gap-4 bg-[var(--os-sunken)] p-3.5 font-mono text-xs">
        <div className="space-y-3.5">
          <div>
            <div className="text-[10px] font-bold text-[var(--os-amber)]">
              DIRECT EMAIL
            </div>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-0.5 block break-all text-[var(--os-text)] hover:text-[var(--os-accent)] hover:underline"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={() => copyText("email", PROFILE.email)}
              className="os-btn mt-1.5 px-2 py-1 text-[10px]"
            >
              {copiedKey === "email" ? "COPIED ✓" : "COPY EMAIL"}
            </button>
          </div>

          <div>
            <div className="text-[10px] font-bold text-[var(--os-amber)]">
              VOICE / PHONE
            </div>
            <a
              href={PROFILE.phoneHref}
              className="mt-0.5 block text-[var(--os-text)] hover:text-[var(--os-accent)] hover:underline"
            >
              {PROFILE.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => copyText("phone", PROFILE.phoneDisplay)}
              className="os-btn mt-1.5 px-2 py-1 text-[10px]"
            >
              {copiedKey === "phone" ? "COPIED ✓" : "COPY PHONE"}
            </button>
          </div>

          <div>
            <div className="text-[10px] font-bold text-[var(--os-amber)]">
              BASE
            </div>
            <div className="mt-0.5 text-[var(--os-text)]">
              {PROFILE.location}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold text-[var(--os-amber)]">
              SOCIAL CHANNELS
            </div>
            <ul className="mt-1 space-y-1">
              {PROFILE.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--os-cyan)] hover:underline"
                  >
                    {social.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 border-t border-dashed border-[var(--os-bevel-mid)] pt-3">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="os-btn os-btn-cyan w-full"
          >
            <ResumeDocIcon size={12} />
            VIEW RESUME
          </a>
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="os-btn w-full"
          >
            ↓ DOWNLOAD CV
          </a>
        </div>
      </aside>

      {/* Right Multi-Line SENDMAIL.SH Composer */}
      <div className="bevel-in flex flex-col gap-3 bg-[var(--os-term-bg)] p-3.5 font-mono text-xs text-[var(--os-term-fg)]">
        <div
          ref={logBoxRef}
          aria-live="polite"
          className="os-scroll-sm max-h-36 min-h-[72px] space-y-1 overflow-y-auto pr-1 text-[11px] leading-relaxed"
        >
          {logs.map((entry) => (
            <div key={entry.id} className="break-words">
              {entry.kind === "cmd" && (
                <>
                  <span className="font-bold text-[#26d98c]">$</span>{" "}
                  <span className="text-[#ffb000]">{entry.text}</span>
                </>
              )}
              {entry.kind === "info" && (
                <span className="text-[#ffb000]">{entry.text}</span>
              )}
              {entry.kind === "ok" && (
                <span className="font-semibold text-[#26d98c]">
                  {entry.text}
                </span>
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

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submitMail();
          }}
          noValidate
          className="flex flex-col gap-2.5 border-t border-dashed border-[#243647] pt-3"
        >
          {/* Hidden Honeypot */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-website">Leave blank</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="contact-name"
                className="text-[10.5px] font-bold text-[#26d98c]"
              >
                FROM &gt;
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  trackTypingBurst();
                }}
                placeholder="Your name..."
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "err-name" : undefined}
                className="w-full border border-[#243647] bg-[#0f1720] px-2.5 py-2 text-xs text-[#e6edf3] placeholder:text-[#5b7188] focus:border-[#ffb000] focus:outline-none"
              />
              {fieldErrors.name && (
                <p
                  id="err-name"
                  role="alert"
                  className="text-[10.5px] text-[#ff4d5a]"
                >
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="contact-email"
                className="text-[10.5px] font-bold text-[#26d98c]"
              >
                EMAIL &gt;
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  trackTypingBurst();
                }}
                placeholder="you@company.com"
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "err-email" : undefined}
                className="w-full border border-[#243647] bg-[#0f1720] px-2.5 py-2 text-xs text-[#e6edf3] placeholder:text-[#5b7188] focus:border-[#ffb000] focus:outline-none"
              />
              {fieldErrors.email && (
                <p
                  id="err-email"
                  role="alert"
                  className="text-[10.5px] text-[#ff4d5a]"
                >
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="contact-message"
              className="flex items-center justify-between text-[10.5px] font-bold text-[#26d98c]"
            >
              <span>MESSAGE &gt; (MULTI-LINE)</span>
              <span className="tabular-nums font-normal text-[#7a8fa6]">
                {message.length}/2000
              </span>
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                trackTypingBurst();
              }}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                  e.preventDefault();
                  void submitMail();
                }
              }}
              placeholder={
                "Write multiple lines here...\nProject scope, role details, timeline, etc."
              }
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={
                fieldErrors.message ? "err-message" : undefined
              }
              className="os-scroll-sm min-h-[120px] w-full resize-y border border-[#243647] bg-[#0f1720] px-2.5 py-2 text-xs leading-relaxed text-[#e6edf3] placeholder:text-[#5b7188] focus:border-[#ffb000] focus:outline-none"
            />
            {fieldErrors.message && (
              <p
                id="err-message"
                role="alert"
                className="text-[10.5px] text-[#ff4d5a]"
              >
                {fieldErrors.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <span className="text-[10px] text-[#6e8196]">
              ENTER = NEWLINE · CTRL+ENTER = SEND
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="os-btn os-btn-primary"
            >
              {submitting ? "TRANSMITTING..." : "▶ TRANSMIT SIGNAL"}
            </button>
          </div>
        </form>

        {/* Separate Quick CLI Strip (never collides with multi-line message) */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCli(cliInput);
            setCliInput("");
          }}
          className="flex items-center gap-2 border-t border-dashed border-[#243647] pt-2.5"
        >
          <label htmlFor="mail-cli" className="font-bold text-[#ffb000]">
            CLI $
          </label>
          <input
            id="mail-cli"
            type="text"
            value={cliInput}
            onChange={(e) => setCliInput(e.target.value)}
            placeholder="help | whoami | cv | ls | clear"
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 border border-[#243647] bg-[#0f1720] px-2 py-1 text-[11px] text-[#ffb000] placeholder:text-[#5b7188] focus:border-[#26d98c] focus:outline-none"
          />
          <button type="submit" className="os-btn px-2 py-1 text-[10px]">
            RUN
          </button>
        </form>
      </div>
    </div>
  );
}
