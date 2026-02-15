---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
  - "tsconfig.json"
  - "vite.config.ts"
---
# Path Alias Conventions

This project uses the `@/` path alias for clean, maintainable imports.

## Configuration

### tsconfig.json

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### vite.config.ts

```ts
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [
    tsconfigPaths(), // Reads paths from tsconfig.json
  ],
});
```

**Why vite-tsconfig-paths?** Vite doesn't natively understand TypeScript path mappings. This plugin bridges the gap.

## Usage

### ✅ Always Use @/ for Intra-App Imports

```tsx
// Components
import { App } from '@/app/App';
import { Button } from '@/components/Button';

// Styles
import '@/styles/app.css';

// Utilities
import { cn } from '@/lib/utils';
import { fetchUser } from '@/lib/api';

// Types
import type { User } from '@/types/user';

// Config
import { env } from '@/lib/env';
```

### ❌ Avoid Relative Imports

```tsx
// Bad - brittle, hard to refactor
import { App } from '../../../app/App';
import { Button } from '../../components/Button';
import { cn } from '../../../lib/utils';
```

**Rationale**: Relative imports break when files move. Path aliases are location-independent.

## Import Patterns

### External Packages First

```tsx
// 1. React and external packages
import { useState } from 'react';
import { render, screen } from '@testing-library/react';

// 2. Internal aliases (@/)
import { App } from '@/app/App';
import { Button } from '@/components/Button';
import '@/styles/app.css';

// 3. Relative imports (only for co-located files)
import { helper } from './helper';

// 4. Types (grouped with above categories)
import type { User } from '@/types/user';
```

**Note**: Biome will auto-sort imports when you run `pnpm format`.

### When to Use Relative Imports

Relative imports are OK for files in the **same directory**:

```tsx
// src/lib/api.ts
import { parseResponse } from './utils'; // OK - same folder
import { env } from '@/lib/env'; // Better - explicit path
```

## File Structure and Aliases

### Typical Mapping

| Alias | Actual Path | Purpose |
|-------|-------------|---------|
| `@/app/*` | `src/app/*` | Application entry point |
| `@/components/*` | `src/components/*` | Reusable components |
| `@/lib/*` | `src/lib/*` | Utilities, helpers, clients |
| `@/styles/*` | `src/styles/*` | CSS files |
| `@/types/*` | `src/types/*` | TypeScript type definitions |
| `@/test/*` | `src/test/*` | Test utilities |

### Example Directory Structure

```
src/
├── app/
│   ├── main.tsx              import from '@/app/main'
│   └── App.tsx               import from '@/app/App'
├── components/
│   ├── Button.tsx            import from '@/components/Button'
│   └── Card.tsx              import from '@/components/Card'
├── lib/
│   ├── utils.ts              import from '@/lib/utils'
│   ├── api.ts                import from '@/lib/api'
│   └── env.ts                import from '@/lib/env'
├── styles/
│   └── app.css               import '@/styles/app.css'
├── types/
│   └── user.ts               import type { User } from '@/types/user'
└── test/
    └── setup.ts              import from '@/test/setup'
```

## Benefits of Path Aliases

### 1. Refactoring-Proof

```tsx
// If you move Button.tsx to a subfolder, these imports still work:
import { Button } from '@/components/Button';
import { Button } from '@/components/ui/Button'; // after move

// But relative imports break:
import { Button } from '../../components/Button'; // broken after move!
```

### 2. Cleaner Code

```tsx
// Before (relative)
import { fetchUser } from '../../../lib/api';
import { formatDate } from '../../../lib/utils';
import { User } from '../../../types/user';

// After (alias)
import { fetchUser } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import type { User } from '@/types/user';
```

### 3. Better IDE Support

TypeScript and IDEs understand path aliases:
- Autocomplete works correctly
- Go-to-definition jumps to the right file
- Rename refactoring updates all imports

## Testing Imports

Path aliases work in tests too:

```tsx
// src/app/App.test.tsx
import { render, screen } from '@testing-library/react';
import { App } from '@/app/App'; // ✓ works
import { Button } from '@/components/Button'; // ✓ works
```

**Why?** Vitest uses the same Vite config, so `vite-tsconfig-paths` applies to tests.

## CSS Imports

### ✅ Use @/ for Global Styles

```tsx
// src/app/main.tsx
import '@/styles/app.css';
```

### Component-Scoped Styles (if using CSS modules)

```tsx
// src/components/Button.tsx
import styles from './Button.module.css'; // Relative OK for co-located CSS
```

## Troubleshooting

### "Cannot find module '@/...'"

1. Check `tsconfig.json` has `paths` configured
2. Check `vite.config.ts` has `tsconfigPaths()` plugin
3. Restart VS Code / TS server
4. Run `pnpm install` to ensure `vite-tsconfig-paths` is installed

### IDE Not Recognizing Alias

```bash
# Restart TypeScript server in VS Code
Cmd+Shift+P → "TypeScript: Restart TS Server"
```

### Build Error with Alias

Ensure `vite-tsconfig-paths` is in `devDependencies`:

```json
{
  "devDependencies": {
    "vite-tsconfig-paths": "^6.1.1"
  }
}
```

## Common Pitfalls

- 🚫 Mixing `@/` and relative imports randomly
- 🚫 Using relative imports for cross-folder imports
- 🚫 Forgetting to add `vite-tsconfig-paths` plugin
- 🚫 Using `@/` for external packages (they don't need it)
- 🚫 Creating multiple aliases (`@lib`, `@components`, etc.) — keep it simple with one `@/`

## Related Files

- [tsconfig.json](../../tsconfig.json) — Path alias configuration
- [vite.config.ts](../../vite.config.ts) — vite-tsconfig-paths plugin
- [React conventions](.claude/rules/react.md) — Component import patterns
