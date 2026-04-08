# Architecture Overview

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | SASS (7-1 pattern, CSS Modules per component) |
| State | React Context + `useReducer`-style hooks |
| Persistence | `localStorage` via custom `useLocalStorage` hook |
| Testing | Jest 30 + React Testing Library |
| Formatting | Prettier |
| IDs | `uuid` v4 |

---

## Folder Structure

```
src/
├── app/                        # Next.js App Router entry points
│   ├── layout.tsx              # Root layout — imports global SASS
│   └── page.tsx                # Home page — mounts BookmarksPage template
│
├── components/                 # UI components (Atomic Design)
│   ├── atoms/                  # Smallest building blocks
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Textarea/
│   │   ├── Select/
│   │   └── Badge/
│   ├── molecules/              # Composed from atoms
│   │   ├── BookmarkCard/
│   │   ├── SearchBar/
│   │   └── CategoryFilter/
│   ├── organisms/              # Full UI sections
│   │   ├── Header/
│   │   ├── Toolbar/
│   │   ├── BookmarkForm/
│   │   ├── BookmarkList/
│   │   └── Modal/
│   └── templates/              # Full page layouts
│       └── BookmarksPage/
│
├── context/
│   └── BookmarkContext.tsx     # Global state provider + hook
│
├── hooks/
│   ├── useLocalStorage.ts      # Generic localStorage hook (cross-tab sync)
│   └── useBookmarks.ts         # CRUD operations + filtered list derivation
│
├── services/
│   └── bookmarkService.ts      # Pure functions: create/update/delete/toggle
│
├── types/
│   └── bookmark.ts             # All TypeScript interfaces and types
│
├── constants/
│   └── index.ts                # Categories, sort options, colour map, limits
│
├── utils/
│   ├── validators.ts           # Form validation logic
│   └── formatters.ts           # Date, URL, text helpers
│
└── styles/                     # Global SASS (7-1 pattern)
    ├── abstracts/
    │   ├── _variables.scss     # Design tokens (colors, spacing, typography…)
    │   ├── _mixins.scss        # Reusable SASS mixins
    │   └── _functions.scss     # Helper functions (rem, alpha, shade…)
    ├── base/
    │   ├── _reset.scss         # Modern CSS reset
    │   └── _typography.scss    # Global heading/body styles
    └── main.scss               # Entry point — forwards all partials

doc/                            # Project documentation
```

---

## Data Flow

```
localStorage
    ↓  (hydrated on mount via useLocalStorage hook)
useBookmarks (CRUD hook)
    ↓
BookmarkContext (adds UI state: search, category, sort, view mode)
    ↓
BookmarksPage template
    ├── Header  (search + add button)
    ├── Toolbar (category filter, sort, view toggle)
    └── BookmarkList → BookmarkCard × N
```

---

## Styling Strategy

- **Global tokens** live in `src/styles/abstracts/_variables.scss` and are the single source of truth for colours, spacing, radii, shadows, and breakpoints.
- **Global styles** (reset, typography, scrollbar) are imported once in `layout.tsx` via `main.scss`.
- **Component styles** use CSS Modules (`.module.scss`) and import only the abstracts they need via `@use`.
- No CSS utility class frameworks are used — all styles are custom.

---

## State Management

State is split into two layers:

| Layer | Location | Responsibility |
|-------|----------|----------------|
| Persistent data | `useLocalStorage` + `useBookmarks` | Bookmark CRUD, synced to localStorage |
| UI/view state | `BookmarkContext` | Search query, selected category, sort order, view mode, favorites filter |

Both layers are exposed through a single `useBookmarkContext()` hook, keeping component code clean.
