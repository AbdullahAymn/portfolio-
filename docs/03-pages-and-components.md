# Pages, Routes, Components & Content Reference

Complete inventory of every route, API endpoint, component, copy block, dataset, and asset in the current application, to preserve all business content during the full redesign.

---

## 1. Route & Sitemap Inventory

| Route | File | Rendering | Purpose |
|---|---|---|---|
| `/` | `app/page.tsx` | Server Component (static) | Home page: Hero + Avatar + CTAs, Skills grid, Contact section |
| `/about` | `app/about/page.tsx` | Server Component + Client `WorkJourney` | About page: Tech icons, dynamic experience badge, bio, 2 focus cards, CTAs, 3D Work Journey timeline |
| `/portfolio` | `app/portfolio/page.tsx` | Server Component (static) | Portfolio grid displaying all 8 projects from `portfolio.json` |
| `/portfolio/[id]` | `app/portfolio/[id]/page.tsx` | Async Server Component (dynamic) | Case study / details page for a single project |
| `/contact` | `app/contact/page.tsx` | Server Component + Client `ContactForm` | Dedicated Contact page |
| `*` (404) | `app/not-found.tsx` | Client Component | Custom glassmorphic 404 Not Found page |
| `POST /api/contact` | `app/api/contact/route.js` | Route Handler | Sends contact form email via Nodemailer (Gmail SMTP) |

**Navigation Links (`LINKS` in `components/layout/Header.tsx`):**
- Home (`/`)
- About (`/about`)
- *(Commented out: Services `/services`)*
- Portfolio (`/portfolio`)
- Contact (`/contact`)

**Social Links (`SOCIAL_LINKS` in `components/layout/Header.tsx`):**
- GitHub: `https://github.com/AbdullahAymn`
- LinkedIn: `https://www.linkedin.com/in/aabdullah-ayyman/`
- Facebook: `https://www.facebook.com/Abdullah.Ayman.Yehya`
- X (Twitter): `https://x.com/Aybbekk`

---

## 2. Page-by-Page Breakdown & Exact Content

### 2.1 Root Layout (`app/layout.tsx`)
- **Metadata:**
  - Title: `"Abdullah Ayman - Web Developer Portfolio"`
  - Description: `"Professional web developer portfolio showcasing innovative web solutions, modern technologies, and creative digital experiences. Explore my projects, skills, and expertise in web development."`
  - Keywords: `["web developer", "portfolio", "Abdullah Ayman", "web development", "frontend developer", "full stack developer", "React", "Next.js"]`
  - Author/Creator: `"Abdullah Ayman"`
  - Icon / OG Image / Twitter Image: `"/Abdullah-vector.png"`
  - OpenGraph URL: `"https://abdullah-aymn-portfolio.vercel.app"`, Site Name: `"Abdullah Ayman Portfolio"`, Locale: `"en_US"`, Type: `"website"`
  - Twitter: `summary_large_image`, creator `"@abdullahayman"`
  - Robots: `index: true, follow: true`
- **Footer (`components/layout/Footer.tsx`):**
  - Copy: `All rights reserved Abdullah Ayman © {currentYear}` (links to LinkedIn `https://www.linkedin.com/in/aabdullah-ayyman/`).

### 2.2 Home Page (`app/page.tsx`)
Inherits Root Layout metadata. Contains 3 vertical sections (`space-y-6`):
1. **Hero Section (`<Card>`):**
   - **Avatar:** `assets/images/abdullah.webp` (`240×240`, rounded-full with radial mask & gradient halo).
   - **Badge:** `React • Next.js • Front‑End Developer`
   - **H1:** `Hi, I'm Abdullah Ayman`
   - **H2:** `I build high‑performance web apps that scale.`
   - **Bio:** `Front‑End Developer specialized in React and Next.js. I turn complex ideas into clean, fast, and SEO‑friendly interfaces — used in startups, enterprise dashboards and freelance projects.`
   - **CTAs (`<Hire />`):**
     - `Let's talk` -> `/contact`
     - `View CV` -> `/Abdullah-Ayman-Resume.pdf` (opens in new tab)
     - `Download CV` -> `/Abdullah-Ayman-Resume.pdf` (`download` attribute)
2. **Skills & Expertise (`<Card>`):**
   - **Heading:** `Skills & Expertise` — `Technologies and practices I specialize in`
   - **12 Skill Pills (1 / 3 / 4 col grid):**
     1. `React & Next.js`
     2. `TypeScript & JavaScript`
     3. `State Management`
     4. `Micro Frontends`
     5. `Performance & Lazy Loading`
     6. `SEO‑Friendly Apps`
     7. `Auth & Secure State`
     8. `Clean Architecture`
     9. `Responsive & Mobile-first Design`
     10. `UI/UX Best Practices`
     11. `Tailwind CSS & Styled Components`
     12. `Internationalization (i18n)`
