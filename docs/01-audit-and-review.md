# Full App Audit & Senior Front-End Review

**Project:** `abdullah-ayamn-portfolio`  
**Stack:** Next.js `^16.0.7` (App Router), React `19.2.0`, TypeScript `^5`, Tailwind CSS `^4`, `ogl`, `nodemailer`, `lucide-react`, `react-icons`  
**Scope:** Full static audit of `app/`, `components/`, `interfaces/`, `lib/`, `public/`, `assets/`, `next.config.ts`, `package.json`, `.gitignore`, and git tracking status of `.env`.

---

## Executive Summary

The portfolio has solid visual ambition (WebGL particles, glassmorphism cards, 3D scroll timeline, variable-font header) and clean content separation (`app/portfolio/portfolio.json`), but suffers from several **critical architectural, CSS, security, and performance defects** that should be addressed during the redesign:

| Category | Critical / High Issues | Medium / Low Issues |
|---|---|---|
| **Security & API** | Unsanitized HTML injection in email template, stack trace leakage in `POST /api/contact`, no rate limiting / bot protection, missing HTTP security headers | Missing server-side input validation & length caps, plain `http://` link, unpinned external font URL, missing `.env.example` |
| **Performance** | Unthrottled 60fps layout-thrashing RAF loop in navbar (`TextPressure`), `useState` mousemove re-renders + `getComputedStyle` in `CustomCursor`, unthrottled scroll state in `WorkJourney` & `ScrollToTop`, unoptimized `1.35 MB` PNG icon/OG image | Continuous WebGL `Particles` on all routes with broken hover & no reduced-motion/hidden-tab pause, missing `sizes` on `next/image`, 18+ concurrent infinite CSS animations in `IconComponents` |
| **Design, CSS & A11y** | Global `.flex { justify-content: space-between }` collision injected by `TextPressure`, broken Tailwind v4 dynamic classes on `/about`, dark/light theme token mismatch causing unreadable text in light OS mode, `cursor: none` breaking UX/a11y | Clickable `<section>` instead of `<a>`/`<button>` in `InfoCard`, multiple `<h1>`s per page, navbar `z-[9999]` overlapping modal `z-50`, missing `placeholder=" "` for floating labels, non-responsive mobile project CTA |
| **Next.js, TS & SEO** | Missing `notFound()` in `/portfolio/[id]` (returns 200), wrong `params` type (not `Promise`), incomplete copy (`"Basically."`) | Missing `metadataBase`, `sitemap.ts`, `robots.ts`, `generateStaticParams`, wrong OG URL (`/projects` vs `/portfolio`), legacy `.old/` folder in repo |

---

## 1. Security & Privacy Findings

### 1.1 [HIGH] HTML / Email Header Injection in Contact API
- **Where:** `app/api/contact/route.js` (lines 22–47)
- **Issue:** User-controlled `name`, `email`, and `message` from `await req.json()` are interpolated directly into an HTML email body (`<p><strong>Name:</strong> ${name}</p>`, `${email}`, `${message}`) and `subject: \`New Message From ${name}\`` without HTML escaping or CRLF stripping.
- **Impact:** An attacker can inject arbitrary HTML/CSS (e.g., spoofed buttons, phishing links, tracking pixels) into emails delivered to `MY_EMAIL`, or attempt header injection via `name` / `replyTo`.
- **Fix:** Escape `& < > " '` before rendering into HTML (or send plain text / use a safe template helper), strip `\r`/`\n` from `name` and `email`, and validate `email` strictly.

### 1.2 [HIGH] Stack Trace & Internal Error Exposure
- **Where:** `app/api/contact/route.js` (lines 52–56)
- **Issue:** `catch (err)` returns `{ success: false, error: err.message, stack: err.stack }` with HTTP `500`.
- **Impact:** Exposes server filesystem paths, dependency versions, and SMTP/Nodemailer internal error details to any caller.
- **Fix:** Log the error server-side (`console.error`) and return a generic `{ success: false, error: "Failed to send message" }` JSON response.

### 1.3 [HIGH] No Rate Limiting, Bot Protection, or Payload Validation
- **Where:** `app/api/contact/route.js` (lines 3–13)
- **Issue:**
  - Only checks `if (!name || !email || !message)`. Accepts non-string values (objects/arrays), invalid email formats, and unbounded message sizes.
  - Malformed JSON in `req.json()` falls into the `500` catch block instead of returning `400`.
  - No rate limiting, honeypot, Turnstile/CAPTCHA, or origin validation — leaving the Gmail SMTP credentials vulnerable to spam/quota exhaustion.
