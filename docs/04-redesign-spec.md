# Redesign Specification — `ABDULLAH_OS`

**Status:** Approved & Implemented  
**Direction:** Retro Linux / Windows 95 Workstation × Arcade Cabinet × Terminal  
**Goal:** Eliminate generic AI portfolio patterns (purple/rose gradients, blurred glass cards, WebGL particle bloat, cursor hijacks) and resolve every critical/high issue from [01-audit-and-review.md](01-audit-and-review.md).

---

## 1. Visual System & Dual Themes

Both themes use semantic CSS variables in `app/globals.css` (`:root` default + `[data-theme="win95"]` override) to eliminate light-OS contrast mismatches:

| Token | Default: **CRT Workstation Dark** | Alternate: **Win95 Classic Light** |
|---|---|---|
| `--os-desktop` | `#0a0f14` + `20px` subtle phosphor grid | `#008080` classic teal + pixel grid |
| `--os-win-bg` | `#151b23` | `#c0c0c0` |
| `--os-sunken` | `#0b0f14` | `#ffffff` (terminal stays dark `#070b0f`) |
| `--os-panel` | `#1b232e` | `#d4d0c8` |
| `--os-text` / `--os-muted` | `#e6edf3` / `#8b9bb0` | `#111111` / `#424242` |
| Titlebar Gradient | `#0c5f8a → #15996c` | `#000080 → #1084d0` |
| `--os-accent` | `#26d98c` | `#007a4d` |
| `--os-amber` | `#ffb000` | `#b45309` |
| `--os-cyan` | `#38bdf8` | `#0050a8` |
| `--os-danger` | `#ff4d5a` | `#c81e1e` |

- **`CRT: ON / OFF` Toggle:** Enables or disables a lightweight, pure-CSS `pointer-events: none` scanlines and vignette overlay. Disabled automatically under `prefers-reduced-motion: reduce`.
- **Bevels & Mechanical Press:** Hard 2px 3D pixel bevels (`.bevel-out`, `.bevel-in`); clicking `.os-btn` flips bevel orientation and shifts `translate(1px, 1px)`.

---

## 2. Typography (Self-Hosted via `next/font/google`)

- **Pixel Display (`--font-pixel`):** `Silkscreen` (`400`, `700`) — window titles, hero name, stat readouts, stage badges.
- **Mono (`--font-mono`):** `JetBrains Mono` — CLI, directory list, paths, taskbar tray, badges (`tabular-nums`).
- **Body (`--font-sans`):** `Space Grotesk` — readable bio, journey paragraphs, and project descriptions.

Replaces the unpinned external Cloudinary font and eliminates `TextPressure`'s global `.flex` CSS collision.

---

## 3. Icons, Cursors & `PET BYTE`

- **Browser Favicon (`app/icon.svg`):** `< 2 KB` 16×16 pixel-art Arcade CRT SVG (`shape-rendering="crispEdges"`), replacing the `1.35 MB` `public/Abdullah-vector.png` favicon/OG asset.
- **Dynamic OG Image (`app/opengraph-image.tsx`):** `1200×630` retro `ABDULLAH_OS` card generated via Next.js `ImageResponse`.
- **Desktop & Taskbar Icons (`components/os/PixelIcons.tsx`):** Crisp bespoke pixel-art SVGs for Home (arcade cabinet), Projects (ROM cartridge), Journey (trophy), Mail (CRT envelope), Resume (document), and `PET BYTE`.
- **Native SVG Pixel Cursors (`@media (pointer: fine)`):** Zero-JS custom pixel arrow default and amber pixel hand pointer; preserves native I-beam cursor on `input`/`textarea` and native touch behavior on mobile.
- **`PET BYTE` Companion (Clean Docked Design):**
  - Framed amber `PET BYTE` card docked at the bottom of the left desktop rail + compact amber icon button in the mobile Pocket Arcade taskbar.
  - Gentle idle float, jump + pixel heart/symbol pop on click, subtle eye glance toward pointer via direct DOM ref transform (zero React re-renders per mouse move).
  - Compact auto-dismissing `[BYTE] ...` toast covering "Know more about Abdullah" facts, funny developer jokes, live time-of-day clock greetings, fast-typing burst shock (`O_O`, cadence-only, never reads text), rapid-click dizzy achievement (`@_@`), CLI navigation reactions, and email delivery XP (`+100 XP!`).
  - Toggleable via CLI (`$ pet hide` / `$ pet wake`).

