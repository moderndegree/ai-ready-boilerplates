---
paths:
  - ".env.example"
  - ".env.local"
  - "src/vite-env.d.ts"
  - "src/**/*.ts"
  - "src/**/*.tsx"
---
# Environment Variable Configuration

How to manage environment variables in this Vite + React application.

## VITE_ Prefix Requirement

### ✅ All Client-Side Env Vars Must Start with VITE_

```bash
# .env.example
VITE_API_URL=http://localhost:3000/api
VITE_APP_TITLE=My App
VITE_ENABLE_ANALYTICS=false
```

**Rationale**: Vite only exposes env vars prefixed with `VITE_` to the client bundle for security. This prevents accidentally leaking server-side secrets.

### ❌ Non-VITE_ Vars Are Not Accessible

```bash
# Bad - not accessible in client code
API_URL=http://localhost:3000/api
SECRET_KEY=abc123

# These will be `undefined` in import.meta.env
```

## File Structure

### .env.example (Committed)

```bash
# API Configuration
VITE_API_URL=http://localhost:3000/api

# App Configuration
VITE_APP_TITLE=React SPA
VITE_APP_DESCRIPTION=Minimal SPA boilerplate

# Feature Flags
VITE_ENABLE_ANALYTICS=false
```

**Purpose**: Template for required environment variables. Committed to version control.

### .env.local (Gitignored)

```bash
# API Configuration
VITE_API_URL=https://api.production.com

# App Configuration
VITE_APP_TITLE=My Production App

# Feature Flags
VITE_ENABLE_ANALYTICS=true

# API Keys (never commit!)
VITE_ANALYTICS_KEY=pk_live_abc123
```

**Purpose**: Local overrides and secrets. **Never commit this file.**

## Accessing Environment Variables

### ✅ Use import.meta.env

```tsx
// Access in any .ts/.tsx file
const apiUrl = import.meta.env.VITE_API_URL;
const appTitle = import.meta.env.VITE_APP_TITLE;
const analyticsEnabled = import.meta.env.VITE_ENABLE_ANALYTICS === 'true';

function App() {
  return (
    <div>
      <h1>{appTitle}</h1>
      <p>API: {apiUrl}</p>
    </div>
  );
}
```

### ❌ Don't Use process.env

```tsx
// Bad - doesn't work in Vite
const apiUrl = process.env.VITE_API_URL; // undefined!
```

**Rationale**: Vite uses `import.meta.env`, not Node.js `process.env`.

## Type Safety

### ✅ Define Types in vite-env.d.ts

```tsx
// src/vite-env.d.ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_APP_TITLE: string;
  readonly VITE_ENABLE_ANALYTICS: string; // "true" | "false"
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

**Benefits**:
- TypeScript autocomplete for env vars
- Compile-time checks for typos
- Documents required env vars

### ✅ Use Typed Access

```tsx
// Now TypeScript knows about your env vars
const apiUrl: string = import.meta.env.VITE_API_URL; // ✓ typed
const invalid = import.meta.env.VITE_NONEXISTENT; // ✗ TS error
```

## Environment Modes

Vite has built-in modes: `development`, `production`, `test`

### Check Current Mode

```tsx
if (import.meta.env.DEV) {
  console.log('Development mode');
}

if (import.meta.env.PROD) {
  // Production-only code
}

// Or check MODE directly
if (import.meta.env.MODE === 'test') {
  // Test-specific code
}
```

### Built-in Env Vars

Vite provides these automatically:
- `import.meta.env.MODE` — `"development"` | `"production"` | `"test"`
- `import.meta.env.DEV` — `true` in development
- `import.meta.env.PROD` — `true` in production
- `import.meta.env.BASE_URL` — Base path (default `/`)

## Loading Order

Vite loads env files in this order (later = higher priority):

1. `.env` — All environments
2. `.env.local` — All environments (gitignored)
3. `.env.[mode]` — Specific mode (e.g., `.env.production`)
4. `.env.[mode].local` — Specific mode (gitignored)

Example:
```bash
# .env (committed)
VITE_API_URL=http://localhost:3000/api

# .env.local (gitignored, overrides above)
VITE_API_URL=http://localhost:8000/api

# .env.production (committed, used in prod builds)
VITE_API_URL=https://api.production.com
```

## Boolean Values

### ✅ Parse String Booleans

```tsx
// Env vars are always strings
const analyticsEnabled = import.meta.env.VITE_ENABLE_ANALYTICS === 'true';
const debugMode = import.meta.env.VITE_DEBUG_MODE === 'true';

// Or use a helper
function parseEnvBoolean(value: string | undefined): boolean {
  return value === 'true';
}

const isEnabled = parseEnvBoolean(import.meta.env.VITE_SOME_FLAG);
```

### ❌ Don't Use Directly as Boolean

```tsx
// Bad - string "false" is truthy!
if (import.meta.env.VITE_ENABLE_ANALYTICS) {
  // This runs even when VITE_ENABLE_ANALYTICS="false"
}
```

## Default Values

### ✅ Provide Fallbacks

```tsx
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const appTitle = import.meta.env.VITE_APP_TITLE || 'React App';
const maxRetries = Number.parseInt(import.meta.env.VITE_MAX_RETRIES || '3', 10);
```

### ✅ Use Nullish Coalescing

```tsx
const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api';
```

## Security Best Practices

### ✅ Do

- Prefix all client-accessible vars with `VITE_`
- Use `.env.example` as a template (committed)
- Store secrets in `.env.local` (gitignored)
- Document required env vars in README
- Validate env vars at startup if critical

### ❌ Never

- Commit `.env.local` or any file with secrets
- Store API keys directly in code
- Expose server-side secrets to the client
- Use non-`VITE_` prefix for client vars

### ⚠️ Remember

All `VITE_*` variables are **embedded in the client bundle**. Anyone can see them by inspecting your JavaScript. Never put truly secret values (database passwords, private API keys) in VITE_ vars.

## Validation Example

```tsx
// src/lib/env.ts
function getEnvVar(key: keyof ImportMetaEnv): string {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const env = {
  apiUrl: getEnvVar('VITE_API_URL'),
  appTitle: getEnvVar('VITE_APP_TITLE'),
  analyticsEnabled: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
} as const;

// Usage
import { env } from '@/lib/env';
console.log(env.apiUrl);
```

## Common Pitfalls

- 🚫 Using `process.env` instead of `import.meta.env`
- 🚫 Forgetting `VITE_` prefix
- 🚫 Committing `.env.local` with secrets
- 🚫 Treating string "false" as boolean `false`
- 🚫 Not defining types in `vite-env.d.ts`
- 🚫 Hardcoding values that should be configurable

## Related Files

- [vite-env.d.ts](../src/vite-env.d.ts) — TypeScript env var definitions
- [.env.example](../../.env.example) — Example environment variables
- [.gitignore](../../.gitignore) — Includes `.env.local`
