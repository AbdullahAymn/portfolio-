# Current Design System Documentation

This document captures the exact visual tokens, typography, surfaces, animations, and layout shell currently implemented in the repository before the redesign.

---

## 1. Tech Stack & Configuration

| Tool / Config | File | Current Settings |
|---|---|---|
| **Next.js** | `next.config.ts` | Empty `nextConfig` (`^16.0.7`, App Router) |
| **React / TS** | `tsconfig.json` | React `19.2.0`, TypeScript `^5` (`strict: true`, `@/* -> ./*`) |
| **Tailwind CSS** | `postcss.config.mjs`, `app/globals.css` | Tailwind v4 (`@tailwindcss/postcss`, `@import "tailwindcss";`, `@import "tw-animate-css";`) |
| **UI Registry** | `components.json` | shadcn/ui (`style: "new-york"`, `baseColor: "neutral"`, `cssVariables: true`, `iconLibrary: "lucide"`, `@react-bits` registry). No `components/ui/` files exist yet. |
| **Utilities** | `lib/utils.ts` | `cn(...inputs)` via `clsx` + `tailwind-merge` |

---

## 2. Color Palette & Design Tokens

### 2.1 CSS Variables (`app/globals.css`, `:root`)
Defined in OKLCH under `:root` (dark surface palette; no separate `.dark` override block):

| Token | Value | Usage |
|---|---|---|
| `--radius` | `0.625rem` (`10px`) | Base radius (`--radius-sm/md/lg/xl` derived) |
| `--background` | `oklch(0.145 0 0)` | Page background (`body`) |
| `--foreground` | `oklch(0.985 0 0)` | Primary text & custom cursor border |
| `--card` / `--card-foreground` | `oklch(0.205 0 0)` / `oklch(0.985 0 0)` | Card semantic tokens |
| `--popover` / `--popover-foreground` | `oklch(0.205 0 0)` / `oklch(0.985 0 0)` | Popover tokens |
| `--primary` / `--primary-foreground` | `oklch(0.922 0 0)` / `oklch(0.205 0 0)` | Primary semantic tokens |
| `--secondary` / `--secondary-foreground` | `oklch(0.269 0 0)` / `oklch(0.985 0 0)` | Secondary tokens |
| `--muted` / `--muted-foreground` | `oklch(0.269 0 0)` / `oklch(0.708 0 0)` | Muted surfaces & secondary text (`404` page) |
| `--accent` / `--accent-foreground` | `oklch(0.269 0 0)` / `oklch(0.985 0 0)` | Accent tokens |
| `--destructive` | `oklch(0.704 0.191 22.216)` | Error / destructive token |
| `--border` | `oklch(1 0 0 / 10%)` | Global base border (`* { @apply border-border }`) |
| `--input` | `oklch(1 0 0 / 15%)` | Input border token |
| `--ring` | `oklch(0.556 0 0)` | Focus outline (`outline-ring/50`) |

### 2.2 Brand & Hardcoded Accent Colors Across Components
Because most components use Tailwind utility colors and hex values directly instead of CSS variables, the active visual palette consists of:

| Role | Color / Gradient | Where Used |
|---|---|---|
| **Primary Brand Emerald / Mint** | `#26a77d` | `Particles`, `Footer` link, `JourneyItem` title, `ContactForm` focus border & button hover, `Label` active badge, `InfoCard` icons |
| **Neon Timeline Green** | `#29d89a` -> `#226357`, dot core `#1e322e` | `JourneyItem` stepper bar/dot, `.journey-road-container` road line & glow |
| **Hero Gradient Accent** | `from-indigo-400 via-purple-400 to-rose-400` / `from-indigo-500 to-rose-500` | Home Hero name, `"high-performance"`, `"Skills & Expertise"` heading, `"Let's talk"` CTA (`from-indigo-500 to-purple-600`) |
| **Profile Halo & Outline** | `#7c5cdb` outline + `from-green-500 via-purple-500 to-green-500` blur | Home profile avatar |
| **PageTitle Gradient** | `from-blue-400 via-emerald-400 to-blue-500` (underline `from-emerald-300 via-blue-400 to-blue-300`) | `PageTitle` on `/about`, `/portfolio`, `/contact` |
| **Card Border Glow** | `#c0acacd3` shadow + `rgba(192,172,172,0.3–0.6)` / `rgba(255,255,255,0.2–0.8)` | `Card` (`animate-border-shine`), `IconComponents` |
| **Portfolio Background** | `bg-gradient-to-b from-black to-gray-900` | `/portfolio` and `/portfolio/[id]` wrappers |
| **Portfolio Action Pills** | `bg-blue-400/40 border-blue-200/20` (`More Details`), `bg-emerald-300/50 border-emerald-200/20` (`View Project/Demo`) | `ProjectCard`, `/portfolio/[id]` |
| **Success Modal (`Sent`)** | Emerald (`emerald-400/600/700/800`, `#d1fae5`) on `bg-white dark:bg-slate-800` | `components/contact/Sent.tsx` |
| **Tech Stack Icon Brand Colors** | React `#61DAFB`, Next.js `#FFFFFF`, JS `#F7DF1E`, CSS `#1572B6`, Tailwind `#06B6D4`, Node `#339933` | `components/IconComponents.tsx` |

---

## 3. Typography

| Font | Source | Variable / Config | Usage |
|---|---|---|---|
| **Geist** | `next/font/google` (`app/layout.tsx`) | `--font-geist-sans` (`--font-sans`) | Default body font (`subsets: ["latin"]`, `antialiased`) |
| **Geist Mono** | `next/font/google` (`app/layout.tsx`) | `--font-geist-mono` (`--font-mono`) | Mono font variable |
| **Compressa VF** | External `.woff2` (`res.cloudinary.com/.../CompressaPRO-GX.woff2`) | Inline `@font-face` in `components/TextPressure.tsx` | Navbar logo (`"ABDULLAH"`, uppercase, `minFontSize: 36`, variable `wght`/`wdth`/`ital`) |

