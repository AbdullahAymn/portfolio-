import { JOURNEY_STAGES } from "@/data/journey";
import { PROFILE, SITE_URL } from "@/data/profile";
import { PROJECTS, getProjectById } from "@/data/projects";
import { SKILLS, SKILL_CATEGORIES } from "@/data/skills";

export const ABDULLAH_OS_ASCII = [
  "    _     ____   ____   _   _  _      _         _     _   _        ___   ____ ",
  "   / \\   | __ ) |  _ \\ | | | || |    | |       / \\   | | | |      / _ \\ / ___|",
  "  / _ \\  |  _ \\ | | | || | | || |    | |      / _ \\  | |_| |     | | | |\\___ \\",
  " / ___ \\ | |_) || |_| || |_| || |___ | |___  / ___ \\ |  _  |     | |_| | ___) |",
  "/_/   \\_\\|____/ |____/  \\___/ |_____||_____|/_/   \\_\\|_| |_| ____ \\___/ |____/ ",
].map((line) => line.padEnd(79, " "));

const BOX_WIDTH = 84;

const BYTE_SPRITE = [
  " ▀█     █▀ ",
  "  ███████  ",
  " █ ■   ■ █ ",
  "  ██   ██  ",
];

const BYTE_FACTS = [
  "Abdullah is a Front-End Engineer building 12+ federated ERP web apps at CoreVera!",
  "Bonus workflow: He can also step into React Native / Expo mobile apps when needed.",
  "Extra versatility: Hands-on with Azure CI/CD, Docker, Nginx & .NET Auth APIs!",
  "Joke: Never deploy on Friday... unless Playwright tests pass!",
  "Fun fact: His shared UI npm package runs on semantic-release.",
];

interface Palette {
  reset: string;
  bold: string;
  dim: string;
  emerald: string;
  amber: string;
  cyan: string;
  red: string;
  muted: string;
  white: string;
  border: string;
}

function makePalette(plain: boolean): Palette {
  if (plain) {
    return {
      reset: "",
      bold: "",
      dim: "",
      emerald: "",
      amber: "",
      cyan: "",
      red: "",
      muted: "",
      white: "",
      border: "",
    };
  }
  return {
    reset: "\x1b[0m",
    bold: "\x1b[1m",
    dim: "\x1b[2m",
    emerald: "\x1b[38;5;48m",
    amber: "\x1b[38;5;214m",
    cyan: "\x1b[38;5;81m",
    red: "\x1b[38;5;203m",
    muted: "\x1b[38;5;246m",
    white: "\x1b[1;97m",
    border: "\x1b[38;5;240m",
  };
}

function stripAnsi(input: string): string {
  return input.replace(/\x1b\[[0-9;]*m/g, "");
}

function wrapText(text: string, maxLen: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxLen) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [""];
}

function makeBox(c: Palette, width = BOX_WIDTH) {
  const inner = width - 2;

  const top = () => `${c.border}┌${"─".repeat(inner)}┐${c.reset}`;
  const sep = () => `${c.border}├${"─".repeat(inner)}┤${c.reset}`;
  const bottom = () => `${c.border}└${"─".repeat(inner)}┘${c.reset}`;

  const row = (content = "", align: "left" | "center" = "left") => {
    const visible = stripAnsi(content).length;
    const gap = Math.max(0, inner - 2 - visible);
    if (align === "center") {
      const leftPad = Math.floor(gap / 2);
      const rightPad = gap - leftPad;
      return `${c.border}│${c.reset} ${" ".repeat(leftPad)}${content}${" ".repeat(rightPad)} ${c.border}│${c.reset}`;
    }
    return `${c.border}│${c.reset} ${content}${" ".repeat(gap)} ${c.border}│${c.reset}`;
  };

  const titlebar = (title: string) => {
    const left = `${c.amber}■${c.reset} ${c.white}${title}${c.reset}`;
    const right = `${c.muted}[_][□][×]${c.reset}`;
    const gap = Math.max(
      1,
      inner - 2 - stripAnsi(left).length - stripAnsi(right).length
    );
    return `${c.border}│${c.reset} ${left}${" ".repeat(gap)}${right} ${c.border}│${c.reset}`;
  };

  const wrapped = (text: string, color = "") =>
    wrapText(text, inner - 2).map((line) =>
      row(color ? `${color}${line}${c.reset}` : line)
    );

  return { top, sep, bottom, row, titlebar, wrapped, contentWidth: inner - 2 };
}

