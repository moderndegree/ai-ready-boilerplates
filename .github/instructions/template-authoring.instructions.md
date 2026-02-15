---
applyTo:
  - "templates/**/*.{ts,tsx,js,jsx}"
  - "templates/**/*.json"
  - "templates/**/*.md"
  - "templates/**/vite.config.ts"
  - "templates/**/biome.json"
  - "templates/**/tsconfig.json"
  - "templates/**/package.json"
  - "templates/**/components.json"
---
# Template Authoring Conventions

When editing files inside `templates/` directories, follow these conventions.

## Cross-Template Consistency

### Shared Patterns (Apply to All 4 Templates)
- **Biome only** — Never add ESLint or Prettier configs
- **TailwindCSS v4** — Always use `@theme` in CSS, never `tailwind.config.js`
- **shadcn/ui via CLI** — Install components with `npx shadcn@latest add <component>`, uses Base UI primitives via `@base-ui/react`
- **Function declarations** — Components are `function MyComponent() {}`, not arrow functions
- **Path alias** — Use `@/` for all imports (e.g., `import { cn } from '@/lib/utils'`)
- **TypeScript strict mode** — No `any` types, always narrow `unknown`

### Propagation Rule
When changing a shared pattern:
1. Start in `basic-spa` (lowest tier)
2. Propagate upward: `app` → `monorepo` → `microfrontend`
3. Test each tier after changes

## Component Conventions

### React Components
```tsx
// ✅ Good
interface MyComponentProps {
  title: string;
  onClick?: () => void;
}

function MyComponent({ title, onClick }: MyComponentProps) {
  return (
    <button type="button" onClick={onClick} className="btn">
      {title}
    </button>
  );
}

export { MyComponent };
```

```tsx
// ❌ Bad
const MyComponent: React.FC<{ title: string }> = ({ title }) => (
  <button onClick={...}>{title}</button>
);
export default MyComponent;
```

### File Naming
- Components: PascalCase (`ErrorBoundary.tsx`, `AuthGuard.tsx`)
- Utilities: kebab-case (`api-client.ts`, `use-media-query.ts`)
- Types: kebab-case (`route-types.ts`, `shell-types.ts`)
- Tests: `<name>.test.ts` or `<name>.spec.ts`

## Import Patterns

### Always Use Path Alias
```tsx
// ✅ Good
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import type { User } from '@/types/user-types';
```

```tsx
// ❌ Bad
import { cn } from '../../../lib/utils';
import { Button } from '../../components/ui/button';
```

### Import Order (Biome Auto-Sorts)
1. External packages (React, react-router, etc.)
2. Internal aliased imports (`@/...`)
3. Relative imports (`./...`)
4. Type imports (grouped with above)

## TailwindCSS Patterns

### Use CSS-First Config
```css
/* ✅ Good — src/styles/app.css or src/theme/tokens.css */
@import 'tailwindcss';

@theme {
  --color-brand-primary: oklch(0.56 0.24 264);
  --color-brand-secondary: oklch(0.72 0.18 142);
  --font-sans: 'Inter', system-ui, sans-serif;
  --radius-base: 0.5rem;
}
```

```js
// ❌ Bad — Never create tailwind.config.js
export default {
  theme: {
    extend: {
      colors: { ... }
    }
  }
}
```

### Use Semantic Color Tokens (App Tier+)
```tsx
// ✅ Good
<button className="bg-brand-primary text-on-brand hover:bg-brand-primary-hover">
  Click me
</button>
```

```tsx
// ❌ Bad (hardcoded colors)
<button className="bg-blue-600 text-white hover:bg-blue-700">
  Click me
</button>
```

## shadcn/ui Components

### Install Via CLI
```bash
# ✅ Good — Install components via shadcn CLI
npx shadcn@latest add button
npx shadcn@latest add dialog input
```

### Component Imports
```tsx
// ✅ Good — Use @base-ui/react subpath imports (installed by shadcn CLI)
import { Button } from '@base-ui/react/button';
import { Dialog } from '@base-ui/react/dialog';
```

