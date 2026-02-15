---
applyTo:
  - "templates/microfrontend/**/vite.config.ts"
  - "templates/microfrontend/**/package.json"
---

# Module Federation Conventions

This microfrontend template uses Module Federation v2 with Vite for runtime-independent micro-applications.

## Key Patterns

### Host Configuration
Always configure shared dependencies with `eager: true`:
```typescript
// apps/host/vite.config.ts
federation({
  name: 'host',
  remotes: {
    // Registered dynamically via route discovery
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

### Remote Configuration
Always configure shared dependencies with `eager: false` (default):
```typescript
// apps/remote-*/vite.config.ts
federation({
  name: 'remoteName',
  filename: 'remoteEntry.js',
  exposes: {
    './routeManifest': './src/routeManifest.ts',
  },
  shared: [
    // Same list as host, all eager: false by default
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

## Bootstrap Pattern

Always use bootstrap pattern in remotes:
```typescript
// index.ts
import('./bootstrap');

// bootstrap.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<StrictMode><App /></StrictMode>);
}
```

## Singleton Requirements

### Framework Singletons
Always include:
- `react` — Core library
- `react-dom` — DOM renderer
- `react-router` — Client routing
- `@tanstack/react-query` — Server state

### Workspace Singletons
All `@repo/*` packages:
- `@repo/shared-types` — Common interfaces
- `@repo/shared-utils` — Utilities
- `@repo/shared-ui` — shadcn/ui components
- `@repo/shell-context` — Host ↔ remote communication

## Port Conventions
- Host: `5173` (dev), `4173` (preview)
- Remotes: `5174+` (dev), `4174+` (preview)
- Use `strictPort: false` for fallback

## Environment Variables
```bash
# .env.example
VITE_REMOTE_EXAMPLE_URL=http://localhost:5174
VITE_REMOTE_DASHBOARD_URL=http://localhost:5175
```

## Avoid These Mistakes
- Never hardcode remotes in host config — use runtime discovery
- Never use `eager: true` in remotes — only host should be eager
- Never skip bootstrap pattern — causes shared dependency race conditions
- Never mismatched shared dependencies — host and remote lists must be identical

## Bundle Verification
Remote bundles should be <500KB due to singleton sharing:
```bash
pnpm build
du -sh dist/  # Should be small
```