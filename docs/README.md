# Portfolio App Documentation & Audit

This directory contains the complete senior front-end review and current-state documentation for **Abdullah Ayman's Portfolio** (`abdullah-ayamn-portfolio`), prepared as a baseline reference before redesigning the UI and pages.

## Documents

1. **[01-audit-and-review.md](./01-audit-and-review.md)** — Full senior front-end audit covering Security, Performance, Design/CSS/UI, Accessibility, Architecture/TypeScript/Next.js, SEO, and Technical Debt, with exact file/line references and a redesign checklist.
2. **[02-current-design-system.md](./02-current-design-system.md)** — Complete documentation of the current visual system: color tokens (OKLCH + hardcoded palettes), typography, glassmorphism recipes, animations/keyframes, WebGL particles, custom cursor, scrollbar, and layout shell.
3. **[03-pages-and-components.md](./03-pages-and-components.md)** — Complete functional and content specification for every route, API endpoint, component, data schema, copy block, and asset in the current app (so nothing is lost during the redesign).

## Verification Note

- Source files, configs, assets, and git history were inspected directly.
- `node_modules` is not installed in the current workspace, so `tsc --noEmit`, `npm run lint`, and `npm run build` could not be executed locally; TypeScript and ESLint findings are based on static code inspection.
