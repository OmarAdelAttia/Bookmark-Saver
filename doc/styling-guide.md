# Styling Guide

## Overview

Styling uses **SASS** with a simplified **7-1 pattern** for global tokens and **CSS Modules** for component-level styles.  
There is no CSS utility framework (no Tailwind, no Bootstrap).

---

## Global SASS Structure

```
src/styles/
├── abstracts/
│   ├── _variables.scss   ← design tokens
│   ├── _mixins.scss      ← reusable mixins
│   └── _functions.scss   ← helper functions
├── base/
│   ├── _reset.scss       ← modern CSS reset
│   └── _typography.scss  ← h1–h6, p, code defaults
└── main.scss             ← entry point (imported in layout.tsx)
```

`main.scss` is the **only SCSS file imported globally**. All component styles use CSS Modules.

---

## Design Tokens (`_variables.scss`)

| Category | Examples |
|----------|---------|
| Colors | `$color-primary`, `$color-danger`, `$color-neutral-100` … `$color-neutral-900` |
| Typography | `$font-size-xs` → `$font-size-4xl`, `$font-weight-regular` → `$font-weight-bold` |
| Spacing | `$space-1` (4px) → `$space-20` (80px) |
| Border radius | `$radius-sm` → `$radius-full` |
| Shadows | `$shadow-sm`, `$shadow-md`, `$shadow-lg`, `$shadow-card-hover` |
| Transitions | `$transition-fast` (150ms), `$transition-base` (200ms), `$transition-slow` (300ms) |
| Breakpoints | `$breakpoint-sm` (640px) → `$breakpoint-2xl` (1536px) |
| Z-index | `$z-dropdown` (100), `$z-modal` (200), `$z-tooltip` (300) |

---

## Mixins (`_mixins.scss`)

| Mixin | Description |
|-------|-------------|
| `respond-to($bp)` | Media query helper: `sm`, `md`, `lg`, `xl`, `2xl` |
| `flex-center` | `display:flex; align-items:center; justify-content:center` |
| `flex-between` | flex with `space-between` |
| `flex-start` | flex with `flex-start` |
| `flex-column` | vertical flex |
| `focus-ring` | accessible focus outline |
| `text-truncate` | single-line ellipsis overflow |
| `line-clamp($n)` | CSS line-clamp |
| `card-surface` | white card with border, border-radius, shadow |
| `hover-lift` | subtle translateY + shadow on hover (pointer devices only) |
| `input-base` | full-width styled input foundation |
| `button-base` | flex, focus-ring, transition button foundation |
| `container` | responsive centered container |
| `custom-scrollbar` | thin custom scrollbar |
| `visually-hidden` | a11y off-screen element |

---

## Writing a Component Style

```scss
// MyComponent.module.scss
@use '../../../styles/abstracts/variables' as *;
@use '../../../styles/abstracts/mixins' as *;

.wrapper {
  @include card-surface;
  padding: $space-4;

  @include respond-to('md') {
    padding: $space-6;
  }
}
```

### Rules

1. **Always use `@use` (not `@import`)** to bring in tokens.
2. Reference tokens via `$variable` — never hard-code values.
3. Keep component styles scoped to their own `.module.scss`.
4. Only import `abstracts/` partials in component modules (never `base/`).

---

## Responsive Design

All breakpoints are **mobile-first** (`min-width`):

```scss
// default → mobile
.grid {
  grid-template-columns: 1fr;

  @include respond-to('sm') {    // ≥ 640px
    grid-template-columns: repeat(2, 1fr);
  }

  @include respond-to('md') {    // ≥ 768px
    grid-template-columns: repeat(3, 1fr);
  }

  @include respond-to('lg') {    // ≥ 1024px
    grid-template-columns: repeat(4, 1fr);
  }
}
```

Use raw `@media (max-width: ...)` only when a mobile-last override is genuinely simpler:

```scss
// Hide sort label on tiny screens
.sortLabel {
  @media (max-width: #{$breakpoint-sm - 1px}) {
    display: none;
  }
}
```

---

## Touch / Pointer Device Patterns

Do **not** rely on `opacity: 0` + `:hover` alone — hover does not fire on touch screens.  
Use the `@media (hover: hover) and (pointer: fine)` query to target pointer devices only:

```scss
// ✅ Correct — invisible on pointer devices, always visible on touch
.actions {
  @media (hover: hover) and (pointer: fine) {
    opacity: 0;
    transition: opacity $transition-fast;

    .card:hover & { opacity: 1; }
  }

  @media (hover: none) {
    opacity: 1;
  }
}
```

---

## Responsive Behaviour per Component

| Component | Mobile | Desktop |
|-----------|--------|---------|
| **Header** | Two rows: brand+button / search | Single row: brand · search · button |
| **Modal** | Bottom sheet (slides up from bottom edge) | Centered dialog with backdrop |
| **BookmarkList grid** | 1 column | `auto-fill` min 260 px (sm) → 300 px (lg) |
| **BookmarkCard list** | Column layout | Row layout (md+) |
| **Toolbar controls** | Stacked (category row then sort+toggle row) | Single row |
| **CategoryFilter** | Horizontal scroll (no wrap) | Wraps naturally |
| **BookmarkForm actions** | Full-width stacked buttons | Inline right-aligned |
| **Add Bookmark button** | Icon-only (xs), shows label (sm+) | Full label |

---

## Key Patterns

### Bottom-sheet modal on mobile

```scss
.overlay {
  align-items: flex-end; // sheet at bottom on mobile

  @include respond-to('sm') {
    align-items: center; // centered dialog on sm+
  }
}

.panel {
  border-radius: $radius-xl $radius-xl 0 0; // rounded top only on mobile

  @include respond-to('sm') {
    border-radius: $radius-xl; // all corners on sm+
  }
}
```

### Horizontal scroll strip (CategoryFilter)

The category-filter row is inside a scrollable wrapper with negative margin bleed so pills reach the screen edge on mobile:

```scss
.categoryRow {
  overflow-x: auto;
  margin-inline: calc(-1 * $space-4);
  padding-inline: $space-4;

  @include respond-to('md') {
    margin-inline: 0;
    padding-inline: 0;
  }
}
```