```tsx
// ❌ Bad — Don't import from individual @radix-ui/* packages
import { Slot } from '@radix-ui/react-slot';  // NEVER
```

## TypeScript Conventions

### Interfaces Over Types
```tsx
// ✅ Good
interface User {
  id: string;
  name: string;
}

interface UserWithEmail extends User {
  email: string;
}
```

```tsx
// ❌ Bad (unless you need unions/intersections)
type User = {
  id: string;
  name: string;
};
```

### Avoid Any
```tsx
// ✅ Good
function handleError(error: unknown) {
  if (error instanceof Error) {
    console.error(error.message);
  }
}
```

```tsx
// ❌ Bad
function handleError(error: any) {  // NEVER
  console.error(error.message);
}
```

## Config File Conventions

### package.json Scripts
Standard across all templates:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "lint": "biome check .",
    "format": "biome format --write .",
    "test": "vitest"  // app tier+
  }
}
```

### vite.config.ts
```ts
// ✅ Good — Always include these
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    tsconfigPaths(),  // Enables @/ alias
  ],
});
```

### biome.json
Keep consistent across all templates:
```json
{
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2,
    "lineWidth": 100
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true,
      "a11y": { "recommended": true },
      "complexity": { "recommended": true },
      "correctness": { "recommended": true },
      "nursery": { "recommended": true },
      "performance": { "recommended": true },
      "security": { "recommended": true },
      "style": { "recommended": true },
      "suspicious": { "recommended": true }
    }
  }
}
```

## Module Federation Patterns (Microfrontend Template Only)

### Host Configuration
```ts
// apps/host/vite.config.ts
import federation from '@module-federation/vite';

export default defineConfig({
  plugins: [
    federation({
      name: 'host',
      remotes: {
        remote1: 'remote1@http://localhost:5001/mf-manifest.json',
      },
      shared: {
        react: { singleton: true, eager: true, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true, eager: true, requiredVersion: '^19.0.0' },
        '@repo/shell-context': { singleton: true, eager: true, requiredVersion: '0.0.0' },
      },
    }),
  ],
});
```

### Remote Configuration
```ts
// apps/remote/vite.config.ts
export default defineConfig({
  plugins: [
    federation({
      name: 'remote1',
      filename: 'remoteEntry.js',
      exposes: {
        './routes': './src/routeManifest.ts',
      },
      shared: {
        react: { singleton: true, eager: false, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true, eager: false, requiredVersion: '^19.0.0' },
        '@repo/shell-context': { singleton: true, eager: false, requiredVersion: '0.0.0' },
      },
    }),
  ],
});
```

**Key differences**:
- Host: `eager: true` (loads immediately)
- Remote: `eager: false` (waits for host)
- Both: `singleton: true` for framework deps

### Route Registration
```ts
// apps/remote/src/routeManifest.ts
import type { RouteManifest } from '@repo/shared-types';

export const routeManifest: RouteManifest = {
  routes: [
    {
      path: '/remote/home',
      componentModule: () => import('./features/home/home-page'),
      meta: { title: 'Remote Home', requiresAuth: false },
    },
  ],
};
```

## pnpm Workspace Patterns (Monorepo/Microfrontend)

### Internal Dependencies
```json
// packages/shared-utils/package.json
{
  "name": "@repo/shared-utils",
  "dependencies": {
    "@repo/shared-types": "workspace:*"  // ✅ workspace protocol
  }
}
```

### External Dependencies (Catalogs)
```yaml
# pnpm-workspace.yaml
catalog:
  react: 19.2.4
  vite: 7.3.1
  typescript: 5.7.2
```

```json
// package.json
{
  "dependencies": {
    "react": "catalog:"  // ✅ references catalog
  }
}
```

## Testing Conventions

### Vitest Unit Tests
```tsx
// ✅ Good — src/components/shared/button.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Button } from './button';

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

### Playwright E2E Tests
```ts
// ✅ Good — e2e/home.spec.ts
import { test, expect } from '@playwright/test';

test('home page loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /welcome/i })).toBeVisible();
});
```

## Git Conventions