3. **Contact Section (`<ContactForm />`):** Embedded directly at the bottom of Home.

### 2.3 About Page (`app/about/page.tsx` & `app/about/WorkJourney.tsx`)
- **Metadata:**
  - Title: `"About Me | Abdullah Ayman"`
  - Description: `"Learn more about Abdullah Ayman, a Front-End Developer specialized in React & Next.js. I build fast, scalable, and SEO-focused web apps for startups and businesses."`
  - OG URL: `"https://abdullah-aymn-portfolio.vercel.app/about"`, type `"profile"`
- **Header (`<PageTitle>`):** Title `"About Me"`, Desc `"Curious about who I am? Let’s get to know me better!"`
- **2-Column Layout (`1:2` on `lg`):**
  - **Left (sticky on `lg`):** `<IconComponents />` — 6 animated tech tiles (React, Next.js, JavaScript, CSS, Tailwind, Node.js).
  - **Right:**
    - **Experience Badge:** Calculated from `2023` in `0.5`-year increments (`+{experienceNum} years experience`).
    - **Heading:** `I don't just write code — I build scalable digital experiences.`
    - **Paragraphs:**
      - *"I'm a Front-End Web Developer specialized in React.js and Next.js, with hands‑on experience building real‑world applications for companies and freelance clients. I've worked on projects of different sizes and across multiple fields — from dashboards and SaaS platforms to e‑commerce and internal enterprise systems."*
      - *"My main focus is writing clean, maintainable code and designing front‑end architectures that scale as products grow. I care deeply about performance, user experience, SEO, and long‑term project stability."*
    - **Feature Cards:**
      - **What I Focus On:**
        - `High‑performance React & Next.js apps`
        - `Clean Architecture & scalable codebases`
        - `Component-based & modular systems`
        - `SEO‑friendly front‑end structures`
      - **How I Work:**
        - `Understand business goals before writing code`
        - `Write reusable, production‑ready components`
        - `Focus on performance and user experience`
        - `Deliver clean, documented, and maintainable code`
    - **`<Hire />` CTAs**
- **Work Journey Timeline (`WorkJourney.tsx`, 8 Milestones):**
  1. **A Curious Student Phase:** *"Started my journey with a strong foundation in computer science and self-learning. I was always fascinated by how things work behind the scenes, which pushed me to explore web technologies and problem-solving early on."*
  2. **Freelancing & Real-World Practice:** *"Jumped into freelancing and built multiple real-world projects — company portfolios, educational platforms, and custom websites. Learned how to deal with real clients, real deadlines."*
  3. **ProTech – Real Team, Real Systems:** *"Worked with ProTech, a group of passionate freelancers, building large-scale systems. Developed an office management system for a company with field agents, handling tracking, collections, and coordination between admins, accountants, and agents."*
  4. **Smart Security Systems:** *"Contributed to a security management system that tracks employees on a live map, controls access zones, registers attendance, and monitors real-time locations. Basically."* *(Note: unfinished sentence in current source)*
  5. **Sharakat – Niche Platforms at Scale:** *"Worked with Sharakat company on specialized platforms — including a full ecosystem for camel products, hospitals, racing news, events, and conferences. Also built similar management systems for farms with structured workflows and dashboards."*
  6. **CoreVera – Building an Education ERP System:** *"Currently working with CoreVera to build a full-scale ERP system for school management in Saudi Arabia. The system covers complete student management, branch operations, financial administration, student registration, tuition tracking, payments, academic notes, and detailed reporting. I contribute to building scalable, high-performance, and flexible user interfaces that support large numbers of users efficiently."*
  7. **How I Work Today:** *"Now I focus on writing clean, scalable code and building smooth, user-focused experiences. Obsessed with performance, architecture, and tiny details that most people won't notice — but feel."*
  8. **Looking Ahead:** *"I'm not just building websites — I'm building systems, experiences, and products that actually matter. And honestly? I'm just getting started 🚀"*

### 2.4 Portfolio Listing (`app/portfolio/page.tsx`)
- **Metadata:**
  - Title: `"Projects | Abdullah Ayman"`
  - Description: `"Explore my portfolio of real-world projects built with React, Next.js, and modern web technologies. Fast, scalable, and production-ready applications."`
  - OG URL currently `"https://abdullah-aymn-portfolio.vercel.app/projects"` (mismatch with `/portfolio` route).
- **Header (`<PageTitle>`):** Title `"My Projects Portfolio"`, Desc `"Explore a curated collection of web applications and real-world projects built with React, Next.js, and modern technologies. Fast, scalable, and crafted with best practices and care."`
- **Grid:** `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8` inside `max-w-6xl mx-auto`, rendering `<ProjectCard />` for each of the 8 projects in `portfolio.json`.

