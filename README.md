```text
┌──────────────────────────────────────────────────────────────────────────────────┐
│  ■ ABDULLAH_OS // HOME.EXE                                             [_][□][×] │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│      _     ____   ____   _   _  _      _         _     _   _        ___   ____   │
│     / \   | __ ) |  _ \ | | | || |    | |       / \   | | | |      / _ \ / ___|  │
│    / _ \  |  _ \ | | | || | | || |    | |      / _ \  | |_| |     | | | |\___ \  │
│   / ___ \ | |_) || |_| || |_| || |___ | |___  / ___ \ |  _  |     | |_| | ___) | │
│  /_/   \_\|____/ |____/  \___/ |_____||_____|/_/   \_\|_| |_| ____ \___/ |____/  │
│                                                                                  │
│                   ABDULLAH AYMAN  //  FRONT-END ENGINEER                         │
│         React 19 · Next.js 16 · TypeScript · Micro-Frontends (+ RN & CI/CD)      │
│                                                                                  │
│  [LIVE] https://abdullah-aymn-portfolio.vercel.app                  [STATUS: OK]  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

# ABDULLAH_OS — Abdullah Ayman's Portfolio

[![Live Portfolio](https://img.shields.io/badge/LIVE-ABDULLAH__OS-26d98c?style=flat-square&logo=vercel&logoColor=white&labelColor=0a0f14)](https://abdullah-aymn-portfolio.vercel.app)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-0a0f14?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-0a0f14?style=flat-square&logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-0a0f14?style=flat-square&logo=typescript&logoColor=3178c6)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0a0f14?style=flat-square&logo=tailwindcss&logoColor=38bdf8)](https://tailwindcss.com/)

Personal portfolio for **Abdullah Ayman** — a **Front-End Engineer** focused on scalable **React 19**, **Next.js (App Router)**, **TypeScript**, and **federated Micro-Frontend** web systems, with extra cross-workflow versatility across **React Native / Expo mobile apps**, **Azure DevOps & Docker/Nginx CI/CD pipelines**, and **.NET / Node.js API collaboration**.

Designed as an interactive late-90s **Linux / Windows 95 Workstation × Arcade × Terminal** (`ABDULLAH_OS`), built with zero runtime bloat, strict accessibility, dual switchable themes, and full SEO static generation.

---

## Highlights & Features

- **Dual Semantic OS Themes & CRT Toggle**
  - Switch live between **CRT Workstation Dark** (default) and **Win95 Classic Light** via the menubar or CLI (`theme crt` / `theme win95`).
  - Toggle the pure-CSS **`CRT: ON / OFF`** scanlines and vignette overlay anytime (automatically disabled under `prefers-reduced-motion: reduce`).
- **Viewport-Locked Workstation Frame & Arcade Scrollbars**
  - Root layout locked to `h-dvh` so the desktop icon rail, `PET BYTE`, titlebar, menubar, statusbar, and bottom taskbar stay permanently pinned while scrolling stays cleanly inside the active window screen.
  - Custom 3D beveled arcade scrollbars with pixel-art arrow buttons (`CRT Dark` emerald / `Win95` classic black) and compact `.os-scroll-sm` inner scrollbars for logs and textareas.
- **Responsive "Pocket Arcade" Mobile Layout**
  - Full-width single-window view on mobile screens with a fixed bottom thumb-reachable arcade dock (`HOME`, `PROJECTS`, `JOURNEY`, `MAIL`, and `BYTE`).
  - Inline expandable project previews on mobile instead of cramped split panes.
- **Zero-JS Pixel Cursors, Arcade Icons & Dynamic OG**
  - Crisp SVG pixel arrow and amber hand cursors on fine-pointer desktops (preserving native text I-beam cursors on inputs and touch behavior on mobile).
  - Bespoke pixel-art SVG desktop/taskbar icons, `< 2 KB` arcade favicon (`app/icon.svg`), and dynamically generated `1200×630` social card (`app/opengraph-image.tsx`).
- **Interactive Navigating Home CLI (`HOME.EXE`)**
  - Click command pills or type real commands with an ASCII launch sequence before routing via Next.js App Router.
- **Clean Docked `PET BYTE` Mascot**
  - Framed amber arcade companion docked in the left desktop rail (and compact button on mobile) featuring idle float, click jump + pixel effects, subtle eye glance toward the cursor (direct DOM ref transform, zero React re-renders), facts about Abdullah, dev jokes, live time-of-day clock greetings, rapid-click dizzy achievement, and cadence-only fast-typing shock reactions.
- **Two-Tier Projects Directory (`PROJECTS.DIR` & `INSPECTOR.EXE`)**
  - **Tier 1 — CoreVera Enterprise Systems (4 NDA-safe architecture summaries):** EduVera ERP (12+ federated micro-frontends), EduVera LMS Module, CoreVera Mobile App (React Native / Expo), and Shared UI Package & Azure CI/CD Automation.
  - **Tier 2 — Selected Freelance Builds (8 public showcases):** Preserves all live/demo projects with an explicit note highlighting additional private/client work delivered.
  - Includes search, category filters, `[LIST ⇄ GRID]` toggle, keyboard `↑/↓` row selection, docked CRT preview monitor, SSG `/portfolio/[id]` case studies, and an accessible screenshot lightbox.
- **Arcade Career Quest & Skills Matrix (`JOURNEY.ARC`)**
  - Dynamic experience counter, static focus/principles cards, prominent **`VIEW CV`** / **`↓ DOWNLOAD CV`** actions, `#skills` deep-link support, **8-stage Arcade Level Select** (`STAGE SELECT ⇄ FULL LOG`), and a **16-item Skills Matrix** organized into core Front-End vs. extra workflows.
