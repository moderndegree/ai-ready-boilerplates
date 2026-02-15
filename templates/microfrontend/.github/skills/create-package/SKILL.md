---
name: create-package
description: Scaffold a new shared package in the monorepo workspace
user-invokable: true
---

# Create Package Skill

This skill guides you through creating a new shared package in the pnpm workspace.

## Prerequisites

- This is a monorepo template (`templates/monorepo/` or `templates/microfrontend/`)
- `pnpm-workspace.yaml` exists with `packages/*` in the workspace config
- `tsconfig.base.json` exists at root

## Process

### 1. Determine Package Name and Purpose

Ask the user:
- **Package name** (e.g., `shared-config`, `shared-validators`, `ui-components`)
- **Purpose** (e.g., "Shared API client utilities", "Form validation schemas")

Package naming convention: `@repo/<name>` (e.g., `@repo/shared-config`)

### 2. Create Package Directory

```bash
mkdir -p packages/<name>
cd packages/<name>
```

### 3. Create package.json

```json
{
  "name": "@repo/<name>",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "exports": {
    ".": "./src/index.ts"
  },
  "scripts": {
    "lint": "biome check .",
    "format": "biome format --write .",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {},
  "devDependencies": {
    "@biomejs/biome": "catalog:",
    "typescript": "catalog:"
  }
}
```

