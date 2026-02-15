---
name: create-remote-app
description: Create a new microfrontend remote application
user-invokable: true
---

# Create Remote App Skill

Creates a new microfrontend remote application with proper Module Federation configuration, shell context integration, and route registration.

## Usage

```
/create-remote-app <remote-name>
```

**Example:**
```
/create-remote-app user-management
```

This creates `apps/remote-user-management/` with full microfrontend integration.

## What This Skill Creates

### 1. App Structure
```
apps/remote-<name>/
├── src/
│   ├── app/
│   │   ├── App.tsx           # Main app with shell integration
│   │   └── main.tsx          # Entry point
│   ├── features/
│   │   └── <Name>Feature.tsx # Example feature component
│   ├── routeManifest.ts      # Route definitions for host
│   ├── bootstrap.tsx         # Bootstrap pattern implementation
│   ├── index.ts             # MF entry point
│   └── vite-env.d.ts        # Type definitions
├── package.json             # Dependencies + scripts
├── vite.config.ts           # Module Federation config
├── tsconfig.json            # TypeScript config
├── biome.json              # Linting config
├── index.html              # Development HTML
└── README.md               # Usage instructions
```

### 2. Module Federation Configuration

**vite.config.ts:**
- **Singletons:** All shared dependencies with `eager: false`
- **Exposes:** `./routeManifest` for host discovery
- **Bootstrap:** Proper async loading pattern
- **Ports:** Auto-assigned (5175, 5176, etc.)

**Key singleton dependencies:**
- `react`, `react-dom`, `react-router`
- `@tanstack/react-query`
- All `@repo/*` workspace packages
- `@repo/shell-context` for host communication

### 3. Shell Context Integration

**App.tsx pattern:**
```tsx
import { StandaloneShellProvider, useShell } from '@repo/shell-context';

function App() {
  const shell = useShell();
  
  // Standalone development mode
  if (!shell) {
    return (
      <StandaloneShellProvider>
        <AppContent />
      </StandaloneShellProvider>
    );
  }
  
  // Running in host
  return <AppContent />;
}
```

**Features can use shell services:**
```tsx
function UserFeature() {
  const shell = useShell();
  
  if (!shell) return <div>Loading...</div>;
  
  return (
    <div>
      <h1>Welcome, {shell.auth.user?.name}</h1>
      <button onClick={() => shell.notification.success('Hello!')}>
        Test Notification
      </button>
    </div>
  );
}
```

### 4. Route Registration

**routeManifest.ts:**
```typescript
import type { RouteManifest } from '@repo/shared-types';

export const routeManifest: RouteManifest = {
  remoteId: 'remote<Name>',
  basePath: '/<kebab-name>',
  version: '1.0.0',
  routes: [
    {
      path: '/<kebab-name>',
      componentPath: './features/<Name>Feature',
      meta: {
        title: '<Name>',
        icon: 'Box',
        description: '<Name> feature',
        order: 100,
      },
    },
  ],
};
```

### 5. Bootstrap Pattern

**index.ts:**
```typescript
import('./bootstrap');
```

**bootstrap.tsx:**
```typescript
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';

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

## Implementation Steps

### 1. Generate App Structure
- Create `apps/remote-<name>/` directory
- Copy template files from `apps/remote-example/`
- Replace placeholder names with actual remote name
- Update package.json name and scripts
- Assign next available port numbers

### 2. Configure Module Federation
- Update `vite.config.ts` with unique remote name
- Configure singletons (eager: false for all shared deps)
- Expose `./routeManifest` entry point
- Set up proper dev/preview ports

### 3. Set Up Route Manifest
- Create `src/routeManifest.ts` with proper structure
- Use appropriate basePath (`/<kebab-case-name>`)
- Configure route metadata (title, icon, description)
- Set unique remoteId

### 4. Create Feature Component
- Generate example feature in `src/features/`
- Integrate with shell context (useShell hook)
- Show authentication state, notifications
- Include loading state for shell unavailable

### 5. Update Workspace Configuration
- Add remote to root workspace (if using pnpm workspaces)
- Update host's environment variables example
- Add remote URL to `.env.example`

### 6. Create README
- Document how to run the remote standalone
- Explain integration with host application
- Include development and deployment instructions

## Host Integration

After creating the remote, update the host:

### 1. Environment Variables
```bash
# apps/host/.env.example
VITE_REMOTE_<UPPER_NAME>_URL=http://localhost:<port>
```

### 2. Route Discovery
The host automatically discovers routes via environment URLs:
```typescript
// Host will load: import(`${VITE_REMOTE_<UPPER_NAME>_URL}/routeManifest`)
```

### 3. Development Setup
```bash
# Terminal 1: Start host
cd apps/host && pnpm dev

# Terminal 2: Start remote  
cd apps/remote-<name> && pnpm dev

# Navigate to host, remote routes automatically available
```

## Verification Checklist

After creating the remote:

- [ ] Remote runs standalone: `cd apps/remote-<name> && pnpm dev`
- [ ] Bootstrap pattern works (no shared dependency errors)
- [ ] Shell context integration (mock services in standalone)
- [ ] Route manifest exports correctly
- [ ] Module Federation exposes routeManifest
- [ ] Host can discover and load remote routes
- [ ] Singletons configured correctly (small bundle size)
- [ ] TypeScript compilation passes
- [ ] Biome linting passes

## Common Pitfalls

- 🚫 **Wrong singleton config** — Must match host exactly, `eager: false`
- 🚫 **Missing bootstrap** — Direct imports cause shared dep race conditions  
- 🚫 **No StandaloneShellProvider** — Remote won't work in development
- 🚫 **Incorrect routeManifest export** — Must be exposed via Module Federation
- 🚫 **Port conflicts** — Ensure unique ports for each remote
- 🚫 **Missing shell null checks** — Components crash when shell unavailable

## Related Documentation

- Module Federation configuration patterns
- Shell context integration guide  
- Route registration conventions
- Workspace dependency management