- **Multi-Line Terminal Mailer (`SENDMAIL.SH`)**
  - Accessible `mailto:` / `tel:` cards with `[COPY]` feedback, social links, Resume buttons, and a **multi-row `<textarea>` composer** (`Enter` = newline, `Ctrl/Cmd+Enter` = send, live `0/2000` counter, honeypot, animated 3-stage SMTP log) paired with a separate compact `CLI $` strip.
- **Hardened API, Security Headers & SEO**
  - TypeScript `POST /api/contact` route with JSON parse guard (`400`), schema/length/email validation, honeypot trap, IP rate limiting (`5 / 10 min`), HTML escaping, CRLF header stripping, plain-text + HTML email body, SMTP env checks (`503`), and generic `500` responses (no stack leaks).
  - HTTP security headers (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) and `AVIF`/`WebP` image formats in `next.config.ts`.
  - Complete SEO via `metadataBase`, `app/sitemap.ts`, `app/robots.ts`, `generateStaticParams()`, true HTTP `404` via `notFound()`, and dynamic per-project Open Graph / Twitter metadata.

---

## Routes & Home CLI Commands

### App Router Pages

| Route | Window | Description |
| :--- | :--- | :--- |
| `/` | `HOME.EXE` | Hero profile, `VIEW CV` / `↓ CV.PDF` / `SENDMAIL` CTAs, stat strip, interactive CLI, featured builds |
| `/portfolio` | `PROJECTS.DIR` | Two-tier enterprise + freelance directory with search, filters, list/grid views & CRT preview |
| `/portfolio/[id]` | `INSPECTOR.EXE` | Static-generated case study, architecture blueprint or hero image, contributions, stack, lightbox & prev/next |
| `/about` | `JOURNEY.ARC` | Front-End profile, focus & principles, 8-stage Arcade Journey (`STAGE SELECT ⇄ FULL LOG`), 16-item skills matrix |
| `/contact` | `SENDMAIL.SH` | Direct comms cards with copy buttons, Resume links, multi-line terminal mailer & quick CLI strip |
| `*` | `KERNEL_PANIC.ERR` | Custom retro `GAME OVER (404)` screen with Reboot Home & Go Back |
| `POST /api/contact` | — | Hardened Nodemailer SMTP relay (Gmail) |

- **Terminal `curl` Mode (`proxy.ts` + `/api/terminal`)**
  - Curling the site from a terminal returns styled ANSI 256-color `ABDULLAH_OS` output directly in the CLI, while browsers and search/social bots receive full HTML.

### Terminal `curl` Mode

