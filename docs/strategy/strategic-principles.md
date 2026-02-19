# PaperTrail – Strategic Principles

> **Document Version:** 1.0  
> **Phase:** Phase 0 – Strategic Foundation  
> **Date:** February 2026  
> **Status:** Binding — All development decisions must be evaluated against these principles.

---

## Preamble

These principles are not aspirational guidelines — they are **binding constraints** on every product, engineering, and design decision made at PaperTrail.

When a proposed feature, design, or architectural change conflicts with these principles, the principle wins until a deliberate, documented exception is approved.

---

## Principle 1: Contextual Minimalism in UI

**Statement:** Every element in the UI must earn its place. If it doesn't serve the user's current task, it should not be visible.

**What this means:**

- The editor surface is always the primary context. Tools, panels, and controls appear when relevant and retreat when not.
- We prefer progressive disclosure over feature dumping. Advanced options live behind clear, intentional entry points.
- Empty states, loading states, and error states are designed with the same care as active states.
- Whitespace is not wasted space — it is compositional breathing room.
- Icon labels appear on hover or focus, not at all times (except first-use onboarding).

**Anti-patterns to reject:**
- Toolbars with 20+ visible buttons
- Dialogs with more than 5 decisions
- Feature announcements that interrupt the editing flow
- Sidebars that can't be collapsed

**Enforcement:** All UI design reviews must include a "What can we remove?" pass before approval.

---

## Principle 2: Performance as a Feature

**Statement:** Performance is not an optimization task — it is a product requirement. Slowness is a bug.

**Benchmarks (non-negotiable):**

| Metric | Target |
|---|---|
| Time to first meaningful paint (marketing) | <1.0s |
| Time to interactive (marketing) | <1.5s |
| PDF load time (10MB document) | <1.5s |
| Annotation response latency | <16ms (60fps) |
| Export operation (25MB PDF) | <3s |
| Core Web Vitals (LCP, FID, CLS) | ≥90 (all routes) |

**What this means:**

- PDF manipulation runs client-side via WebAssembly — never round-trips to a server for basic operations.
- All images and static assets are aggressively optimized and served from CDN.
- Code-splitting is required: only load code that is needed for the current route.
- Third-party scripts are audited on every PR. No untested analytics or ad scripts.
- Performance regressions are treated as release blockers.

**Tooling:**
- Lighthouse CI runs on every PR. Scores below 90 block merge.
- Bundle size budgets are enforced via `bundlesize` or equivalent.
- Real-user metrics (Web Vitals) are monitored in production via Vercel Analytics.

---

## Principle 3: Privacy by Default

**Statement:** The user's documents belong to the user, not to PaperTrail. Privacy is the default behavior, not an opt-in setting.

**Core rules:**

1. **Local-first processing** — All PDF rendering, editing, annotation, and export operations run in the browser. Document content is never sent to PaperTrail servers for basic operations.
2. **No telemetry without consent** — Usage analytics are opt-in. We collect only what we describe, and we describe everything.
3. **Cloud sync is opt-in, encrypted** — If a user enables document sync, documents are encrypted client-side before upload. PaperTrail cannot read the content of synced documents.
4. **No training on user content** — AI features will never use user document content as training data, even in aggregate.
5. **Data minimization** — We collect only the data required to deliver the service. No fingerprinting, no behavioral profiling, no document content scanning.
6. **Right to delete** — Users can permanently delete all their data, including documents, metadata, and account history, with a single action. Deletion is irreversible and executed within 30 days.

**Legal posture:**
- GDPR-compliant by default (applies globally, not just EU users)
- CCPA-compliant
- SOC 2 Type II certification is a Phase 5 target
- HIPAA-ready architecture planned for Enterprise tier

---

## Principle 4: Non-Destructive Editing Model

**Statement:** PaperTrail never permanently modifies the source document without explicit, informed user action.

**What this means:**