- **Fix:** Validate with `zod` (type checks, email regex, trim, max lengths e.g. name ≤ 100, email ≤ 254, message ≤ 5000), add rate limiting (e.g., Upstash Redis / IP window) and bot protection (honeypot + Turnstile), and catch JSON parse errors with `400`.

### 1.4 [MEDIUM] Missing HTTP Security Headers
- **Where:** `next.config.ts` (lines 1–7)
- **Issue:** `next.config.ts` is empty. No `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, or `X-Frame-Options` / `frame-ancestors` headers are configured.
- **Fix:** Configure security headers via `async headers()` in `next.config.ts` or `proxy.ts`/`middleware.ts`.

### 1.5 [MEDIUM] Unpinned Third-Party Font & Plain HTTP External Link
- **Where:**
  - `components/TextPressure.tsx` (line 25): loads `https://res.cloudinary.com/dr6lvwubh/raw/upload/v1529908256/CompressaPRO-GX.woff2`.
  - `app/portfolio/portfolio.json` (line 54): `"link": "http://mitrafarm.com/"` uses unencrypted `http://`.
- **Impact:** Dependency on an uncontrolled third-party Cloudinary account (availability + supply-chain/CSP friction) and mixed/insecure external navigation.
- **Fix:** Self-host fonts via `next/font/local` or `next/font/google`, and upgrade `http://mitrafarm.com/` to `https://` (or verify/omit if discontinued).

### 1.6 [LOW / INFO] Environment Variables & PII Exposure
- **Positive:** `.env` is listed in `.gitignore` (lines 13, 36) and `git ls-files .env` / git history show it has **not** been committed.
- **Gaps:**
  - No `.env.example` documenting `SENDER_EMAIL`, `APP_PASSWORD`, and `MY_EMAIL`.
  - `app/api/contact/route.js` does not validate env vars at startup/request time before calling `nodemailer.createTransport`.
  - `components/contact/ContactForm.tsx` (lines 88–99) hardcodes personal email (`abdullahayman40474@gmail.com`) and phone (`+201015737609`) in a `"use client"` bundle, making them trivially scrapable.

---

## 2. Performance & Rendering Findings

### 2.1 [HIGH] Unthrottled 60fps Layout-Thrashing Loop in Navbar (`TextPressure`)
- **Where:** `components/TextPressure.tsx` (lines 115–156), mounted globally in `components/layout/Header.tsx` (lines 64–76)
- **Issue:** Runs an infinite `requestAnimationFrame` loop on every page. Every frame—even when idle—it calls `titleRef.current.getBoundingClientRect()` and `span.getBoundingClientRect()` for every character in `"Abdullah"` (forcing layout reads) and mutates `span.style.opacity` and `fontVariationSettings`.
- **Additional issue:** Line 69 registers `window.addEventListener('touchmove', ..., { passive: false })`, which blocks browser scroll compositing optimizations on mobile.
- **Fix:** Replace with CSS variable-font hover transitions, static SVG wordmark, or `IntersectionObserver` + pointer-active-only RAF with cached bounding boxes.

### 2.2 [HIGH] `CustomCursor` Causes Continuous React Re-renders & Synchronous Style Recalculation
- **Where:** `components/CustomCursor.tsx` (lines 6–45)
- **Issue:**
  - Calls `setPosition({ x: e.clientX, y: e.clientY })` on every `mousemove` event, triggering a React render on every pixel moved.
  - Calls `window.getComputedStyle(target).cursor === "pointer"` on every `mousemove`, forcing style recalculation.
  - Positions element via `left` / `top` CSS properties (triggering layout/paint) instead of GPU-composited `transform: translate3d(...)`.
  - Listener runs even on touch/coarse-pointer devices (only hidden visually via `@media (hover: none)` in `globals.css`).
- **Fix:** Remove custom cursor in the redesign (preferred for UX/perf) or use a ref + `requestAnimationFrame` + `transform: translate3d()` + `window.matchMedia('(pointer: fine)').matches` + simple `target.closest('a, button, [role="button"]')`.