```bash
curl https://abdullah-aymn-portfolio.vercel.app                    # HOME.EXE banner + neofetch + BYTE
curl https://abdullah-aymn-portfolio.vercel.app/portfolio          # Two-tier CoreVera + freelance list
curl https://abdullah-aymn-portfolio.vercel.app/portfolio/eduvera-erp  # Case study inspector
curl https://abdullah-aymn-portfolio.vercel.app/about              # 8-stage Arcade Journey
curl https://abdullah-aymn-portfolio.vercel.app/skills             # 16-item ANSI skills matrix
curl https://abdullah-aymn-portfolio.vercel.app/contact            # Direct links + POST curl snippet
curl https://abdullah-aymn-portfolio.vercel.app/pet                # PET BYTE sprite, fact & clock
curl "https://abdullah-aymn-portfolio.vercel.app/?plain=1"         # Plain text (no ANSI colors)
```

> **Windows PowerShell 5.1:** `curl` is a built-in alias for `Invoke-WebRequest`, which shows a script warning and prints an object summary. Use **`curl.exe`** (e.g. `curl.exe https://abdullah-aymn-portfolio.vercel.app`) or **`irm`** (`irm https://abdullah-aymn-portfolio.vercel.app`) instead.
>
> Pass `-H "Accept: text/html"` with `curl` to fetch raw HTML instead of the ANSI terminal view.

### Interactive Home Terminal Commands

| Command | Action |
| :--- | :--- |
| `cd projects` / `ls` / `dir` | Animated launch into `/portfolio` |
| `run journey` / `about` | Animated launch into `/about` |
| `open skills` | Animated launch directly into `/about#skills` |
| `sendmail` / `contact` | Animated launch into `/contact` |
| `open cv` / `resume` | Opens `/Abdullah-Ayman-Resume.pdf` in a new tab |
| `download cv` | Downloads `Abdullah-Ayman-Resume.pdf` |
| `theme crt` / `theme win95` / `theme` | Switches OS color theme live |
| `crt on` / `crt off` | Enables or disables scanlines overlay |
| `pet` / `pet hide` / `pet wake` | Interacts with, hides, or wakes `PET BYTE` |
| `whoami` / `help` / `clear` | Prints profile summary, lists commands, or clears log |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js `^16.0.7` (App Router, Turbopack, SSG, `next/og`) |
| **UI & Language** | React `19.2.0`, TypeScript `^5` (`strict: true`) |
| **Styling & Fonts** | Tailwind CSS `^4`, semantic CSS variables, self-hosted `next/font/google` (`Silkscreen`, `JetBrains Mono`, `Space Grotesk`) |
| **Email Relay** | Nodemailer `^7.0.11` with custom validator & sanitizer (`lib/contact-validation.ts`) |
| **Tooling** | ESLint `^9`, `eslint-config-next`, PostCSS (`@tailwindcss/postcss`) |

---

## Project Structure

```text
abdullah-ayamn-portfolio/
├── app/
│   ├── api/
│   │   ├── contact/route.ts         # Hardened POST /api/contact SMTP handler
│   │   └── terminal/route.ts        # ANSI terminal renderer endpoint for curl/CLI
│   ├── about/page.tsx               # JOURNEY.ARC route
│   ├── contact/page.tsx             # SENDMAIL.SH route
│   ├── portfolio/
│   │   ├── page.tsx                 # PROJECTS.DIR route
│   │   └── [id]/page.tsx            # INSPECTOR.EXE SSG case study route
│   ├── globals.css                  # Dual themes, bevels, cursors, scanlines, arcade scrollbars
│   ├── icon.svg                     # Pixel-art Arcade CRT favicon
│   ├── layout.tsx                   # Self-hosted fonts, metadataBase, OsProvider & OsShell
│   ├── not-found.tsx                # Retro GAME OVER (404) page
│   ├── opengraph-image.tsx          # Dynamic 1200×630 OG image
│   ├── page.tsx                     # HOME.EXE route
│   ├── robots.ts                    # SEO robots.txt generator
│   └── sitemap.ts                   # Dynamic sitemap.xml generator
├── components/
│   ├── about/AboutInteractive.tsx   # Profile spec, 8-stage quest & 16-item skills matrix
│   ├── contact/TerminalMail.tsx     # Multi-line SMTP composer & quick CLI strip
│   ├── home/HomeTerminal.tsx        # Animated navigating Home terminal
│   ├── os/
│   │   ├── OsContext.tsx            # Theme, CRT toggle & PET BYTE state/reactions
│   │   ├── OsShell.tsx              # Pinned desktop rail, window frame, taskbar & coord tray
│   │   ├── PetByte.tsx              # Docked PET BYTE mascot button & toast
│   │   └── PixelIcons.tsx           # Bespoke pixel-art SVG icons
│   └── portfolio/
│       ├── ProjectsDirectory.tsx    # Two-tier list/grid directory & CRT preview monitor
│       └── ScreenshotGallery.tsx    # Accessible image lightbox modal
├── data/
│   ├── journey.ts                   # 8 career stages
│   ├── profile.ts                   # Bio, stats, links, CV metadata, focus & principles
│   ├── projects.ts                  # CoreVera enterprise + selected freelance projects
│   ├── skills.ts                    # Categorized Front-End + extra workflow skills
│   └── types.ts                     # Shared TypeScript interfaces
├── lib/
│   ├── contact-validation.ts        # Payload validator, HTML escape, CRLF strip & rate limit
│   ├── terminal-renderer.ts         # Shared ABDULLAH_OS ASCII banner & ANSI renderer
│   └── utils.ts                     # Classname utility
├── proxy.ts                         # Next.js 16 curl/CLI User-Agent rewrite to /api/terminal
├── types/
│   └── nodemailer.d.ts              # Local ambient types for nodemailer
├── assets/images/abdullah.webp      # Optimized profile photo
├── public/
│   ├── Abdullah-Ayman-Resume.pdf    # View/Download CV asset
│   └── projects/                    # Freelance project thumbnails & screenshots
├── docs/                            # Audit report, baseline docs & redesign spec
├── .env.example                     # SMTP environment variable template
└── next.config.ts                   # Security headers & AVIF/WebP image config
```