### Commit Messages
```bash
# ✅ Good
feat(app): add protected route example
fix(basic-spa): correct @/ path alias resolution
chore: update React to 19.2.4
docs(microfrontend): clarify shell context usage
```

```bash
# ❌ Bad
Added feature
fix bug
update
```

### Branch Names
```bash
# ✅ Good
feature/add-route-guards
fix/button-click-handler
chore/update-dependencies
```

## AI Instruction File Patterns

### Template-Level CLAUDE.md
Must include:
- Purpose (2-3 sentences)
- Directory structure
- Technology stack table
- Common workflows (dev, add component, test, build)
- Patterns & conventions
- Quick reference tables
- Next actions

### Rule Files (Scoped with Frontmatter)
```markdown
---
paths:
  - "src/**/*.tsx"
  - "src/**/*.ts"
---
# React Conventions

[Rules go here]
```

### Copilot Instructions (Scoped with applyTo)
```markdown
---
applyTo:
  - "src/**/*.tsx"
  - "src/**/*.ts"
---
# React Conventions

[Rules go here, functionally identical to Claude version]
```

## Verification Before Committing

Run these commands in the template you modified:

```bash
cd templates/<name>

# Install deps
pnpm install --frozen-lockfile

# Type check
pnpm tsc --noEmit

# Lint
pnpm lint

# Test (app tier+)
pnpm test --run

# Build
pnpm build

# Check @base-ui/react is installed
pnpm ls | grep -qi "@base-ui/react" && echo "✓ @base-ui/react present"

# Smoke test dev server
pnpm dev
# Visit http://localhost:5173, verify app loads
```

## Common Mistakes to Avoid

❌ Adding `tailwind.config.js`
❌ Importing from `@radix-ui/*` instead of `@base-ui/react/*`
❌ Using `React.FC` for components
❌ Using arrow functions for components
❌ Using `any` type
❌ Forgetting `workspace:*` for internal deps (monorepo/MF)
❌ Forgetting to propagate changes to higher tiers
❌ Skipping verification commands
❌ Not updating AI instruction files after pattern changes

## Tier-Specific Additions

### basic-spa → app
**Add**:
- React Router v7, TanStack Query
- shadcn/ui Base UI components (`components.json`, `src/components/ui/`)
- Theme tokens (`src/theme/tokens.css`, `brand-default/example.css`)
- Feature structure (`src/features/`)
- Playwright E2E (`e2e/`, `playwright.config.ts`)
- Husky + lint-staged
- Skills (`.github/skills/create-component/`, `create-feature/`)

### app → monorepo
**Restructure**:
- Move app → `apps/web/`
- Extract shared → `packages/shared-types`, `shared-utils`, `shared-ui`
- Add `pnpm-workspace.yaml`, catalogs
- Add `tsconfig.base.json`
- Update scripts to use `pnpm -r`
- Add `create-package` skill

### monorepo → microfrontend
**Add**:
- `@module-federation/vite` to host and remotes
- Rename `apps/web` → `apps/host`
- Create `apps/remote-example`
- Add `packages/shell-context` (ShellProvider, useShell)
- Configure MF singletons (host: eager true, remote: eager false)
- Add route registration pattern (routeManifest export)
- Add resilient loading in host
- Add `create-remote-app` skill

## Quick Reference

| Pattern | Location |
|---------|----------|
| Path alias | `vite-tsconfig-paths` plugin + `tsconfig.json` paths |
| Tailwind config | `@theme` blocks in `src/styles/app.css` |
| Theme tokens | `src/theme/tokens.css` (app tier+) |
| Components | `src/components/shared/` or `src/components/ui/` |
| Features | `src/features/<name>/` (app tier+) |
| Tests | `src/**/*.test.tsx` (Vitest), `e2e/**/*.spec.ts` (Playwright) |
| Docs | `README.md`, `CLAUDE.md`, `.claude/CLAUDE.md` |

## When to Update This File

Update `template-authoring.instructions.md` when:
- A new cross-template pattern is established
- A technology is upgraded and usage changes
- A common mistake is identified
- A verification step is added or changed

Keep in sync with `.claude/rules/template-consistency.md`.