---

## 4. Routes & Feature Architecture

Every desktop icon and taskbar button maps to a real App Router route:

| Route | Window Title | Key Features |
|---|---|---|
| `/` | `HOME.EXE` | Beveled avatar (`abdullah.webp`, `priority`), `<h1>`, role badge, CTAs (`SENDMAIL`, `VIEW CV`, `↓ CV.PDF`, `PROJECTS`, `JOURNEY`), 3-stat strip, interactive navigating CLI (`cd projects`, `run journey`, `open skills`, `open cv`, `download cv`, `mail`, `pet`, `theme`, `crt`, `help`, `whoami`, `clear`) with ASCII launch animation, and quick project highlights. |
| `/portfolio` | `PROJECTS.DIR` | Two-tier directory: **4 NDA-safe CoreVera enterprise architecture highlights** (`EduVera ERP 12+ MFEs`, `EduVera LMS`, `CoreVera Mobile App`, `Shared UI Package & Azure CI/CD`) + **8 selected public freelance builds** (with explicit note about many additional private/client projects). Filters, instant search, `[LIST ⇄ GRID]` toggle, keyboard `↑/↓`, desktop docked CRT Preview Monitor, mobile inline expandable preview. |
| `/portfolio/[id]` | `INSPECTOR.EXE` | Static-generated via `generateStaticParams()`, async `params: Promise<{ id: string }>`, true HTTP `404` via `notFound()`, visible external links, enterprise module map or hero `<Image>` with `sizes`, conditional `<ScreenshotGallery />` lightbox, and `[◄ PREV]` / `[NEXT ►]` footer. |
| `/about` | `JOURNEY.ARC` | Dynamic experience calculation, static Tailwind focus/principles cards, `VIEW CV` / `DOWNLOAD CV` buttons, `#skills` hash support, **8-stage Arcade Level Select** (`LVL 01` → `LVL 08`, default `LVL 06 COREVERA ★`) with `[STAGE SELECT ⇄ FULL LOG]` toggle, and **16-item 4-category Skills & Cloud Matrix**. |
| `/contact` | `SENDMAIL.SH` | Accessible `mailto:`/`tel:` cards with `[COPY]` feedback, social links, Resume buttons, and **multi-row `<textarea rows={5}>` terminal composer** (`Enter` = newline, `Ctrl/Cmd+Enter` = transmit), live char count (`0/2000`), honeypot trap, animated 3-stage SMTP transmission log, plus a separate compact `$ >` CLI bar. |
| `*` (404) | `KERNEL_PANIC.ERR` | Retro `ERROR 0x00000404 :: SECTOR_NOT_FOUND` screen with `REBOOT HOME` and `GO BACK`. |

---

## 5. Mobile "Pocket Arcade" Layout

- Under `md` (`< 768px`), the left desktop icon rail hides so content uses full screen width.
- Fixed bottom Pocket Arcade taskbar holds crisp pixel-art tab icons (`HOME`, `PROJECTS`, `JOURNEY`, `MAIL`) plus the compact `PET BYTE` trigger.
- Menubar stays clean on narrow viewports with accessible `Theme`/`CRT` toggles.
- `/portfolio` expands selected project details inline beneath the tapped row instead of forcing a narrow split pane.

---

## 6. Security, Performance & SEO Improvements

- `app/api/contact/route.ts`: Strict TypeScript route handler, JSON parse error guard (`400`), honeypot trap, IP rate limiter (`5 / 10 min`), schema & length validation (`lib/contact-validation.ts`), HTML entity escaping, CRLF header stripping, plain-text + HTML mail body, server-side env var check (`503`), no `err.stack` leaks (`500`).
- `next.config.ts`: `images.formats: ["image/avif", "image/webp"]` and security headers (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- `.env.example`: Documents `SENDER_EMAIL`, `APP_PASSWORD`, `MY_EMAIL`.
- SEO: `metadataBase`, `app/sitemap.ts`, `app/robots.ts`, fixed `/portfolio` OG URL, consistent `@Aybbekk` handle, dynamic `/portfolio/[id]` OG/Twitter metadata.
- Legacy `.old/` archive and replaced components removed.