**Key points:**
- Name: `@repo/` prefix (scoped package)
- Version: `0.0.0` (internal package, version doesn't matter)
- Private: `true` (prevents accidental publishing)
- Type: `"module"` (ESM)
- Exports: Points to `src/index.ts` (barrel export pattern)
- Dependencies: Add as needed, use `catalog:` for external deps, `workspace:*` for internal

### 4. Create tsconfig.json

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

### 5. Create Source Structure

```bash
mkdir -p src
touch src/index.ts
```

**For utility packages:**
```
packages/<name>/
├── src/
│   ├── index.ts         # Barrel export
│   ├── helpers/         # Helper functions
│   │   └── example.ts
│   └── types.ts         # TypeScript types
├── package.json
└── tsconfig.json
```

**For UI component packages:**
```
packages/<name>/
├── src/
│   ├── index.ts         # Barrel export
│   ├── components/      # React components
│   │   └── Button.tsx
│   └── lib/
│       └── utils.ts
├── package.json
├── tsconfig.json
└── components.json      # If using shadcn/ui
```

**For type-only packages:**
```
packages/<name>/
├── src/
│   └── index.ts         # Type definitions
├── package.json
└── tsconfig.json
```

### 6. Create Barrel Export (src/index.ts)

**Example for utility package:**
```typescript
// src/index.ts
export * from './helpers/example';
export * from './types';
```

**Example for component package:**
```typescript
// src/index.ts
export { Button } from './components/Button';
export { Input } from './components/Input';
export * from './lib/utils';
```

**Example for type-only package:**
```typescript
// src/index.ts
export interface User {
  id: string;
  name: string;
  email: string;
}

export type UserRole = 'admin' | 'user' | 'guest';
```

### 7. Link Package in Workspace

From the monorepo root:

```bash
pnpm install
```

This will:
- Link the new package in the workspace
- Install its dependencies
- Make it available to other packages

### 8. Verify Package Resolution

```bash
pnpm ls -r | grep @repo/<name>
```

Should show the package listed.

### 9. Add Package as Dependency (if needed)

If another package needs to use this new package:

**In the consuming package's package.json:**
```json
{
  "dependencies": {
    "@repo/<name>": "workspace:*"
  }
}
```

Then run:
```bash
pnpm install
```

### 10. Add Tests (if applicable)

**For packages with logic (not just types):**

1. Add vitest to devDependencies:
```json
{
  "devDependencies": {
    "vitest": "catalog:"
  }
}
```

2. Create `vitest.config.ts`:
```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
  },
});
```

3. Add test script to package.json:
```json
{
  "scripts": {
    "test": "vitest"
  }
}
```

4. Create test files:
```typescript
// src/helpers/example.test.ts
import { describe, it, expect } from 'vitest';
import { myHelper } from './example';

describe('myHelper', () => {
  it('should work correctly', () => {
    expect(myHelper('input')).toBe('expected');
  });
});
```

## Common Package Types

### Shared Types Package

Purpose: TypeScript interfaces and types used across multiple apps/packages.

```typescript
// packages/shared-types/src/index.ts
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ApiResponse<T> {
  data: T;
  error?: string;
  status: number;
}
```

Dependencies: None (types only)

### Shared Utils Package

Purpose: Utility functions, hooks, helpers.

```typescript
// packages/shared-utils/src/hooks/use-debounce.ts
import { useEffect, useState } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// packages/shared-utils/src/index.ts
export { useDebounce } from './hooks/use-debounce';
```

Dependencies:
```json
{
  "dependencies": {
    "react": "catalog:"
  }
}
```

### Shared UI Package

Purpose: Reusable React components (shadcn/ui, theme tokens).

```typescript
// packages/shared-ui/src/components/Button.tsx
import { Button as BaseButton } from '@base-ui/react/Button';

export function Button({ children, ...props }) {
  return <BaseButton {...props}>{children}</BaseButton>;
}

// packages/shared-ui/src/index.ts
export { Button } from './components/Button';
export { cn } from './lib/utils';
```

Dependencies:
```json
{
  "dependencies": {
    "react": "catalog:",
    "@base-ui/react": "catalog:",
    "class-variance-authority": "catalog:",
    "tailwind-merge": "catalog:",
    "clsx": "catalog:"
  }
}
```

### Shared Config Package

Purpose: Shared configuration (env parsers, feature flags).

```typescript
// packages/shared-config/src/env.ts
import { z } from 'zod';

export const envSchema = z.object({
  API_URL: z.string().url(),
  NODE_ENV: z.enum(['development', 'production', 'test']),
});

export const env = envSchema.parse(import.meta.env);

// packages/shared-config/src/index.ts
export { env } from './env';
```

Dependencies:
```json
{
  "dependencies": {
    "zod": "catalog:"
  }
}
```

## Verification

After creating the package:

1. **Install succeeds:**
   ```bash
   pnpm install
   ```

2. **Package is linked:**
   ```bash
   pnpm ls -r | grep @repo/<name>
   ```

3. **Type-check passes:**
   ```bash
   pnpm --filter @repo/<name> typecheck
   ```

4. **Lint passes:**
   ```bash
   pnpm --filter @repo/<name> lint
   ```

5. **Can be imported in apps:**
   ```typescript
   // apps/web/src/app/App.tsx
   import { Something } from '@repo/<name>';
   ```

6. **Workspace-wide validation:**
   ```bash
   pnpm -r tsc --noEmit
   pnpm lint
   pnpm test --run
   ```

## Common Issues

### "Cannot find module '@repo/<name>'"

**Cause**: Package not linked in workspace.

**Fix**: Run `pnpm install` at root.

### "Package not found in workspace"

**Cause**: `pnpm-workspace.yaml` doesn't include `packages/*`.

**Fix**: Add to `pnpm-workspace.yaml`:
```yaml
packages:
  - 'packages/*'
```

### "Type errors when importing"

**Cause**: Missing `exports` field in package.json or incorrect path.

**Fix**: Ensure `package.json` has:
```json
{
  "exports": {
    ".": "./src/index.ts"
  }
}
```

### "Circular dependency detected"

**Cause**: Package A depends on B, B depends on A.

**Fix**: Refactor to extract shared code into a third package, or redesign dependency graph.

## Related

- [pnpm Conventions](.claude/rules/pnpm.md) — workspace protocol, catalogs
- [Template Consistency](../../../../.claude/rules/template-consistency.md) — cross-template patterns