function asciiBar(percent: number, total = 10): string {
  const filled = Math.round((percent / 100) * total);
  return `${"█".repeat(filled)}${"░".repeat(total - filled)}`;
}

function getTimeGreeting(): string {
  const now = new Date();
  const hh = String(now.getUTCHours()).padStart(2, "0");
  const mm = String(now.getUTCMinutes()).padStart(2, "0");
  const cairoHour = (now.getUTCHours() + 2) % 24;
  const cairoStr = `${String(cairoHour).padStart(2, "0")}:${mm} EET`;
  if (cairoHour < 5) {
    return `Clock (${cairoStr} / ${hh}:${mm} UTC): Late-night dev hours — grab coffee!`;
  }
  if (cairoHour < 12) {
    return `Good morning (${cairoStr}): Fresh sprint, fresh TypeScript builds.`;
  }
  if (cairoHour < 18) {
    return `Clock (${cairoStr}): Peak shipping hours at CoreVera!`;
  }
  return `Evening shift (${cairoStr}): Great time to inspect Abdullah's projects.`;
}

function normalizePath(rawPath: string): string {
  const clean = (rawPath || "/").split("?")[0].trim();
  if (!clean || clean === "/") return "/";
  return clean.replace(/\/+$/, "").toLowerCase();
}

function renderNavFooter(c: Palette, box: ReturnType<typeof makeBox>, origin: string) {
  return [
    box.sep(),
    ...box.wrapped(`CURL NAVIGATION  (run: curl ${origin}<path>)`, c.amber),
    box.row(
      `  ${c.cyan}/${c.reset}                ${c.muted}HOME.EXE${c.reset}        ${c.cyan}/portfolio${c.reset}       ${c.muted}PROJECTS.DIR${c.reset}`
    ),
    box.row(
      `  ${c.cyan}/about${c.reset}           ${c.muted}JOURNEY.ARC${c.reset}     ${c.cyan}/skills${c.reset}          ${c.muted}SKILLS.MATRIX${c.reset}`
    ),
    box.row(
      `  ${c.cyan}/contact${c.reset}         ${c.muted}SENDMAIL.SH${c.reset}     ${c.cyan}/pet${c.reset}             ${c.muted}PET_BYTE.EXE${c.reset}`
    ),
    box.row(
      `${c.muted}  Tip: ?plain=1 (no ANSI) · -H "Accept: text/html" (HTML) · Win PS: curl.exe${c.reset}`
    ),
  ];
}

function renderHome(c: Palette, origin: string): string {
  const box = makeBox(c);
  const fact = BYTE_FACTS[new Date().getUTCMinutes() % BYTE_FACTS.length];
  const featured = [
    ...PROJECTS.filter((p) => p.group === "enterprise").slice(0, 2),
    ...PROJECTS.filter((p) => p.group === "freelance").slice(0, 2),
  ];

  const lines: string[] = [
    box.top(),
    box.titlebar(`${PROFILE.osName} // HOME.EXE`),
    box.sep(),
    ...ABDULLAH_OS_ASCII.map((line) =>
      box.row(`${c.emerald}${c.bold}${line}${c.reset}`, "center")
    ),
    box.row(),
    box.row(
      `${c.amber}${c.bold}${PROFILE.name.toUpperCase()}${c.reset}  ${c.muted}//${c.reset}  ${c.white}${PROFILE.title.toUpperCase()}${c.reset}`,
      "center"
    ),
    box.row(`${c.muted}${PROFILE.badge}${c.reset}`, "center"),
    box.sep(),
    box.row(`${c.emerald}abdullah@os:~$${c.reset} ${c.amber}neofetch --profile${c.reset}`),
    box.row(),
    box.row(
      `${c.cyan}  ROLE     :${c.reset} ${c.white}${PROFILE.title}${c.reset} (${PROFILE.levelLabel} @ ${PROFILE.companyLabel})`
    ),
    box.row(
      `${c.cyan}  PRIMARY  :${c.reset} React 19 · Next.js 16 · TypeScript · Module Federation (12+ MFEs)`
    ),
    box.row(
      `${c.cyan}  EXTRA    :${c.reset} React Native / Expo · Azure DevOps CI/CD · Docker · .NET/Node APIs`
    ),
    box.row(`${c.cyan}  LOCATION :${c.reset} ${PROFILE.location}`),
    box.row(`${c.cyan}  RESUME   :${c.reset} ${origin}${PROFILE.resumeUrl}`),
    box.row(`${c.cyan}  EMAIL    :${c.reset} ${PROFILE.email}`),
    box.row(
      `${c.cyan}  GITHUB   :${c.reset} ${PROFILE.socialLinks[0].href}`
    ),
    box.row(
      `${c.cyan}  LINKEDIN :${c.reset} ${PROFILE.socialLinks[1].href}`
    ),
    box.sep(),
    box.row(`${c.amber}★ FEATURED BUILDS${c.reset}  ${c.muted}(inspect any build via /portfolio/<id>)${c.reset}`),
    ...featured.map((p) => {
      const idCol = p.id.padEnd(18);
      const badge = `[${p.badge}]`.padEnd(11);
      return box.row(
        `  ${c.emerald}▶${c.reset} ${c.white}${idCol}${c.reset} ${c.amber}${badge}${c.reset} ${c.muted}${p.shortTitle}${c.reset}`
      );
    }),
    box.sep(),
    ...wrapText(fact, box.contentWidth - 11).map((line, idx) =>
      box.row(
        idx === 0
          ? `${c.amber}[PET BYTE]${c.reset} ${line}`
          : `${" ".repeat(11)}${line}`
      )
    ),
    ...renderNavFooter(c, box, origin),
    box.bottom(),
  ];

  return lines.join("\n");
}

