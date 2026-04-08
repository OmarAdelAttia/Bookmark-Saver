# Getting Started

## Prerequisites

| Tool | Version |
|------|---------|
| Node.js | ≥ 18 |
| npm | ≥ 9 |

---

## Installation

```bash
# 1. Clone or navigate to the project directory
cd bookmark-saver

# 2. Install dependencies
npm install
```

---

## Running the Project

### Development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.  
The page hot-reloads whenever you save a file.

### Production build

```bash
npm run build    # compile and optimise
npm run start    # start the production server on port 3000
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js development server with hot reload |
| `npm run build` | Compile the application for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |
| `npm run format` | Auto-format all `.ts`, `.tsx`, `.scss` files with Prettier |
| `npm run format:check` | Check formatting without writing changes |
| `npm run test` | Run all Jest unit tests once |
| `npm run test:watch` | Run Jest in interactive watch mode |
| `npm run test:coverage` | Run tests and generate a coverage report |

---

## Environment

No environment variables are required.  
All data is persisted in the browser's `localStorage` under the key `bookmark-saver-bookmarks`.