### 2.3 [HIGH] Unthrottled Scroll State Re-renders in `WorkJourney`, `JourneyItem`, and `ScrollToTop`
- **Where:** `app/about/WorkJourney.tsx` (lines 54–103), `components/JourneyItem.tsx` (lines 25–75), `components/ScrollToTop.tsx` (lines 10–34)
- **Issue:**
  - `WorkJourney` calls `setIsScrolling(true)` and `setScrollProgress(progress)` synchronously on every `scroll` event, re-rendering `WorkJourney` and all 8 `JourneyItem`s on every scroll tick, reading `offsetTop`/`offsetHeight` repeatedly.
  - `JourneyItem` reads `window.innerWidth < 1024` inside `useEffect` on every `scrollProgress` update and mutates inline `transform` + `transition` strings.
  - `ScrollToTop` also runs `setScrollProgress` on every scroll event and calculates `document.documentElement.scrollHeight` on every tick.
- **Fix:** Use CSS Scroll-Driven Animations (`animation-timeline: view()` / `scroll()`), `IntersectionObserver`, or `requestAnimationFrame`-throttled updates mutating CSS custom properties (`--scroll-progress`) instead of React state.

### 2.4 [HIGH] Oversized / Unoptimized Images
- **Where:** `public/` and `assets/`
- **Observed file sizes:**
  - `public/Abdullah-vector.png`: **1,351.97 KB (~1.35 MB)** — referenced as both browser favicon and `og:image`/`twitter:image` (`app/layout.tsx:37–63`, `about/page.tsx:26`, `contact/page.tsx:22`, `portfolio/page.tsx:25`).
  - `assets/images/abdullah.webp`: **447.64 KB** — rendered at `240×240` in `app/page.tsx` (lines 17–24) with `loading="eager"` instead of `priority` / sized asset.
  - `public/projects/hurghada/hurghada-thumb.webp` (263 KB), `hurghada-1.jpg` (252 KB), `mitra-camel-2.webp` (215 KB), `hurghada-2.jpg` (208 KB), etc.
- **Code issues:**
  - `components/portfolio/ProjectCard.tsx` (lines 14–21) uses `<Image width={1200} height={600} ... className="w-full h-48" />` without `sizes`, causing oversized responsive downloads.
  - `app/portfolio/[id]/page.tsx` (lines 58–64, 89–98) lacks `sizes` on both the hero thumbnail and screenshot grid.
  - `next.config.ts` has no `images: { formats: ["image/avif", "image/webp"] }`.
- **Fix:** Generate a small `<50 KB` favicon (`icon.png` / `favicon.ico`) and a compressed `1200×630` `<200 KB` `og-image.png`/`webp`; resize `abdullah.webp` to `~480×480` (`<50 KB`); add accurate `sizes` props on all `<Image>` instances.

### 2.5 [MEDIUM] Global WebGL `Particles` Background Overhead & Broken Hover
- **Where:** `app/layout.tsx` (lines 84–95), `components/Particles/Particles.tsx` (lines 120–254)
- **Issues:**
  1. `moveParticlesOnHover={true}` is enabled in `RootLayout`, **but** the wrapper div has `pointer-events-none` and `-z-10`, while `Particles.tsx:149` binds `mousemove` to `container`. As a result, `handleMouseMove` never fires — hover interaction is dead code.
  2. Runs `requestAnimationFrame` continuously on every route, even when the tab is backgrounded (`document.hidden`) or when the user enables `prefers-reduced-motion: reduce`.
  3. Cleanup (`Particles.tsx:232–241`) removes the `<canvas>` but never releases the WebGL context (`WEBGL_lose_context`), risking context exhaustion across remounts/HMR.
  4. `useEffect` dependency array disables `react-hooks/exhaustive-deps` and excludes `particleColors` (which is passed as a new array literal `["#26a77d", "#ffffff"]` in `RootLayout`).
- **Fix:** Respect `prefers-reduced-motion`, pause loop when `document.hidden`, use `window` listener if hover is wanted (or disable hover), dispose WebGL context on unmount, and consider lighter CSS/canvas alternatives or lazy-loading (`dynamic(..., { ssr: false })`).

### 2.6 [MEDIUM] Heavy Concurrent CSS Animations & Backdrop Blurs
- **Where:** `components/IconComponents.tsx` (lines 38–69), `components/Card.tsx` (lines 12–16), `components/layout/Header.tsx`
- **Issue:**
  - `IconComponents` runs 6 `animate-pulse` + 6 `animate-border-shine` (animating `box-shadow`!) + 6 `animate-light-sweep` + 6 `blur-xl` layers simultaneously.
  - `Card` uses `animate-border-shine` which animates `box-shadow` continuously on every `Card` on the page.
  - `Header` stacks 3–5 `backdrop-blur-lg` / `backdrop-blur-xl` layers inside each link and social button.
