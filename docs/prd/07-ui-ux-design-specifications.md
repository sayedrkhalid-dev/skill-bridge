# SkillBridge Design System — Developer Reference

Stack: **Next.js · TypeScript · Tailwind CSS v4 · shadcn/ui · Lucide React · Recharts · Geist (fallback: Inter)**

> Source of truth for tokens, components, and interaction rules. Copy the CSS/Tailwind snippets directly into the project.

---

## Table of Contents

1. [Principles](#1-principles)
2. [Design Tokens (copy-paste ready)](#2-design-tokens-copy-paste-ready)
3. [Typography](#3-typography)
4. [Spacing & Radius](#4-spacing--radius)
5. [Elevation](#5-elevation)
6. [Layout & Breakpoints](#6-layout--breakpoints)
7. [Components Checklist](#7-components-checklist)
8. [Component Rules](#8-component-rules)
9. [Motion](#9-motion)
10. [Forms & Validation](#10-forms--validation)
11. [Data Viz](#11-data-viz)
12. [Empty States](#12-empty-states)
13. [Accessibility Checklist](#13-accessibility-checklist)
14. [Performance Checklist](#14-performance-checklist)

---

## 1. Principles

- Simplicity over complexity — minimal cognitive load
- Mobile-first, responsive by default
- Accessible by default (not bolted on)
- One design language: **shadcn/ui only** — no mixed component libraries
- Reuse components > custom implementations

---

## 2. Design Tokens (copy-paste ready)

### 2.1 CSS Custom Properties

```css
:root {
  /* Brand */
  --primary: #2563EB;
  --primary-hover: #1D4ED8;
  --primary-foreground: #FFFFFF;

  --secondary: #F3F4F6;
  --secondary-foreground: #111827;

  --accent: #3B82F6;
  --accent-foreground: #FFFFFF;

  /* Neutral */
  --background: #FFFFFF;
  --foreground: #111827;
  --card: #FFFFFF;
  --card-foreground: #111827;
  --muted: #F9FAFB;
  --muted-foreground: #6B7280;
  --border: #E5E7EB;
  --input: #E5E7EB;
  --ring: #2563EB;

  /* Status */
  --success: #16A34A;
  --warning: #F59E0B;
  --destructive: #DC2626;
  --info: #0284C7;

  /* Radius */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
}

.dark {
  --background: #09090B;
  --foreground: #FAFAFA;
  --card: #18181B;
  --card-foreground: #FAFAFA;
  --muted: #27272A;
  --muted-foreground: #A1A1AA;
  --border: #27272A;
  --input: #27272A;
  --ring: #3B82F6;
}
```

### 2.2 Tailwind v4 Theme Mapping

```css
@theme inline {
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-success: var(--success);
  --color-warning: var(--warning);
  --color-destructive: var(--destructive);
}
```

> **Rule:** Never hardcode hex values in components — always reference the semantic token (`bg-primary`, `text-muted-foreground`, etc.). Max 3 brand colors + neutrals. No page-specific palettes.

---

## 3. Typography

**Font stack:** `Geist, Inter, system-ui, sans-serif`

| Token | Size | Line Height | Weight | Usage |
|---|---|---|---|---|
| `text-xs` | 12px | 1.25 (tight) | 400 | Captions |
| `text-sm` | 14px | 1.5 (normal) | 400 | Secondary text |
| `text-base` | 16px | 1.5 (normal) | 400 | Body text |
| `text-lg` | 18px | 1.5 (normal) | 400–500 | Large body |
| `text-xl` | 20px | 1.5 (normal) | 500 | Small heading |
| `text-2xl` | 24px | 1.25 (tight) | 600 | Section heading |
| `text-3xl` | 30px | 1.25 (tight) | 600–700 | Page heading |
| `text-4xl` | 36px | 1.25 (tight) | 700 | Hero heading |
| `text-5xl` | 48px | 1.25 (tight) | 700 | Display heading |

Weights available: `400` (regular) · `500` (medium) · `600` (semibold) · `700` (bold)

---

## 4. Spacing & Radius

**8-point spacing scale** — use these exclusively, no arbitrary values:

| Token | px | Tailwind |
|---|---|---|
| 1 | 4px | `p-1` |
| 2 | 8px | `p-2` |
| 3 | 12px | `p-3` |
| 4 | 16px | `p-4` |
| 5 | 20px | `p-5` |
| 6 | 24px | `p-6` |
| 8 | 32px | `p-8` |
| 10 | 40px | `p-10` |
| 12 | 48px | `p-12` |
| 16 | 64px | `p-16` |
| 20 | 80px | `p-20` |
| 24 | 96px | `p-24` |

**Border radius scale:**

| Token | Value | Applies to |
|---|---|---|
| None | 0px | Square elements |
| Small | 6px | Badges |
| Medium | 8px | Inputs |
| Large | 12px | Buttons |
| Extra Large | 16px | Cards |
| Full | 9999px | Avatars, pills |

---

## 5. Elevation

| Level | Shadow | Applies to |
|---|---|---|
| None | — | Flat elements |
| Small | `0 1px 3px rgba(0,0,0,.08)` | Cards |
| Medium | `0 4px 12px rgba(0,0,0,.10)` | Dialogs, Popovers |
| Large | `0 10px 30px rgba(0,0,0,.12)` | Dropdown Menus, Tooltips |

Use elevation sparingly — only Cards, Dialogs, Popovers, Dropdown Menus, Tooltips should have shadow.

---

## 6. Layout & Breakpoints

| Breakpoint | Max Width | Grid Columns | Layout |
|---|---|---|---|
| Mobile | 100% | 1 | Single-column |
| Tablet | 768px | 2 | Adaptive two-column |
| Laptop | 1024px | 3 | Multi-column |
| Desktop | 1280px | 4 | Optimized wide-screen |
| Large Desktop | 1440px | 4 | — |

Implementation rules: mobile-first, flexible grids, responsive typography/images/nav, touch-friendly hit targets.

---

## 7. Components Checklist

Build from **shadcn/ui** only. Do not hand-roll if a primitive already exists.

| Category | Components |
|---|---|
| Navigation | Navbar, Sidebar, Breadcrumb, Pagination, Tabs |
| Forms | Button, Input, Textarea, Select, Checkbox, Radio Group, Switch, Date Picker, Validation Messages |
| Content | Card, Badge, Avatar, Separator, Accordion, Table, Scroll Area |
| Feedback | Alert, Toast, Progress, Skeleton, Spinner, Empty State |
| Overlays | Dialog, Drawer/Sheet, Dropdown Menu, Popover, Tooltip |

**Icons:** Lucide React exclusively, 18–20px default size, consistent stroke width, semantic (no decorative icon-only libraries mixed in).

---

## 8. Component Rules

**Buttons**
- Variants: `primary` · `secondary` · `outline` · `ghost` · `link` · `destructive`
- Sizes: `sm` · `md` (default) · `lg` · `icon`
- Consistent height, padding, radius (`--radius-lg` = 12px) across all variants

**Cards**
- Optional slots: thumbnail/cover, title, description, metadata, badge, action button
- Equal height within a grid row
- Consistent padding, radius (`--radius-xl` = 16px), subtle elevation (Small)

**Forms**
- Every input state must be styled: default, hover, focus, disabled, error, success
- Inline validation where appropriate; clear error copy
- Required-field indicators
- Disable submit button + show loading state during submission to prevent duplicate submits

---

## 9. Motion

| Interaction | Duration |
|---|---|
| Hover | 150ms |
| Button press | 100ms |
| Dropdown | 150ms |
| Dialog | 200ms |
| Drawer | 200ms |
| Toast | 200ms |
| Page transition | 250ms |

Keep all durations inside **150–250ms**. Motion should clarify state changes, not decorate.

```css
/* Reference easing for micro-interactions */
transition: all 150ms ease-out;
```

---

## 10. Forms & Validation

- [ ] Client-side validation
- [ ] Server-side validation (never trust client-only)
- [ ] Inline field-level errors, not just a top-of-form summary
- [ ] Required fields visually marked
- [ ] Submit buttons show a loading state and disable on submit
- [ ] Keyboard-navigable end to end (tab order, Enter to submit)

---

## 11. Data Viz

Library: **Recharts**

Chart types: Line · Bar · Area · Pie

- [ ] Responsive container (no fixed pixel widths)
- [ ] Legend included where more than one series
- [ ] Readable at mobile widths (rotate/hide labels as needed)
- [ ] Use semantic status/brand colors from the token set, not arbitrary chart colors

---

## 12. Empty States

Never render a blank section. Required for: no courses, no enrollments, no notifications, no search results, empty wishlist, empty dashboard widgets.

Each empty state = **icon/illustration + message + optional CTA**.

---

## 13. Accessibility Checklist

- [ ] Semantic HTML elements (`nav`, `main`, `button`, not `div` soup)
- [ ] Full keyboard navigation
- [ ] Visible focus rings (`--ring` token)
- [ ] WCAG AA contrast on all text/background pairs
- [ ] Screen-reader-tested labels on all interactive elements
- [ ] Form inputs have associated `<label>`s
- [ ] ARIA attributes on custom widgets (dialogs, menus)
- [ ] Dialogs trap focus and restore on close
- [ ] Dropdowns are operable via keyboard (arrow keys, Esc)

---

## 14. Performance Checklist

- [ ] Images optimized + lazy-loaded below the fold
- [ ] Minimal cumulative layout shift (reserve space for async content)
- [ ] Skeleton loaders for any async fetch
- [ ] Route-level code splitting / bundle size kept in check
- [ ] Consistent loading → success/error → empty state flow for every async action