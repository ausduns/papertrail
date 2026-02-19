# Application Route Architecture

> **Document Version:** 1.0  
> **Status:** Enforced  
> **Scope:** `/apps/web/app`

---

## 1. Route grouping Strategy

PaperTrail uses Next.js App Router's **Route Groups** feature to enforce strict separation of concerns between different application contexts. This prevents layout leakage (e.g., the marketing footer appearing in the editor) and optimizes bundle sizes.

### 1.1 Top-Level Structure

```
/apps/web/app/
├── (marketing)/      → Public-facing pages (Landing, Pricing, Blog)
├── (dashboard)/      → Authenticated SaaS application (files, teams, billing)
├── (editor)/         → The core PDF editor application (canvas, tools)
├── api/              → Server-side API routes (webhooks, tasks)
├── globals.css       → Global styles (mostly reset + variables)
├── layout.tsx        → Root layout (Providers only)
└── page.tsx          → Redirects to /(marketing)
```

---

## 2. Route Group Definitions

### 2.1 `/(marketing)`

- **Purpose:** Performance-critical public pages designed for SEO and conversion.
- **Layout:** Standard website layout (Sticky Header + Navigation, Content, Footer).
- **Components:** Uses heavy imagery, large typography, scroll animations.
- **Auth:** Public access. Authenticated users may see "Go to App" instead of "Sign Up".
- **Performance Requirement:** Core Web Vitals (LCP) < 2.5s. Minimal JS payload.

**Routes:**
- `/` (Home)
- `/pricing`
- `/features`
- `/privacy`, `/terms`

### 2.2 `/(dashboard)`

- **Purpose:** Management of documents, account settings, and teams.
- **Layout:** Admin-style layout (Collapsible Sidebar, Top Bar with profile, Main Content Area).
- **Components:** Tables, grids, forms, dialogs, charts.
- **Auth:** **Strictly Protected**. Middleware redirects unauthenticated users to `/login`.
- **State:** Heavy use of server components for data fetching (Supabase).

**Routes:**
- `/dashboard` (Recent files)
- `/dashboard/files` (File browser)
- `/dashboard/settings` (User settings)
- `/dashboard/billing` (Stripe portal)

### 2.3 `/(editor)`

- **Purpose:** The core product experience. A focused, immersive environment for editing PDFs.
- **Layout:** **Minimalist / "Chromeless"**. No sidebar navigation, no footer. Custom toolbar.
- **Components:** Canvas, floating panels, toolbars, properties sidebar.
- **Auth:** Strictly Protected.
- **Rendering:** Heavily Client Component based (`"use client"`). Uses Canvas API / WASM.
- **Isolation:** This route group allows us to strip away all standard app chrome to maximize screen real estate for the document.

**Routes:**
- `/editor/[fileId]` (The editor)

### 2.4 `/api`

- **Purpose:** Backend logic handling.
- **Components:** None (JSON responses only).
- **Sub-routes:**
  - `/api/webhooks/stripe` (Billing events)
  - `/api/auth/callback` (Auth flow)
  - `/api/upload` (File ingestion limits)

---

## 3. Data Loading & Boundary Policies

1. **Server Components by Default:** All pages in `(marketing)` and `(dashboard)` must be Server Components. Use Client Components only for interactive islands.
2. **Editor Exception:** The `(editor)` layout may be a Client Component if necessary for global editor state (e.g., zoom level, active tool), but preferably only the inner tooling layer is client-side.
3. **Layout Isolation:**
   - Styles defined in `(marketing)/layout.tsx` MUST NOT leak into `(editor)`.
   - The Global ThemeProvider (root layout) is the only shared context across all three groups.

---

*This structure ensures that the marketing site stays fast, the dashboard stays organized, and the editor stays immersive.*