- **Fix:** Avoid animating `box-shadow` infinitely (prefer static subtle borders or hover-only transform/opacity), and keep `backdrop-filter` to a single container layer.

### 2.7 [LOW] Dependency & Asset Bloat
- `package.json` includes `class-variance-authority` and `tw-animate-css` (imported in `app/globals.css`), neither of which is actively used in components.
- Mixed icon packages (`lucide-react` + `react-icons`).
- Legacy `.old/` directory (~27 files including old Pages Router code, `package-lock.json`, FontAwesome webfonts, PNG screenshots) remains inside the repository.

---

## 3. Design, CSS, UI/UX & Accessibility Findings

### 3.1 [CRITICAL] Global `.flex` Class Collision in `TextPressure.tsx`
- **Where:** `components/TextPressure.tsx` (lines 170–200, specifically lines 177–180)
- **Code:**
  ```css
  .flex {
    display: flex;
    justify-content: space-between;
  }
  ```
- **Issue:** `TextPressure` is rendered in `Header.tsx` on every page and injects an unscoped `<style>` tag defining `.flex { display: flex; justify-content: space-between; }`. Because `<style>` appears later / has higher cascade priority than Tailwind's `@layer utilities`, **every `className="flex ..."` across the entire application gets `justify-content: space-between` forced onto it**!
- **Evidence in codebase:** Nearly every component in the repo has workaround `!justify-center`, `!justify-start`, or `!justify-end` overrides (`app/page.tsx:85`, `Hire.tsx:5`, `IconComponents.tsx:31`, `about/page.tsx:161`, `JourneyItem.tsx:104`, `ProjectCard.tsx:26,29,44`, `ContactForm.tsx:102,201`, `InfoCard.tsx:13`, `Sent.tsx:37`, `[id]/page.tsx:40,76`).
- **Fix:** Delete that `.flex` rule (or scope it under `.text-pressure-flex`) and remove all `!justify-*` hacks.

### 3.2 [HIGH] Broken Dynamic Tailwind v4 Classes on `/about`
- **Where:** `app/about/page.tsx` (lines 49–61, 152, 163)
- **Code:** `hover:border-${card.borderColor}-500/40` and `text-${card.bulletColor}`
- **Issue:** Tailwind v4 only compiles static class tokens found in source files. Interpolated strings are purged/never generated, so the hover border and bullet colors on the `"What I Focus On"` and `"How I Work"` cards silently do nothing.
- **Fix:** Store complete class strings in the data object (e.g., `hoverBorderClass: "hover:border-indigo-500/40"`).

### 3.3 [HIGH] Broken Dark/Light Theme Strategy & Contrast Failures
- **Where:** `app/globals.css` (lines 86–119) vs component classes across `app/page.tsx`, `app/about/page.tsx`, `components/Hire.tsx`, `components/contact/ContactForm.tsx`, `components/contact/Sent.tsx`
- **Issue:**
  - `:root` sets a dark background (`oklch(0.145 0 0)`) and light foreground (`oklch(0.985 0 0)`) unconditionally, with no `.light`/`.dark` theme switcher.
  - However, components use `text-gray-700 dark:text-gray-300` (`app/page.tsx:48`), `text-gray-600 dark:text-gray-300` (`app/page.tsx:56`), `text-gray-900 dark:text-white` (`Hire.tsx:31`), `text-gray-900 dark:text-gray-200` (`ContactForm.tsx:153`), `bg-white/50 ... text-gray-700` (`app/page.tsx:102-105`), `bg-white/30 ... text-gray-800` (`about/page.tsx:73`), `bg-white dark:bg-slate-800` (`Sent.tsx:53`).
  - **Result:** For users whose OS is in **Light Mode** (`prefers-color-scheme: light`), the page background stays dark (`oklch(0.145 0 0)`), while `dark:*` classes do **not** activate — producing dark gray text (`text-gray-700` / `text-gray-900`) on a near-black background (severe contrast failure) and jarring white cards.
- **Fix:** Pick one deliberate approach in the redesign: either commit to a dark-only design system using semantic tokens (`text-foreground`, `text-muted-foreground`, `bg-card`), or properly define light `:root` + `.dark` tokens with `next-themes`.