function renderPortfolio(c: Palette, origin: string): string {
  const box = makeBox(c);
  const enterprise = PROJECTS.filter((p) => p.group === "enterprise");
  const freelance = PROJECTS.filter((p) => p.group === "freelance");

  const lines: string[] = [
    box.top(),
    box.titlebar(`${PROFILE.osName} // PROJECTS.DIR`),
    box.sep(),
    ...box.wrapped(
      `Showing ${enterprise.length} NDA-safe CoreVera enterprise systems + ${freelance.length} selected public freelance builds — plus many additional private & client projects delivered.`,
      c.muted
    ),
    ...box.wrapped(`Inspect any build: curl ${origin}/portfolio/<id>`, c.cyan),
    box.sep(),
    box.row(`${c.amber}★ COREVERA ENTERPRISE WORK (CURRENT COMPANY)${c.reset}`),
  ];

  enterprise.forEach((p, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    lines.push(
      box.row(
        `  ${c.emerald}${num}${c.reset} ${c.white}${p.shortTitle.padEnd(32)}${c.reset} ${c.amber}[${p.badge}]${c.reset} ${c.muted}${p.year}${c.reset}`
      )
    );
    lines.push(
      box.row(
        `     ${c.cyan}→ /portfolio/${p.id}${c.reset}`
      )
    );
  });

  lines.push(box.sep());
  lines.push(
    box.row(`${c.amber}▤ SELECTED FREELANCE BUILDS (+ MANY MORE)${c.reset}`)
  );

  freelance.forEach((p, idx) => {
    const num = String(idx + 1 + enterprise.length).padStart(2, "0");
    lines.push(
      box.row(
        `  ${c.emerald}${num}${c.reset} ${c.white}${p.shortTitle.padEnd(32)}${c.reset} ${c.cyan}[${p.badge}]${c.reset} ${c.muted}${p.year}${c.reset}`
      )
    );
    lines.push(
      box.row(
        `     ${c.cyan}→ /portfolio/${p.id}${c.reset}`
      )
    );
  });

  lines.push(...renderNavFooter(c, box, origin));
  lines.push(box.bottom());
  return lines.join("\n");
}

