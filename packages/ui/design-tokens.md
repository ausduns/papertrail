# Theme Architecture & Design Tokens

> **Document Version:** 1.0  
> **Status:** Enforced  
> **Scope:** `/packages/ui`, `/apps/web`

---

## 1. Design Token System

The design system is built on a semantic token layer that abstracts raw color values into functional roles. This ensures consistency, simplifies theming (Dark Mode), and allows for future re-branding without code refactoring.

### 1.1 Color Palette (Primitive)

The underlying palette uses Tailwind-compatible scales (50-950).

- **Neutral:** Zinc (Slate-like gray, perfect for professional UIs)
- **Primary:** Violet (Clean, modern, distinct from "tech blue")
- **Destructive:** Red
- **Success:** Emerald
- **Warning:** Amber

### 1.2 Semantic Tokens (Functional)

All components MUST use these variables. Hardcoded colors (e.g., `bg-white`, `text-black`, `bg-blue-500`) are **FORBIDDEN** in production components.

#### Backgrounds
| Token | Variable | Use Case |
|---|---|---|
| `background` | `--background` | Main page background |
| `foreground` | `--foreground` | Main page text |
| `card` | `--card` | Component background (cards, sheets) |
| `card-foreground` | `--card-foreground` | Content within cards |
| `popover` | `--popover` | Floating panels (menus, tooltips) |
| `popover-foreground` | `--popover-foreground` | Content within popovers |
| `primary` | `--primary` | Main action buttons, active states |
| `primary-foreground` | `--primary-foreground` | Text on primary actions |
| `secondary` | `--secondary` | Secondary actions (ghost, outline) |
| `secondary-foreground` | `--secondary-foreground` | Text on secondary actions |
| `muted` | `--muted` | De-emphasized backgrounds (subtle) |
| `muted-foreground` | `--muted-foreground` | Helper text, metadata |
| `accent` | `--accent` | Hover states, interactive highlights |
| `accent-foreground` | `--accent-foreground` | Text on accents |
| `destructive` | `--destructive` | Error states, delete actions |
| `destructive-foreground` | `--destructive-foreground` | Text on destructive actions |

#### Borders & Inputs
| Token | Variable | Use Case |
|---|---|---|
| `border` | `--border` | Default component borders |
| `input` | `--input` | Input field borders |
| `ring` | `--ring` | Focus rings |

#### Radius
| Token | Variable | Value (Default) |
|---|---|---|
| `radius` | `--radius` | 0.5rem (8px) |

---

## 2. Implementation Requirements

### 2.1 CSS Variables

All tokens are defined as CSS variables in a global CSS file (in `apps/web/app/globals.css` or `packages/ui/src/globals.css`).

```css
:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  /* ... */
}

.dark {
  --background: 240 10% 3.9%;
  --foreground: 0 0% 98%;
  /* ... */
}
```

### 2.2 Tailwind Configuration

The `tailwind.config.ts` in `/packages/config` (or web app) must extend the theme using these variables specifically using `hsl(var(--token))`.

```ts
// Example config constraint
theme: {
  extend: {
    colors: {
      background: "hsl(var(--background))",
      foreground: "hsl(var(--foreground))",
      primary: {
        DEFAULT: "hsl(var(--primary))",
        foreground: "hsl(var(--primary-foreground))",
      },
      // ... must map ALL semantic tokens
    }
  }
}
```

### 2.3 Global ThemeProvider

- A `ThemeProvider` component (likely using `next-themes`) must wrap the entire application in the root layout.
- **Requirement:** User choice (Light / Dark / System) must be persisted to `localStorage` and respected immediately on hydration (no flash of incorrect theme).
- **Default:** System preference.

### 2.4 Strict Enforcement

- **Linting Rule:** A custom eslint rule or strict PR review policy is required to reject `hex` codes or non-semantic Tailwind classes (e.g., `bg-slate-50`) in UI components.
- **Exceptions:** One-off illustrations or marketing pages may use raw values, but the core product UI MUST remain purely semantic.

---

*This architecture enables "Dark Mode" to be a single-line CSS change rather than a component-by-component refactor.*
