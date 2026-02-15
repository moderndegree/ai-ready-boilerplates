# Basic SPA Template — Project Memory

Comprehensive context for Claude Code when working with this React single-page application boilerplate.

## Purpose

This is a **minimal SPA boilerplate** for rapid prototyping, landing pages, and small applications. It includes modern tooling without the complexity of routing, server state management, or UI component libraries.

## Structure

```
basic-spa/
├── src/
│   ├── app/
│   │   ├── main.tsx          # Entry point, renders root
│   │   ├── App.tsx            # Main App component
│   │   └── App.test.tsx       # App component tests
│   ├── styles/
│   │   └── app.css            # TailwindCSS imports + @theme config
│   ├── test/
│   │   └── setup.ts           # Vitest setup, imports jest-dom
│   └── vite-env.d.ts          # Vite types + ImportMetaEnv interface
├── .claude/                   # Claude Code AI instructions
├── .github/                   # Copilot instructions + CI
├── .vscode/                   # VS Code settings + MCP config
├── vite.config.ts             # Vite + Vitest configuration
├── tsconfig.json              # TypeScript strict mode + path alias
├── biome.json                 # Linter + formatter config
├── package.json               # Dependencies and scripts
├── .env.example               # Example environment variables
└── index.html                 # HTML entry point

```

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.x | UI library with built-in Compiler |
| Vite | 7.3.x | Build tool + dev server |
| TypeScript | 5.7.x | Static typing with strict mode |
| TailwindCSS | 4.1.x | Utility-first CSS with CSS-first config |
| Biome | 1.9.x | All-in-one linter + formatter |
| Vitest | 2.1.x | Unit testing framework |
| Testing Library | 16.x | React testing utilities |
| pnpm | 9.15.x | Fast, disk-efficient package manager |

## Common Workflows

### Starting Development

```bash
# Install dependencies (first time only)
pnpm install

# Start dev server (http://localhost:5173)
pnpm dev

# In another terminal: run tests in watch mode
pnpm test
```

### Adding a New Component

1. Create file in `src/components/` (if you create this directory)
2. Use function declaration with named export
3. Create co-located test file: `ComponentName.test.tsx`
4. Import using `@/` alias: `import { ComponentName } from '@/components/ComponentName'`

Example:
```tsx
// src/components/Button.tsx
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

function Button({ children, onClick }: ButtonProps) {
  return (
    <button 
      type="button" 
      onClick={onClick}
      className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
    >
      {children}
    </button>
  );
}

export { Button };
```

### Running Tests

```bash
# Run all tests once
pnpm vitest run

# Watch mode (re-runs on file changes)
pnpm test

# With coverage
pnpm vitest run --coverage
```

### Building for Production

```bash
# Type-check + build
pnpm build

# Preview production build locally
pnpm preview

# Deploy the dist/ folder to your hosting platform
```

### Linting and Formatting

```bash
# Check for issues
pnpm lint

# Auto-fix formatting
pnpm format
```

## Patterns & Conventions

### 📁 File Organization

- **`src/app/`** — Application entry point and main component
- **`src/styles/`** — CSS files, TailwindCSS configuration
- **`src/test/`** — Test utilities and setup
- **Components** — Can live in `src/components/` or feature folders
- **Tests** — Co-located with components: `ComponentName.test.tsx`

### 🧩 Component Architecture

- **Function declarations only** — `function MyComponent() {}`
- **Named exports** — `export { MyComponent }`
- **Explicit prop types** — `interface MyComponentProps { ... }`
- **No `React.FC`** — Prefer explicit return type or none
- **Hooks at top** — All `useState`, `useEffect`, etc. before any logic

### 🎨 Styling Approach

- **TailwindCSS v4** — CSS-first configuration via `@theme` in `app.css`
- **oklch colors** — Use `oklch(L C H)` for P3 wide-gamut support
- **Brand tokens** — Defined in `@theme` block with `--color-brand-*` vars
- **Utility classes** — Apply directly to JSX elements
- **No inline styles** — Use Tailwind utilities instead

### 🧪 Testing Patterns

- **Co-located tests** — `ComponentName.test.tsx` next to `ComponentName.tsx`
- **Testing Library** — Use `screen` queries, avoid manual querying
- **Prefer `getByRole`** — Better accessibility, less brittle than test IDs
- **User events** — Use `@testing-library/user-event` for interactions
- **Test behavior, not implementation** — Focus on what users see/do

### 📦 Dependency Management

- **pnpm** — Fast, strict, space-efficient
- **Exact versions** — For predictable builds
- **devDependencies** — Build tools, linters, test frameworks
- **dependencies** — Runtime code (React, React DOM)

## Quick Reference

### Common Commands

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start dev server at http://localhost:5173 |
| `pnpm build` | Type-check + build for production |
| `pnpm preview` | Preview production build locally |
| `pnpm test` | Run tests in watch mode |
| `pnpm vitest run` | Run tests once (CI mode) |
| `pnpm lint` | Check for linting errors |
| `pnpm format` | Auto-format code with Biome |

### File Locations

| What | Where |
|------|-------|
| Entry point | `src/app/main.tsx` |
| Root component | `src/app/App.tsx` |
| Styles | `src/styles/app.css` |
| Env types | `src/vite-env.d.ts` |
| Test setup | `src/test/setup.ts` |
| Build output | `dist/` |
| Config files | Root directory |

### Import Patterns

```tsx
// External packages
import { useState } from 'react';
import { render, screen } from '@testing-library/react';

// Internal with @/ alias
import { App } from '@/app/App';
import '@/styles/app.css';

// Types
import type { MyType } from '@/types';
```

## Known Limitations

### No Routing
This is a single-page app. For multi-page navigation, use the **app** tier template which includes React Router v7.

### No UI Component Library
No shadcn/ui or other component library. For full design systems, use the **app** tier.

### No Server State Management
No TanStack Query or SWR. For data-heavy apps, use the **app** tier which includes TanStack Query.

### No E2E Tests
Only unit tests with Vitest. For Playwright E2E tests, use the **app** tier.

## Next Actions

1. **Read the README** — User-facing documentation with setup instructions
2. **Browse `.claude/rules/`** — Specific conventions for React, TailwindCSS, testing, etc.
3. **Check `.vscode/mcp.json`** — MCP server configuration for AI tooling
4. **Start building** — Run `pnpm dev` and begin adding your features

## Upgrading to Higher Tiers

If your project grows beyond a simple SPA:
- **→ app** tier: Adds routing, TanStack Query, shadcn/ui, Playwright E2E
- **→ monorepo** tier: Adds pnpm workspaces for shared packages
- **→ microfrontend** tier: Adds Module Federation for distributed architecture

See the main repository README for comparison and migration guides.