function renderProjectDetail(
  c: Palette,
  origin: string,
  id: string
): { body: string; status: number } {
  const project = getProjectById(id);
  if (!project) {
    return renderNotFound(c, origin, `/portfolio/${id}`);
  }

  const box = makeBox(c);
  const lines: string[] = [
    box.top(),
    box.titlebar(`${PROFILE.osName} // INSPECTOR.EXE :: ${project.id}`),
    box.sep(),
    box.row(
      `${c.white}${c.bold}${project.title}${c.reset}`
    ),
    box.row(
      `${c.amber}[${project.badge}]${c.reset}  ${c.emerald}${project.status}${c.reset}  ${c.muted}· ${project.year} · ${project.group.toUpperCase()}${c.reset}`
    ),
    box.sep(),
    box.row(`${c.emerald}■ OVERVIEW${c.reset}`),
    ...box.wrapped(project.description, c.muted),
    box.row(),
    box.row(`${c.amber}★ KEY CONTRIBUTIONS${c.reset}`),
    ...project.contributions.flatMap((item) =>
      box.wrapped(`  [+] ${item}`, c.white)
    ),
    box.row(),
    box.row(`${c.cyan}▤ TECH STACK${c.reset}`),
    ...box.wrapped(`  ${project.tech.join(" · ")}`, c.cyan),
  ];

  if (project.architectureModules && project.architectureModules.length > 0) {
    lines.push(box.row());
    lines.push(box.row(`${c.emerald}◆ ARCHITECTURE MODULES${c.reset}`));
    lines.push(
      ...box.wrapped(`  ${project.architectureModules.join("  |  ")}`, c.muted)
    );
  }

  if (project.ndaNote) {
    lines.push(box.row());
    lines.push(...box.wrapped(`NOTE: ${project.ndaNote}`, c.amber));
  }

  if (project.link || project.demo) {
    lines.push(box.sep());
    if (project.link) {
      lines.push(box.row(`${c.emerald}LIVE SITE :${c.reset} ${project.link}`));
    }
    if (project.demo && project.demo !== project.link) {
      lines.push(box.row(`${c.cyan}LIVE DEMO :${c.reset} ${project.demo}`));
    }
  }

  lines.push(...renderNavFooter(c, box, origin));
  lines.push(box.bottom());
  return { body: lines.join("\n"), status: 200 };
}

function renderAbout(c: Palette, origin: string): string {
  const box = makeBox(c);
  const lines: string[] = [
    box.top(),
    box.titlebar(`${PROFILE.osName} // JOURNEY.ARC`),
    box.sep(),
    box.row(`${c.emerald}$ uname -a :: ${PROFILE.name} — ${PROFILE.title}${c.reset}`),
    box.row(),
    ...PROFILE.aboutParagraphs.flatMap((p) => [...box.wrapped(p, c.muted), box.row()]),
    box.sep(),
    box.row(`${c.amber}★ 8-STAGE ARCADE JOURNEY${c.reset}`),
  ];

  for (const stage of JOURNEY_STAGES) {
    const marker = stage.isCurrent ? `${c.amber}★${c.reset}` : `${c.emerald}▸${c.reset}`;
    lines.push(box.row());
    lines.push(
      box.row(
        `${marker} ${c.white}${stage.title}${c.reset}  ${c.cyan}[${stage.period}]${c.reset}`
      )
    );
    lines.push(box.row(`  ${c.emerald}${stage.role}${c.reset}`));
    lines.push(...box.wrapped(`  ${stage.description}`, c.muted));
  }

  lines.push(...renderNavFooter(c, box, origin));
  lines.push(box.bottom());
  return lines.join("\n");
}

function renderSkills(c: Palette, origin: string): string {
  const box = makeBox(c);
  const lines: string[] = [
    box.top(),
    box.titlebar(`${PROFILE.osName} // SKILLS.MATRIX [16]`),
    box.sep(),
    box.row(
      `${c.muted}Core Front-End Engineering specialty + extra cross-workflow capabilities.${c.reset}`
    ),
  ];

  for (const cat of SKILL_CATEGORIES) {
    if (cat.id === "all") continue;
    const items = SKILLS.filter((s) => s.category === cat.id);
    if (items.length === 0) continue;

    lines.push(box.sep());
    lines.push(box.row(`${c.amber}■ ${cat.label}${c.reset}`));
    for (const skill of items) {
      const bar = `${c.emerald}${asciiBar(skill.level)}${c.reset}`;
      const name = skill.name.slice(0, 38).padEnd(38);
      const pct = `${c.amber}${String(skill.level).padStart(3)}%${c.reset}`;
      lines.push(box.row(`  ${c.white}${name}${c.reset}  ${bar} ${pct}`));
    }
  }

  lines.push(...renderNavFooter(c, box, origin));
  lines.push(box.bottom());
  return lines.join("\n");
}