### 3.4 [HIGH] Background Inconsistency on Portfolio Routes
- **Where:** `app/portfolio/page.tsx` (line 45), `app/portfolio/[id]/page.tsx` (line 33)
- **Issue:** Both pages wrap content in `bg-gradient-to-b from-black to-gray-900`, which paints an opaque gradient over the fixed WebGL `Particles` background in `RootLayout`, unlike `/`, `/about`, and `/contact` where particles are visible.

### 3.5 [HIGH] Custom Cursor UX & Accessibility Issues
- **Where:** `app/globals.css` (lines 51–84), `components/CustomCursor.tsx`
- **Issue:** `body { cursor: none; }` hides the native cursor on desktop even over text inputs, textareas, links, PDF embeds, and before the mouse moves (renders at `0,0` top-left on initial load and lingers at the last coordinate when leaving the window). Users lose I-beam text-selection feedback and native pointer affordances.

### 3.6 [MEDIUM] Navbar Semantics, Z-Index, Hydration & Visual Bugs
- **Where:** `components/layout/Header.tsx`
- **Issues:**
  - **Z-index collision:** `<header>` uses `z-[9999]` (line 59), which ties `.custom-cursor` (`z-index: 9999`) and sits *above* `Sent` modal (`z-50`).
  - **Multiple `<h1>` tags:** `TextPressure` renders `<h1>` inside `<Link href="/">` inside `<nav>` (line 63, `TextPressure.tsx:202`), breaking heading hierarchy on every page.
  - **Hydration / SSR flash:** `isMobileView` starts `false` in `useState` (line 38), hiding the mobile hamburger button until client `useEffect` runs, even though it already has `md:hidden`.
  - **Missing ARIA:** Mobile toggle button lacks `aria-expanded` and `aria-controls`.
  - **Clipped active dot:** Active link indicator dot (`-bottom-[14px]`, line 166) sits inside `<Link className="... overflow-hidden">` (line 89), clipping the bottom half of the dot.

### 3.7 [MEDIUM] Contact Form UX, Validation & A11y Bugs
- **Where:** `components/contact/ContactForm.tsx`, `components/contact/InfoCard.tsx`, `components/contact/Label.tsx`, `components/contact/Sent.tsx`
- **Issues:**
  - **Invalid Tailwind classes in `InfoCard.tsx`:** `text-14 md:text-48` (line 15) are not valid Tailwind classes.
  - **Inaccessible clickable `<section>`:** `InfoCard.tsx` uses `<section onClick={...}>` for email and phone links instead of `<a href="mailto:...">` / `<a href="tel:...">`, making them unreachable via keyboard `Tab` and invisible to screen readers as links. Also `window.open("mailto:...", "_blank")` opens an unnecessary blank tab in several browsers.
  - **Broken floating label selectors:** `Label.tsx` uses `peer-placeholder-shown:*` classes, but `#name` and `#email` inputs (`ContactForm.tsx:148, 164`) omit `placeholder=" "`.
  - **Unstyled / non-ARIA errors & native tooltip conflict:** `<p>{errors.name}</p>` has no red styling or `role="alert"`, and `required` attributes cause browser tooltips to intercept before custom `validate()`.
  - **Missing `Content-Type` header & hanging loading state:** `fetch("/api/contact", { method: "POST", body: JSON.stringify(...) })` lacks `Content-Type: application/json`, `try/catch`, and `res.ok` check; errors call `alert("Something went wrong!")`.
  - **Modal a11y & legacy CSS:** `Sent.tsx` keeps `role="dialog" aria-modal="true"` in the DOM even when closed (`isOpened=false`) without `aria-hidden`, lacks focus management/trapping, and uses `<style jsx global>` + CSS animation of SVG `r` attribute (`circlegrow`), which fails in Firefox/Safari.

### 3.8 [MEDIUM] Mobile & Detail Page UX Gaps
- **Where:** `components/portfolio/ProjectCard.tsx`, `app/portfolio/[id]/page.tsx`, `app/about/WorkJourney.tsx`, `components/JourneyItem.tsx`
- **Issues:**
  - **Hover-only label on external CTA:** `ProjectCard.tsx` (lines 40–53) and `[id]/page.tsx` (lines 41–53) render the `"View Project"` / `"View Demo"` button as an icon-only `w-10 h-10` circle (`overflow-hidden`) that only reveals text on desktop `:hover`, leaving touch users with an unlabeled diagonal arrow and no `aria-label`.
  - **Unconditional empty section:** `app/portfolio/[id]/page.tsx` (line 87) renders `<h2>Screenshots</h2>` even when `project.screenshots` is empty (e.g., `bio-geniuses`).
  - **Missing Back navigation & Status badge:** Project detail page has no link back to `/portfolio`, and `project.status` (`Completed` / `Discontinued`) in `portfolio.json` is never shown.
  - **Multiple `<h1>` tags on `/about`:** `PageTitle` (`<h1>`), `WorkJourney` (`<h1>`), and all 8 `JourneyItem`s (`<h1>`) produce 10+ `<h1>` elements on `/about`.
  - **Incomplete copy:** `app/about/WorkJourney.tsx` line 30 ends abruptly: `"...and monitors real-time locations. Basically."`