### 2.5 Project Details (`app/portfolio/[id]/page.tsx`)
- **Metadata (`generateMetadata`):** Sets `title` to `project.title` (or `"Project Not Found"`) and `description` to `project.seoDescription` (or `"Project details not available"`).
- **Layout:** Single centered glass card (`max-w-4xl mx-auto`) displaying:
  - Header row: `project.title` (`<h1>`) + external link pill (`"View Project"` if `project.link` exists, else `"View Demo"` if `project.demo` exists)
  - Thumbnail image (`1200×600`)
  - Full `project.description`
  - `"Key Contributions"` bulleted list (`project.contributions`)
  - `"Technologies"` tag chips (`project.tech`)
  - `"Screenshots"` 2-column image grid (`project.screenshots`)

### 2.6 Contact Page (`app/contact/page.tsx`)
- **Metadata:**
  - Title: `"Contact Me | Abdullah Ayman"`
  - Description: `"Get in touch with Abdullah Ayman for collaborations, freelance work, or hiring opportunities. Front-End Developer specialized in React & Next.js."`
  - OG URL: `"https://abdullah-aymn-portfolio.vercel.app/contact"`
- **Header (`<PageTitle>`):** Title `"Get in Touch"`, Desc `"Let’s connect — send me a message!"`
- **Body:** `<ContactForm />`:
  - **Left Info Cards (`InfoLabel`):**
    - Email: `abdullahayman40474@gmail.com` (`mailto:`)
    - Phone: `+20 101 573 7609` (`tel:+201015737609`)
    - Address: `Egypt`
    - Social Links bar (`SOCIAL_LINKS`)
  - **Right Form:**
    - Fields: `name` (min 2 chars), `email` (regex validation), `message` (min 10 chars)
    - Submits `POST /api/contact` -> opens `<Sent />` modal (`"Your message sent! Thank you for reaching out."`)

### 2.7 Not Found (`app/not-found.tsx`)
- Centered glass card displaying `"404"`, `"Page Not Found"`, copy (`"Oops! The page you're looking for seems to have wandered off into the digital void..."`), and two actions: `"Go Home"` (`<Link href="/">`) and `"Go Back"` (`window.history.back()`).

---

## 3. Component Inventory

| Component | Path | Type | Props / Notes |
|---|---|---|---|
| `NavBar` | `components/layout/Header.tsx` | Client | Exports `SOCIAL_LINKS`. Responsive navbar with `TextPressure`, active nav pills, social icons, mobile drawer. |
| `Footer` | `components/layout/Footer.tsx` | Server | Copyright + LinkedIn link. |
| `Card` | `components/Card.tsx` | Server | `{ children: ReactNode, width?: string }`. Glass container with `animate-border-shine`. |
| `PageTitle` | `components/PageTitle.tsx` | Server | `{ title: string, desc: string }`. Gradient `<h1>`, subtitle, and gradient divider. |
| `Hire` | `components/Hire.tsx` | Server | `"Let's talk"`, `"View CV"`, `"Download CV"` CTA row. |
| `IconComponents` | `components/IconComponents.tsx` | Server | 6 animated tech icons (`SiReact`, `SiNextdotjs`, `SiJavascript`, `SiCss3`, `SiTailwindcss`, `SiNodedotjs`). |
| `JourneyItem` | `components/JourneyItem.tsx` | Client | `{ title, description, index, totalItems, scrollProgress, isScrolling }`. Scroll-based 3D timeline step. |
| `WorkJourney` | `app/about/WorkJourney.tsx` | Client | Scroll listener driving 8 `JourneyItem`s. |
| `ProjectCard` | `components/portfolio/ProjectCard.tsx` | Server | `{ project: IProject }`. Thumbnail, title, `shortDescription`, `"More Details"` + external link. |
| `ContactForm` | `components/contact/ContactForm.tsx` | Client | Left info column + validated contact form + `<Sent />` modal. |
| `InfoLabel` | `components/contact/InfoCard.tsx` | Server | `{ onClick?, title, value, icon }`. Contact info pill. |
| `Label` | `components/contact/Label.tsx` | Server | `{ value, text, labelFor }`. Floating input label. |
| `Sent` | `components/contact/Sent.tsx` | Client | `{ isOpened, onClose }`. Animated success modal with ESC & outside-click close. |
| `CustomCursor` | `components/CustomCursor.tsx` | Client | Global mouse-following cursor ring. |
| `ScrollToTop` | `components/ScrollToTop.tsx` | Client | Floating scroll-progress circle & back-to-top button. |
| `TextPressure` | `components/TextPressure.tsx` | Client | Variable-font mouse proximity effect for navbar logo. |
| `Particles` | `components/Particles/Particles.tsx` | Client | WebGL `ogl` particle background canvas. |

