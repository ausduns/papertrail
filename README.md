# PaperTrail

> A browser-native PDF editing platform designed to compete with Adobe Acrobat and Acrobat Pro — privacy-first, performance-first, and built for the modern web.

---

## Overview

PaperTrail is a SaaS document editing platform that brings the full power of a professional PDF editor directly into the browser — with no plugins, no installs, and no compromise on capability or design quality.

Built to challenge the incumbent solutions (Adobe Acrobat, Nitro, Foxit), PaperTrail delivers a faster, more private, and more beautifully designed experience for individuals, teams, and enterprises.

---

## Core Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI Library | React 18+ |
| Styling | Tailwind CSS + shadcn/ui |
| PDF Rendering | PDF.js |
| PDF Manipulation | pdf-lib |
| Animations | Framer Motion |
| Backend / Auth / DB | Supabase |
| Payments | Stripe |
| Deployment | Vercel |

---

## Architecture Overview

```
/apps/web          → Next.js SaaS application
/packages/ui       → Shared design system & component library
/packages/config   → Shared ESLint, TypeScript, Tailwind config
/docs              → Strategy, architecture, security, and accessibility docs
/infra             → Infrastructure-as-code (future)
/scripts           → Automation and CI scripts
```

---

## Current Phase

**Phase 0 – Strategy & Architecture Definition**

> No frontend code has been written yet. This phase establishes the strategic, architectural, and design foundations that all future development builds upon.

### Phase Milestones

- [x] Repository initialized
- [x] Monorepo structure scaffolded
- [x] Product Strategy document defined
- [x] Strategic Principles defined
- [x] Theme architecture enforced
- [x] Application route architecture defined
- [x] Dashboard architecture defined
- [ ] Phase 1: Design System Implementation
- [ ] Phase 2: Marketing Site
- [ ] Phase 3: Core Editor MVP
- [ ] Phase 4: Dashboard & Billing
- [ ] Phase 5: Enterprise Features

---

## Branching Strategy

| Branch | Purpose |
|---|---|
| `main` | Production-ready code only (protected) |
| `develop` | Integration branch for feature work |
| `feature/*` | Individual feature branches |
| `fix/*` | Bug fix branches |
| `docs/*` | Documentation-only changes |

All changes to `main` require a Pull Request with at least one approval.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).

---

## License

MIT © PaperTrail
