# Testing Guide

## Test Stack

| Tool | Role |
|------|------|
| Jest 30 | Test runner and assertion library |
| React Testing Library | Render components and query the DOM |
| `@testing-library/user-event` | Simulate realistic user interactions |
| `@testing-library/jest-dom` | Custom DOM matchers (`toBeInTheDocument`, `toBeDisabled`, …) |
| `identity-obj-proxy` | Stub CSS/SCSS modules (returns class name as-is) |
| `ts-jest` | TypeScript compilation for test files |

---

## Running Tests

```bash
# Run all tests once
npm run test

# Interactive watch mode (re-runs affected tests on save)
npm run test:watch

# Generate an HTML/JSON coverage report
npm run test:coverage
```

Coverage output is written to `./coverage/`.

---

## Test File Locations

Tests live co-located with the code they test, inside `__tests__/` sub-folders:

```
src/
├── utils/__tests__/
│   ├── validators.test.ts
│   └── formatters.test.ts
├── services/__tests__/
│   └── bookmarkService.test.ts
└── components/
    └── atoms/
        ├── Button/__tests__/Button.test.tsx
        └── Input/__tests__/Input.test.tsx
```

---

## What Is Tested

### Unit tests — pure functions

| File | Coverage |
|------|----------|
| `validators.ts` | `isValidUrl`, `validateBookmarkForm`, `hasValidationErrors` |
| `formatters.ts` | `extractDomain`, `truncate`, `parseTags`, `formatRelativeTime` |
| `bookmarkService.ts` | `createBookmark`, `updateBookmarkById`, `deleteBookmarkById`, `toggleBookmarkFavorite` |

### Component tests — rendered DOM

| Component | What is verified |
|-----------|-----------------|
| `Button` | Renders label, calls `onClick`, disabled state, `aria-busy` on load, variant class, left icon |
| `Input` | Label association, error message, `aria-invalid`, `onChange`, hint text, required asterisk |

---

## Writing a New Test

```tsx
// src/components/atoms/Badge/__tests__/Badge.test.tsx
import { render, screen } from '@testing-library/react';
import { Badge } from '../Badge';

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>React</Badge>);
    expect(screen.getByText('React')).toBeInTheDocument();
  });
});
```

### Key conventions

- **Describe blocks** match the component or function name.
- **It strings** describe behaviour from the user's perspective.
- Prefer **`getByRole`** and **`getByLabelText`** over `getByTestId` — they test accessibility too.
- Use **`userEvent`** (async) for user interactions rather than `fireEvent`.
- **Mock `uuid`** in any test that calls `createBookmark`:  
  ```ts
  jest.mock('uuid', () => ({ v4: () => 'test-uuid' }));
  ```
- **Mock `localStorage`** automatically via `jest-environment-jsdom`.

---

## Configuration Notes

- `jest.config.ts` — sets `jsdom` environment, maps `@/` alias, proxies CSS modules.
- `jest.setup.ts` — imports `@testing-library/jest-dom` matchers globally.
- `transformIgnorePatterns` is set to allow `uuid` (ESM package) to be transpiled by `ts-jest`.