---

## 4. API & Data Contracts

### 4.1 `POST /api/contact` (`app/api/contact/route.js`)
- **Required Env Vars:** `SENDER_EMAIL`, `APP_PASSWORD` (Gmail App Password), `MY_EMAIL`.
- **Request Body (JSON):** `{ name: string, email: string, message: string }`
- **Responses:**
  - `200`: `{ success: true }`
  - `400`: `{ success: false, error: "Missing fields" }`
  - `500`: `{ success: false, error: string, stack: string }`

### 4.2 Portfolio Data Schema (`interfaces/portfolio.ts` & `app/portfolio/portfolio.json`)
```ts
export interface IProject {
  id: string;
  title: string;
  status: string; // "Completed" | "Discontinued"
  thumbnail: string;
  shortDescription: string;
  seoDescription: string;
  description: string;
  contributions: string[];
  tech: string[];
  screenshots: string[];
  link?: null | string;
  demo?: null | string;
}
```

#### All 8 Projects Currently in `app/portfolio/portfolio.json`

| # | `id` | Title | Status | Tech | Link / Demo | Assets (`public/projects/...`) |
|---|---|---|---|---|---|---|
| 1 | `i-fish` | I Fish – ERP System | Completed | React, TailwindCSS, Charts.js, PDF Export, Excel Export | Link: `null`, Demo: `https://i-fish.vercel.app/` | `I-fish/`: `ifish-thumb.jpg`, `ifish-1.jpg`, `ifish-2.jpg` |
| 2 | `mitra-farm` | Mitra Farm Platform | Discontinued | React, TailwindCSS, REST APIs, Charts.js, Swiper js | Link: `http://mitrafarm.com/`, Demo: `https://farm-eight-neon.vercel.app/` | `mitra-farm/`: `mitra-farm-thumb.jpg`, `mitra-farm-1..4.jpg` |
| 3 | `mitra-camel` | Mitra Camel Platform | Discontinued | React, TailwindCSS, REST APIs, Charts.js, Swiper js | Link: `https://mitracamel.com/`, Demo: `https://camels-seven.vercel.app/` | `mitra-camel/`: `mitra-camel-thumb.webp`, `mitra-camel-1..4.webp` |
| 4 | `vay-pocket` | Vay Pocket Management System | Completed | React, TailwindCSS, Charts.js | Link: `null`, Demo: `https://pettycash-eight.vercel.app/` | `vaypocket/`: `vaypocket-thumb.jpg`, `vp-1..4.jpg` |
| 5 | `zekra-academy` | Zekra Academy Website | Completed | Next.js, TailwindCSS | Link & Demo: `https://zekra-academy.vercel.app/` | `zekra/`: `zekra-thumb.jpg`, `zekra-1..3.jpg`, `zekra-4.png` |
| 6 | `hurghada-avenue` | Hurghada Avenue | Completed | Next.js, TailwindCSS | Link & Demo: `https://hurghada-avenue.vercel.app/` | `hurghada/`: `hurghada-thumb.webp`, `hurghada-1..3.jpg` |
| 7 | `zahrat-elsalam` | Zahrat El Salam | Completed | Next.js, TailwindCSS | Link: `https://zahratelsalam.com/`, Demo: `https://el-salam-furn.vercel.app/` | `zahrat/`: `zahrat-thumb.jpg`, `zahrat-1.jpg`, `zahrat-22.jpg`, `zahrat-3.jpg`, `zahrat-4.jpg` |
| 8 | `bio-geniuses` | Bio Geniuses — Education Platform | Completed | React, TailwindCSS, REST APIs | Link: `null`, Demo: `https://platform-blush-mu.vercel.app/` | `bio/`: `bio-thumb.jpg` (`screenshots: []`) |

---

## 5. Non-Code Assets & Legacy Archive

- **Resume:** `public/Abdullah-Ayman-Resume.pdf` (`533.51 KB`)
- **Logo / Favicon / OG Vector:** `public/Abdullah-vector.png` (`1,351.97 KB`)
- **Profile Photo:** `assets/images/abdullah.webp` (`447.64 KB`)
- **Legacy v1 Backup (`.old/`):** Previous Next.js Pages Router site (`pages/index.jsx`, `about.jsx`, `portfolio.jsx`, `contact.jsx`, `components/Layout.jsx`, FontAwesome webfonts, older screenshots `1st.PNG`, `2nd.PNG`, `eapp.PNG`, `p-img.jpg`, `twitter.PNG`). Safe to remove once redesign starts since it is in git history.