### Heading & Text Scale Currently Used
- **Home Hero H1:** `text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight`
- **PageTitle H1:** `text-5xl sm:text-6xl font-bold tracking-tight`
- **Home Hero H2:** `text-2xl sm:text-3xl lg:text-4xl font-bold`
- **Section Headings (`Skills`, `Work Journey`):** `text-2xl sm:text-3xl` / `text-4xl font-bold`
- **Journey Item Title:** `text-2xl md:text-4xl font-bold`
- **Body Copy:** `text-base sm:text-lg leading-relaxed` (Home/PageTitle), `text-lg leading-relaxed` (About), `md:text-lg leading-8` (Journey)

---

## 4. Surfaces, Glassmorphism & Layout Shell

### 4.1 Global Shell (`app/layout.tsx`)
1. `<CustomCursor />` — Fixed `20×20px` circular ring (`z-index: 9999`, `mix-blend-mode: difference`, expands to `40×40px` on hover; hidden via `@media (hover: none)`). `body { cursor: none; }`.
2. `<ScrollToTop />` — Fixed `bottom-8 right-8 z-50` `56×56px` circular glass button with an SVG scroll-progress ring (`strokeDashoffset`), visible after `scrollY > 80`.
3. **Fixed Background Layer** (`fixed inset-0 w-full h-full -z-10 pointer-events-none`):
   - `<Particles>` WebGL canvas (`ogl`, `gl.POINTS`), `particleCount={200}`, `particleColors={["#26a77d", "#ffffff"]}`, `particleSpread={10}`, `speed={0.1}`, `particleBaseSize={100}`, `cameraDistance={20}`, `alphaParticles={false}`, `disableRotation={false}`.
4. **Main Content Column** (`relative flex flex-col min-h-screen z-10`):
   - `<NavBar />` — Sticky top (`sticky top-0 z-[9999] px-2`), rounded-2xl glass bar (`backdrop-blur-sm bg-white/20 dark:bg-black/20 border-[3px] shadow-md shadow-gray-800`).
   - `<main className="flex-1 p-[10px]">` — Page content (`10px` padding on all sides, no `max-width` container at layout level).
   - `<Footer />` — Compact single-line footer (`p-2 text-center border-t border-[#f3f3f3]/30 text-white`).

### 4.2 Card & Surface Recipes
- **Primary `Card` (`components/Card.tsx`):** `p-8 lg:p-12 border-2 rounded-2xl backdrop-blur-[4px] bg-white/10 dark:bg-black/10 my-6 shadow-sm shadow-[#c0acacd3] animate-border-shine`.
- **Portfolio Card (`ProjectCard.tsx`):** `backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-xl hover:bg-white/20`.
- **Project Details Container (`app/portfolio/[id]/page.tsx`):** `max-w-4xl mx-auto`, `backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl px-4 md:px-6 lg:px-10 py-10 shadow-2xl`.
- **About Feature Cards (`app/about/page.tsx`):** `p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10`.
- **Nav Pills (`Header.tsx`):** Multi-layered `rounded-full` / `rounded-xl` glass with 3D `perspective(1000px) rotateX(5deg) translateZ(10px)` active state, blue/purple box-shadow glow, shine sweep, and white dot indicator.
- **Custom Scrollbar (`app/globals.css`):** `6px` wide, `transparent` track, `oklch(0.35 0 0)` thumb (`oklch(0.5 0 0)` on hover), `scrollbar-width: thin` for Firefox.

---

## 5. Animations & Interactive Motion Inventory

| Name / Location | Type | Behavior |
|---|---|---|
| `animate-border-shine` (`globals.css`) | CSS `@keyframes borderShine` (4s infinite) | Cycles border color & box-shadow glow on `Card` and `IconComponents` |
| `animate-light-sweep` (`globals.css`) | CSS `@keyframes lightSweep` (3s infinite) | Horizontal gradient sweep across `IconComponents` and `About` experience badge |
| `animate-gradient` (`globals.css`) | CSS `@keyframes gradient` (3s infinite) | Shifts `background-position` on Hero `"Abdullah Ayman"` gradient text |
| `animate-pulse-delay` (`globals.css`) | CSS `@keyframes pulse-delay` (2s infinite, 0.3s delay) | Ambient orb pulse on `404` page |
| `animate-shimmer` / `animate-stripe` (`globals.css`) | CSS `@keyframes` | Defined in `globals.css` (currently unused in components) |
| `popupin`, `checkpulse`, `circlegrow`, `checkmark` (`Sent.tsx`) | Styled-JSX global `@keyframes` | Entrance & SVG checkmark animations for Contact success modal |
| `WorkJourney` + `JourneyItem` | Scroll-linked JS 3D transforms | Alternating left/right layout on `width >= 750px` (`nth-child(odd)` `row-reverse`), central neon vertical road (`::before`) & perspective grid (`::after`), dynamic `perspective / translateZ / translateY / rotateX / scale / opacity` based on scroll distance |
| `TextPressure` | RAF JS font variation | Tracks cursor proximity per character to vary `wght` (`100–900`) and `ital` (`0–1`) |
| `Particles` | WebGL `ogl` shader + RAF | Per-particle sinusoidal 3D drift (`uTime`) + slow mesh rotation + `gl_FragColor` shimmer |
| `CustomCursor` | Mousemove JS ring | Follows pointer `(clientX, clientY)` and doubles size (`20px -> 40px`) over interactive elements |