---

## Getting Started

### Prerequisites

- **Node.js 20+** (recommended for Next.js 16)
- **npm**

### Installation & Environment

```powershell
npm install
Copy-Item .env.example .env
```

Configure `.env` with your Gmail SMTP credentials (used only by `POST /api/contact`):

```env
SENDER_EMAIL=your-sender@gmail.com
APP_PASSWORD=your-16-char-gmail-app-password
MY_EMAIL=your-destination@gmail.com
```

> **Note:** Never commit `.env` (it is ignored by `.gitignore`). `.env.example` provides the template; if you want `.env.example` tracked by git, add `!.env.example` beneath `.env*` in `.gitignore`.

### Scripts

```powershell
npm run dev                  # Start local dev server at http://localhost:3000
npm run lint                 # Run ESLint
.\node_modules\.bin\tsc.cmd --noEmit   # Run TypeScript strict type-check
npm run build                # Build optimized production bundle (SSG + API)
npm run start                # Serve the production build locally
```

---

## Maintaining & Extending Content

All site content lives in strictly typed modules under `data/`:

- **Add or edit projects:** Update [data/projects.ts](data/projects.ts) and place freelance images under `public/projects/<project-slug>/`. New entries automatically populate the Home highlights (if featured), `/portfolio` filters/list/grid, `/portfolio/[id]` static build, and `/sitemap.xml`.
- **Update skills:** Edit [data/skills.ts](data/skills.ts) (`frontend`, `ui`, `mobile`, `cloud`).
- **Update career journey:** Edit [data/journey.ts](data/journey.ts).
- **Update bio, links, or Resume:** Edit [data/profile.ts](data/profile.ts) and replace `public/Abdullah-Ayman-Resume.pdf`.

---

## Documentation

- [docs/README.md](docs/README.md) — Documentation index
- [docs/01-audit-and-review.md](docs/01-audit-and-review.md) — Full senior front-end audit (baseline issues & checklist)
- [docs/04-redesign-spec.md](docs/04-redesign-spec.md) — Finalized `ABDULLAH_OS` redesign specification

---

## Author & Contact

**Abdullah Ayman** — Front-End Engineer (Egypt, UTC+2)

- **Live Portfolio:** [abdullah-aymn-portfolio.vercel.app](https://abdullah-aymn-portfolio.vercel.app)
- **Email:** [abdullahayman40474@gmail.com](mailto:abdullahayman40474@gmail.com)
- **GitHub:** [github.com/AbdullahAymn](https://github.com/AbdullahAymn)
- **LinkedIn:** [linkedin.com/in/aabdullah-ayyman](https://www.linkedin.com/in/aabdullah-ayyman/)
- **X (Twitter):** [@Aybbekk](https://x.com/Aybbekk)
