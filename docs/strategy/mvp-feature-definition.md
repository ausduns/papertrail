# MVP Feature Definition & Scope

> **Document Version:** 1.0  
> **Status:** Strategic Definition  
> **Target Release:** v1.0 (Public Beta)  
> **Scope:** Defines what ships, what pays, and what waits.

---

## 1. Feature Tiers Overview

| &nbsp; | **Core Free MVP** | **Pro Tier** | **Phase 2 (Post-MVP)** | **Enterprise** |
| :--- | :--- | :--- | :--- | :--- |
| **Focus** | Daily Drivers | Business Workflows | Collaboration | Compliance/Control |
| **Goal** | User Acquisition | Revenue / ARPU | Retention / Lock-in | Scale / Contract Value |
| **Key Value** | "Better Chrome Viewer" | "Cheaper Acrobat" | "Google Docs for PDF" | "Secure Document Hub" |

---

## 2. Core Free MVP Features (v1 Launch)

> **Philosophy:** The free tier must be fully functional for 90% of individual use cases. It acts as the top-of-funnel marketing engine. It must never feel "crippled," only "basic."

### 2.1 Viewing & Navigation
- **Feature:** **High-Performance Viewer**
- **User Story:** As a user, I want to open a 100-page PDF instantly and scroll without lag.
- **Acceptance Criteria:**
  - Initial render < 1.5s.
  - Virtualized page rendering (only render what is visible).
  - Smooth zoom (pinch-to-zoom support).
  - Text selection works natively.
- **ROI:** Retention. If viewing sucks, editing doesn't matter.

### 2.2 Editing Priorities
- **Feature:** **Basic Text Editing**
  - *Modify existing text, fix typos, delete words.*
- **Feature:** **Image Management**
  - *Add new image, replace existing image, resize/rotate.*
- **Feature:** **Page Management**
  - *Reorder (drag & drop), Rotate (90deg), Delete page, Insert blank page.*

### 2.3 Annotation Suite
- **Feature:** **Markup Tools**
  - *Highlight (Text selection based), Underline, Strikethrough.*
- **Feature:** **Comments**
  - *Add sticky note, reply (local only).*
- **Feature:** **Freehand Drawing**
  - *Pen tool with color/weight picker.*

### 2.4 System Features
- **Feature:** **Local Autosave**
  - *Changes persist in IndexedDB so closing the tab doesn't lose work.*
- **Feature:** **Light/Dark Mode**
  - *Respects system preference by default; toggleable.*
- **Feature:** **Download**
  - *Export modified PDF without watermarks (for basic edits).*

---

## 3. Pro Tier Features (Monetized)

> **Philosophy:** Users pay for features that help them **make money** or **protect liability**.

| Feature | Rationale | Technical Implication |
| :--- | :--- | :--- |
| **Optical Character Recognition (OCR)** | Turns "dead" scans into searchable/editable text. High business value. | Heavy client-side compute (Tesseract WASM) or server-side generic worker. |
| **True Redaction** | Legal/Compliance requirement. Not just a black box, but byte-level removal. | Requires deep PDF structure parsing to ensure underlying text streams are nuked. |
| **E-Signature Placement** | "Sign this contract." The #1 reason SMBs buy Acrobat. | Identity capturing, signature stamping, audit trail (basic). |
| **Form Creation** | Turning a flat PDF into a fillable form with inputs. | Complex UI overlay editor; mapping inputs to AcroForm fields. |
| **Advanced Export** | Convert PDF → Word / PowerPoint / Excel. | Likely requires a server-side conversion engine (LibreOffice or dedicated SDK). |
| **Cloud Workspace** | "Save to PaperTrail" vs "Download". Access from any device. | Requires Supabase Storage + Database sync. Moving from local-first to cloud-synced. |
| **AI Summary / Chat** | "Summarize this 50-page report." | LLM integration (OpenAI API). High unit cost = paid feature. |

---

## 4. Phase 2 Features (Explicitly Deferred)

> **Strategic Constraint:** These features are distractions for MVP. Do not build them yet.

-   ❌ **Real-Time Collaboration:** No Google Docs-style multi-user cursors yet.
-   ❌ **Team Workspaces:** No "Shared Folders" or permissions management.
-   ❌ **Batch Processing:** No "Convert these 50 files" bulk actions.
-   ❌ **PDF/A Compliance:** No archival standard validation.
-   ❌ **Print Production:** No CMYK color space management or bleed settings.
-   ❌ **Mobile Apps:** No native iOS/Android apps. Mobile web only.

---

## 5. Enterprise Tier Features (Long Term)

-   **Audit Logs:** Detailed event history of who opened/edited/exported what.
-   **SSO:** SAML/OIDC integration (Okta, Azure AD).
-   **RBAC:** Granular roles (Viewer, Editor, Admin, Billing Admin).
-   **Check-in / Check-out:** Document locking for strict version control.
-   **On-Prem / Private Cloud:** Self-hosted docker container option.

---

## 6. Performance Baseline Requirements

**Non-Negotiable Metrics for Release:**

1.  **Time to Interactive (TTI):** < 1.5s on 4G network.
2.  **Scroll Performance:** Consistent 60fps on average consumer hardware (e.g., MacBook Air M1).
3.  **Input Latency:** Typing text must appear within 16ms.
4.  **Large File Support:** Must open and navigate a 100MB / 500-page PDF without crashing the browser tab.
5.  **Non-Destructive Saves:** Reverting an edit must be instant (Undo stack) and technically feasible after a save (soft save).

---

## 7. Strategic Constraints & Exclusions

To ensure we ship v1 in Q3 2026, the following are **OUT OF SCOPE**:

1.  **No "App Store" Integration:** We will not build plugins or a marketplace initially.
2.  **No Proprietary Font Rendering:** We will rely on system fonts and embedded PDF fonts. We will not license huge font libraries.
3.  **No "Deep" Vector Editing:** We are not Illustrator. We edit existing objects; we don't create complex vector art.
4.  **No Legacy Browser Support:** We support modern browsers (Chrome/Edge/Safari/Firefox last 2 versions). No IE11.

---

*This scope prevents feature creep and focuses the team on the "Prosumer Replacement" wedge.*
