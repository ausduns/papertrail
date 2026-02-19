# Dashboard Architecture Requirements

> **Document Version:** 1.0  
> **Status:** Enforced  
> **Scope:** `/apps/web/app/(dashboard)`

---

## 1. Overview

The Dashboard is the "operating system" for the user's documents. It is not just a file list; it is a workflow management center.

**Critical Requirement:** The Dashboard layout system and architecture must be implemented **BEFORE** any specific dashboard features (like file uploading) are built. We build the house before we buy the furniture.

---

## 2. Layout System

### 2.1 Collapsible Sidebar

- **Behavior:**
  - **Desktop:** Expanded by default, collapsible to icon-only "rail" mode.
  - **Mobile:** Hidden behind a "hamburger" menu, slides in as an overlay (Sheet).
- **State:** Persistence of expanded/collapsed state in `localStorage` so user preference is remembered across sessions.
- **Content:**
  - **Top:** Workspace switcher (Team A / Team B).
  - **Middle:** Primary navigation (Home, Files, Shared, Trash).
  - **Bottom:** Usage quota (e.g., "3/5 PDFs used"), User Profile, Settings.

### 2.2 Shell Architecture

The Dashboard Shell (`(dashboard)/layout.tsx`) handles:
- **Auth Check:** Verifies session validity.
- **Data Prefetching:** Pre-loads critical user data (Avatar, Workspace ID).
- **Outlet:** Renders the page content in the main container.

---

## 3. Core Architectural Modules

### 3.1 Role-Based Access Control (RBAC)

- The dashboard UI must render conditionally based on user role.
- **Permissions:**
  - `admin`: Can see "Team Settings", "Billing".
  - `member`: Can see "Files", "Shared".
  - `viewer`: Can only see "Shared with me".
- **Implementation:** A `RoleGuard` component or hook (`useRole`) must verify permissions before rendering sensitive sidebar items.

### 3.2 Subscription-State UI

- The entire dashboard must be aware of the user's subscription tier (`free`, `pro`, `enterprise`).
- **Gating:**
  - "Upgrade to Pro" banners appear for Free users when approaching limits.
  - Locked features (e.g., "Team Folder") are visible but disabled (with a tooltip/modal trigger) to drive upsell.
- **State Source:** Synced from Supabase `subscriptions` table (which mirrors Stripe).

### 3.3 Stripe Billing Integration

- **Self-Serve Portal:** We do not build custom billing UI forms (credit card inputs).
- **Integration:** The "Manage Subscription" button redirects to the Stripe Customer Portal hosted page.
- **Pricing Page:** The dashboard has an internal pricing view for upgrading plans.

### 3.4 Command Palette (Global)

- **Requirement:** `Cmd+K` (Mac) / `Ctrl+K` (Windows) must open a global command palette from ANYWHERE in the dashboard.
- **Features:**
  - "Go to Settings"
  - "Create New Folder"
  - "Search Documents"
  - "Toggle Theme"
- **Library:** `cmdk` (by shadcn).

---

## 4. Widget System (Dashboard/Home)

The generic `/dashboard` home page is built as a grid of widgets:
- **Recent Files Widget:** List of last 5 opened docs.
- **Usage Widget:** Storage used vs. limit.
- **Quick Action Widget:** "Upload PDF", "Start Blank", "Template".

This modular design allows us to easily add/remove widgets for different user tiers (e.g., Enterprise users see an "Audit Log" widget).

---

*This architecture ensures the Dashboard remains scalable as we add teams, billing, and enterprise features.*
