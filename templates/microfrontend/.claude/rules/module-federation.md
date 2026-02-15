---
paths:
  - "**/vite.config.ts"
  - "**/package.json"
  - "**/@module-federation/**"
---

# Module Federation Conventions

This microfrontend template uses Module Federation v2 with Vite for runtime-independent micro-applications.

## Overview

The architecture consists of:
- **Host shell** (`apps/host/`) — Main application that loads and orchestrates remotes
- **Remote applications** (`apps/remote-*/`) — Independent micro-apps loaded at runtime
- **Shared packages** (`packages/`) — Common code shared via Module Federation singletons

## Configuration Patterns

### Host Configuration

✅ **Always configure shared dependencies with `eager: true`:**
```typescript
// apps/host/vite.config.ts
federation({
  name: 'host',
  remotes: {
    // Registered at runtime via route discovery
  },
  shared: [
    'react',
    'react-dom',
    'react-router',
    '@tanstack/react-query',
    '@repo/shared-types',
    '@repo/shared-utils', 
    '@repo/shared-ui',
    '@repo/shell-context'
  ],
})
```

**Rationale**: The host eagerly loads all shared libs to avoid async loading race conditions.

### Remote Configuration

✅ **Always configure shared dependencies with `eager: false`:**
```typescript
// apps/remote-example/vite.config.ts
federation({
  name: 'remoteExample',
  filename: 'remoteEntry.js',
  exposes: {
    './routeManifest': './src/routeManifest.ts',
  },
  shared: [
    // Same list as host, but all eager: false by default
    'react',
    'react-dom',
    'react-router',
    '@tanstack/react-query',
    '@repo/shared-types',
    '@repo/shared-utils',
    '@repo/shared-ui', 
    '@repo/shell-context'
  ],
})
```

**Rationale**: Remotes use the host's eagerly loaded shared dependencies.

### Bootstrap Pattern

✅ **Always use bootstrap pattern in remotes:**
```typescript
// apps/remote-example/src/index.ts
import('./bootstrap');

// apps/remote-example/src/bootstrap.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
```

**Rationale**: Ensures shared dependencies are loaded before the app starts.

## Singleton Requirements

### Framework Dependencies
✅ **Always include these framework singletons:**
- `react` — Core React library
- `react-dom` — DOM renderer
- `react-router` — Client-side routing
- `@tanstack/react-query` — Server state management

### Workspace Dependencies  
✅ **Always include all `@repo/*` packages as singletons:**
- `@repo/shared-types` — Common TypeScript interfaces
- `@repo/shared-utils` — Utility functions
- `@repo/shared-ui` — shadcn/ui components
- `@repo/shell-context` — Host ↔ remote communication

**Why singletons?** Prevents multiple instances of React, ensures single query client, shared state consistency.

## Port Conventions

✅ **Use standard port allocation:**
- Host: `5173` (dev), `4173` (preview)
- Remote 1: `5174` (dev), `4174` (preview) 
- Remote 2: `5175` (dev), `4175` (preview)
- etc.

**Configure as non-strict ports:**
```typescript
server: {
  port: 5174,
  strictPort: false, // Allow fallback ports
}
```

## Dynamic Remote Registration

❌ **Never hardcode remotes in host config:**
```typescript
// Bad
remotes: {
  'remote-example': {
    entry: 'http://localhost:5174/remoteEntry.js',
  },
}
```

✅ **Use runtime discovery via route manifests:**
```typescript
// Good - empty remotes, discovered at runtime
remotes: {
  // Remotes are registered dynamically via route discovery
}
```

**Rationale**: Enables adding/removing remotes without rebuilding the host.

## Environment Variables

✅ **Configure remote URLs via environment:**
```bash
# .env.example
VITE_REMOTE_EXAMPLE_URL=http://localhost:5174
VITE_REMOTE_DASHBOARD_URL=http://localhost:5175
```

Use in route loading:
```typescript
const REMOTE_EXAMPLE_URL = import.meta.env.VITE_REMOTE_EXAMPLE_URL || 'http://localhost:5174';
```

## Bundle Analysis

✅ **Verify singleton sharing works:**
```bash
# Remote dist should be <500KB due to shared deps
pnpm build
du -sh dist/  # Should show small bundle size
```

❌ **Large bundles indicate singleton issues** (>1MB suggests React/router are bundled instead of shared)

## Common Pitfalls

- 🚫 **Mismatched shared deps** — Host and remote MUST list identical shared dependencies
- 🚫 **Eager loading in remotes** — Only host should use `eager: true`
- 🚫 **Missing bootstrap** — Direct app import causes shared dep race conditions  
- 🚫 **Hardcoded remote URLs** — Use env vars and runtime discovery
- 🚫 **Version mismatches** — Shared deps should use workspace catalogs for version consistency

## Related Files

- [Shell Context patterns](.claude/rules/shell-context.md) — Communication between host and remotes
- [Route Registration patterns](.claude/rules/route-registration.md) — How remotes expose routes to host
- [pnpm workspace patterns](.claude/rules/pnpm.md) — Dependency management across packages