---

## 4. Next.js, TypeScript, SEO & Code Quality Findings

### 4.1 [HIGH] `/portfolio/[id]` Does Not Return HTTP 404 or Generate Static Params
- **Where:** `app/portfolio/[id]/page.tsx` (lines 6–30)
- **Issues:**
  - Type annotation uses `params: { id: string }` instead of `params: Promise<{ id: string }>` (Next.js 15/16 async params).
  - When `!project`, returns `<div>Project not found</div>` with HTTP `200` instead of calling `notFound()` from `next/navigation`.
  - Missing `generateStaticParams()` — all 8 projects are known at build time from `portfolio.json` and can be statically generated.

### 4.2 [MEDIUM] Static Build-Time Date Freezing
- **Where:** `app/about/page.tsx` (`calculateExperience()`, lines 66–70), `components/layout/Footer.tsx` (`currentYear`, line 2)
- **Issue:** Both run in static Server Components, so the calculated years of experience and copyright year freeze at the last build timestamp until redeployed.

### 4.3 [MEDIUM] SEO & Metadata Gaps
- **Where:** `app/layout.tsx`, `app/portfolio/page.tsx`, `app/portfolio/[id]/page.tsx`
- **Issues:**
  - Missing `metadataBase: new URL("https://abdullah-aymn-portfolio.vercel.app")` in `app/layout.tsx`.
  - `app/portfolio/page.tsx:22` sets `openGraph.url` to `.../projects` instead of `.../portfolio`.
  - `app/layout.tsx:62` sets `twitter.creator: "@abdullahayman"`, inconsistent with `https://x.com/Aybbekk` in `Header.tsx:33`.
  - `app/portfolio/[id]/page.tsx` `generateMetadata` omits `openGraph` and `twitter` metadata (including project `thumbnail`).
  - No `app/sitemap.ts` or `app/robots.ts` files.

### 4.4 [LOW] Lint / Code Hygiene Issues Observed
- `app/not-found.tsx:39`: Unescaped apostrophe `you're` in JSX (triggers `react/no-unescaped-entities`).
- `app/portfolio/page.tsx:37`: Component exported as lowercase `function page()`.
- `app/api/contact/route.js`: Plain `.js` file instead of `.ts` (`NextRequest` / `NextResponse`).
- `components/Particles/Particles.tsx:242`: Suppresses `react-hooks/exhaustive-deps`.

---

## 5. Redesign Action Checklist

1. **Remove global CSS hazards first:** Eliminate `TextPressure`'s `.flex` rule and all `!justify-*` overrides; standardize on a single coherent dark-mode (or CSS-variable-driven dual-theme) token system in `globals.css`.
2. **Harden `POST /api/contact`:** Move to `route.ts`, validate & sanitize inputs (`zod` + HTML escaping), remove `stack` from error responses, add rate limiting + bot protection, and add `try/catch` + `res.ok` handling in `ContactForm`.
3. **Fix semantics & a11y:** One `<h1>` per page, semantic `<a href="mailto:">` / `<a href="tel:">` in contact info, accessible modal with focus management, visible labels on project external links, remove `body { cursor: none }`.
4. **Optimize performance & assets:** Replace the `1.35 MB` PNG icon/OG image and `448 KB` avatar with properly sized assets, add `sizes` to `<Image>`, replace continuous JS RAF loops (`TextPressure`, `CustomCursor`, scroll state) with CSS transitions / `IntersectionObserver` / scroll-timeline, and guard `Particles` with `prefers-reduced-motion` + visibility pause + proper WebGL cleanup.
5. **Clean up Next.js & SEO:** Add `metadataBase`, `sitemap.ts`, `robots.ts`, `generateStaticParams` + `notFound()` in `/portfolio/[id]`, `next.config.ts` security headers, `.env.example`, and remove `.old/` (already preserved in git history).