function renderContact(c: Palette, origin: string): string {
  const box = makeBox(c);
  const lines: string[] = [
    box.top(),
    box.titlebar(`${PROFILE.osName} // SENDMAIL.SH`),
    box.sep(),
    box.row(`${c.amber}DIRECT CHANNELS${c.reset}`),
    box.row(`  ${c.cyan}EMAIL    :${c.reset} ${PROFILE.email}`),
    box.row(`  ${c.cyan}PHONE    :${c.reset} ${PROFILE.phoneDisplay}`),
    box.row(`  ${c.cyan}LOCATION :${c.reset} ${PROFILE.location}`),
    box.row(`  ${c.cyan}RESUME   :${c.reset} ${origin}${PROFILE.resumeUrl}`),
    box.row(),
    box.row(`${c.amber}SOCIAL LINKS${c.reset}`),
    ...PROFILE.socialLinks.map((s) =>
      box.row(`  ${c.emerald}▸${c.reset} ${s.label.padEnd(11)} ${s.href}`)
    ),
    box.sep(),
    box.row(`${c.amber}SEND AN EMAIL DIRECTLY FROM YOUR TERMINAL:${c.reset}`),
    box.row(),
    box.row(
      `  ${c.cyan}curl -X POST ${origin}/api/contact \\${c.reset}`
    ),
    box.row(
      `    ${c.cyan}-H "Content-Type: application/json" \\${c.reset}`
    ),
    box.row(
      `    ${c.cyan}-d '{"name":"Your Name","email":"you@co.com","message":"Hello Abdullah!"}'${c.reset}`
    ),
    ...renderNavFooter(c, box, origin),
    box.bottom(),
  ];
  return lines.join("\n");
}

function renderPet(c: Palette, origin: string): string {
  const box = makeBox(c);
  const minute = new Date().getUTCMinutes();
  const fact = BYTE_FACTS[minute % BYTE_FACTS.length];
  const joke = BYTE_FACTS[(minute + 3) % BYTE_FACTS.length];

  const lines: string[] = [
    box.top(),
    box.titlebar(`${PROFILE.osName} // PET_BYTE.EXE`),
    box.sep(),
    box.row(),
    ...BYTE_SPRITE.map((line) =>
      box.row(`${c.emerald}${c.bold}${line}${c.reset}`, "center")
    ),
    box.row(`${c.amber}[ PET BYTE // 11×10 PIXEL MASCOT ]${c.reset}`, "center"),
    box.row(),
    box.sep(),
    ...box.wrapped(`[FACT]  ${fact}`, c.emerald),
    box.row(),
    ...box.wrapped(`[QUIP]  ${joke}`, c.amber),
    box.row(),
    ...box.wrapped(`[TIME]  ${getTimeGreeting()}`, c.cyan),
    ...renderNavFooter(c, box, origin),
    box.bottom(),
  ];
  return lines.join("\n");
}

function renderNotFound(
  c: Palette,
  origin: string,
  attemptedPath: string
): { body: string; status: number } {
  const box = makeBox(c);
  const lines: string[] = [
    box.top(),
    box.titlebar(`${PROFILE.osName} // KERNEL_PANIC.ERR`),
    box.sep(),
    box.row(),
    box.row(`${c.red}${c.bold}ERROR 0x00000404 :: SECTOR_NOT_FOUND${c.reset}`, "center"),
    box.row(`${c.amber}GAME OVER (404)${c.reset}`, "center"),
    box.row(),
    ...box.wrapped(`Requested path "${attemptedPath}" does not exist.`, c.muted),
    ...renderNavFooter(c, box, origin),
    box.bottom(),
  ];
  return { body: lines.join("\n"), status: 404 };
}

export function renderTerminalPage(
  pathname: string,
  options: { origin?: string; plain?: boolean } = {}
): { body: string; status: number } {
  const c = makePalette(Boolean(options.plain));
  const origin = (options.origin || SITE_URL).replace(/\/+$/, "");
  const clean = normalizePath(pathname);

  if (clean === "/" || clean === "/home") {
    return { body: renderHome(c, origin), status: 200 };
  }
  if (clean === "/portfolio" || clean === "/projects") {
    return { body: renderPortfolio(c, origin), status: 200 };
  }
  if (clean.startsWith("/portfolio/")) {
    return renderProjectDetail(c, origin, clean.slice("/portfolio/".length));
  }
  if (clean.startsWith("/projects/")) {
    return renderProjectDetail(c, origin, clean.slice("/projects/".length));
  }
  if (clean === "/about" || clean === "/journey") {
    return { body: renderAbout(c, origin), status: 200 };
  }
  if (clean === "/skills") {
    return { body: renderSkills(c, origin), status: 200 };
  }
  if (clean === "/contact" || clean === "/mail") {
    return { body: renderContact(c, origin), status: 200 };
  }
  if (clean === "/pet" || clean === "/byte") {
    return { body: renderPet(c, origin), status: 200 };
  }

  return renderNotFound(c, origin, clean);
}