- All edits are stored as an overlay layer — annotations, redactions, text boxes — separate from the source PDF structure, until the user explicitly chooses to flatten or export.
- Version history preserves all prior states of a document. A user can always revert to any previous state.
- "Export" and "Save" are distinct operations: Export produces a new file; it never overwrites the original unless the user explicitly selects that option.
- Redaction is the only operation that modifies underlying content — and it requires a mandatory confirmation dialog that explains the operation is permanent in the exported file.
- Source PDF metadata (author, creation date, embedded fonts) is preserved unless the user explicitly strips it.

**Technical implementation:**
- An edit graph (directed acyclic graph of operations) is maintained per document session.
- Export renders the current edit state to a new PDF using pdf-lib.
- The source file byte stream is never mutated in memory during an editing session.

---

## Principle 5: Enterprise-Ready Security Posture

**Statement:** Enterprise security is not a Phase 5 concern. It is built into the architecture from Phase 0.

**Baseline requirements (enforced from day one):**

| Requirement | Standard |
|---|---|
| Authentication | Supabase Auth with MFA support |
| Data in transit | TLS 1.3 minimum |
| Data at rest | AES-256 encryption |
| Session management | Secure, HTTP-only cookies; 24hr expiry; refresh token rotation |
| Input validation | All user inputs validated server-side, never trust client |
| Dependency auditing | `npm audit` runs on every CI build; critical vulnerabilities block deploy |
| Secret management | Secrets via environment variables only — never committed to source |
| CORS policy | Strict allowlist; no wildcard origins in production |
| API rate limiting | Applied to all public endpoints from launch |
| Pen testing schedule | Annual external pen test from Phase 3 onward |

**Access control model:**
- Role-based access control (RBAC) is implemented for all authenticated routes.
- Principle of least privilege applies to all API actions.
- Admin functions are behind a separate, hardened admin interface.
- Audit logs record all sensitive operations: login, document access, export, deletion, permission change.

**Incident response:**
- Security disclosure policy (responsible disclosure program) published at `/security.txt` from Phase 2 onward.
- Incident response plan documented before Phase 3 launch.

---

## Principle 6: Design Excellence Standard

**Statement:** PaperTrail aspires to the design quality standard set by Apple, Linear, and Vercel. "Good enough" is never good enough.

**What this means:**

1. **Every component is intentional.** No component enters the design system without a documented purpose, defined states (default, hover, focus, active, disabled, error), and a responsive behavior specification.

2. **Typography is a system, not a setting.** A defined type scale is used consistently. Font sizes do not deviate from the scale. Line height, letter spacing, and font weight are part of the system.

3. **The animation budget is respected.** Transitions exist to communicate state changes — not to decorate. Animation duration follows the system scale (100ms, 150ms, 200ms, 300ms). No animations exceed 400ms.

4. **Color is semantic.** All colors are accessed through semantic CSS variables. "Blue" is never a decision — "interactive primary" is the decision.

5. **Accessibility is design.** Every interactive element has visible focus state, minimum 4.5:1 contrast ratio (AA), keyboard navigability, and ARIA labels. WCAG 2.1 AA is the minimum; AAA is the target.

6. **Consistency is enforced systemically.** Spacing uses a base-4 scale (4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px). Border radii, shadow depths, and icon sizes are defined in the token system and not deviated from.

**Design review gate:**
- All new UI surfaces require design review before entering implementation.
- Design review must include: desktop + mobile breakpoints, all interactive states, dark + light mode, and an accessibility check.
- The question "Does this meet our design excellence standard?" is asked at every PR review for UI changes.

**Benchmark references:**
- Linear (interaction model, component density)
- Vercel Dashboard (dashboard architecture, information hierarchy)
- Apple Human Interface Guidelines (motion principles, typography, accessibility)
- Figma (collaborative workspace metaphor)

---

## Amendment Process

These principles may only be amended via:

1. A documented proposal with rationale
2. Review by at least two senior stakeholders
3. A documented decision record committed to `/docs/decisions/`

Exceptions to a principle for a specific situation may be granted by any senior stakeholder, but must be documented in the PR with a `Strategic Exception` label and a written rationale.

---

*Effective: February 2026 | Binding across all Phase development*
