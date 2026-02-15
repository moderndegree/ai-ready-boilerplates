# Remote Example Microfrontend

This is an example remote application for the microfrontend architecture using Module Federation.

## Overview

This remote demonstrates:

- **Module Federation Integration**: Exposes components and routes to the host shell
- **Shell Services**: Uses authentication, theme, navigation, and notification services from the host
- **Route Registration**: Dynamically registers routes via `routeManifest.ts`
- **Singleton Dependencies**: Shares React, Router, Query, and all `@repo/*` packages with the host
- **Standalone Mode**: Can run independently with mock shell services for development

## Architecture

### Module Federation Configuration

- **Name**: `remoteExample`
- **Exposes**: `./routeManifest` — Route manifest for host discovery
- **Shared**: All framework dependencies (React, React Router, TanStack Query) + workspace packages
- **Eager Loading**: `false` (host loads eagerly, remotes load lazily)

### Shell Services

This remote consumes services from the host via `@repo/shell-context`:

- **Authentication**: User info, roles, authorization checks
- **Theme**: Theme mode, colors, theming controls
- **Navigation**: Routing, history navigation
- **Notifications**: Toast notifications with severity levels

### Routes

The remote exposes these routes via its route manifest:

- `/example` — Main feature overview
- `/example/details` — Detailed view
- `/example/settings` — Admin-only settings page (role-based access)

## Development

### Standalone Mode

Run the remote independently with mock shell services:

```bash
pnpm dev
```

Open [http://localhost:5174](http://localhost:5174)

### Integrated with Host

1. Start the host shell: `cd ../host && pnpm dev`
2. Start this remote: `pnpm dev`
3. Configure the host to consume this remote (see host README)

The host will dynamically load this remote's routes.

## Scripts

- `pnpm dev` — Start dev server (standalone mode)
- `pnpm build` — Build for production
- `pnpm preview` — Preview production build
- `pnpm lint` — Lint code with Biome
- `pnpm format` — Format code with Biome
- `pnpm typecheck` — Type-check with TypeScript
- `pnpm test` — Run unit tests with Vitest

## Technology Stack

- **React 19** — UI framework with Compiler optimizations
- **React Router v7** — Client-side routing
- **TanStack Query v5** — Server state management
- **Vite 7** — Build tool
- **@module-federation/vite** — Module Federation for Vite
- **TypeScript 5.7** — Type safety
- **Biome** — Linting and formatting
- **Vitest** — Unit testing

## Shared Dependencies

This remote shares the following with the host (singleton mode):

- `react`, `react-dom`
- `react-router`
- `@tanstack/react-query`
- `@repo/shared-types`
- `@repo/shared-utils`
- `@repo/shared-ui`
- `@repo/shell-context`

**Important**: These dependencies are loaded from the host at runtime, not bundled with the remote.

## Adding Features

1. **Create a new component** in `src/features/`
2. **Export it** from the feature module
3. **Register it** in `src/routeManifest.ts`
4. **Update the vite config** to expose the component if needed

Example:

```typescript
// src/features/NewFeature.tsx
export function NewFeature() {
  const { notification } = useShell();
  // ... component code
}

// src/routeManifest.ts
{
  path: '/example/new',
  componentPath: './features/NewFeature',
  meta: {
    title: 'New Feature',
    icon: 'Star',
  },
}
```

## Role-Based Access

Routes can require specific roles:

```typescript
{
  path: '/example/admin',
  componentPath: './features/AdminPanel',
  meta: {
    title: 'Admin Panel',
    requiredRoles: ['admin'], // Only admins can access
  },
}
```

The host's router will enforce these role requirements.

## Deployment

Build the remote:

```bash
pnpm build
```

The output in `dist/` can be deployed independently. The host will load it at runtime via the Module Federation remote entry.

**Key files**:
- `dist/remoteEntry.js` — Module Federation entry point
- `dist/assets/` — Code-split chunks

## Troubleshooting

### Remote doesn't load in host

1. Check that the remote is running (`pnpm dev`)
2. Verify the host's MF config has the correct remote URL
3. Check browser console for CORS or network errors
4. Ensure shared dependencies match between host and remote

### Shared dependency version mismatch

1. All shared deps must have matching versions in host and remote
2. Check `pnpm-workspace.yaml` catalogs for version definitions
3. Run `pnpm install` in workspace root to sync versions

### Build size is too large

1. Verify singletons are configured correctly (should NOT bundle shared deps)
2. Check `dist/` folder size — should be <500KB for this example
3. Run `pnpm build` and inspect the output

Expected bundle size with proper singletons: **~200-300KB**

## Learn More

- [Module Federation Docs](https://module-federation.io/)
- [Vite Module Federation Plugin](https://github.com/module-federation/vite)
- [React Router v7](https://reactrouter.com/)
- [TanStack Query](https://tanstack.com/query)

