# Web App

The main web application for the monorepo. This app consumes shared packages from the `packages/` directory.

## Technology Stack

- **React 19.2** with React Compiler
- **Vite 7.3** for build tooling
- **React Router 7** for routing
- **TanStack Query 6** for server state management
- **shadcn/ui** with Base UI components (via `@repo/shared-ui`)
- **TailwindCSS v4** with CSS-first configuration
- **TypeScript** with strict mode
- **Biome** for linting and formatting

## Shared Packages

This app depends on the following workspace packages:

- `@repo/shared-types` — Shared TypeScript types
- `@repo/shared-utils` — Shared utilities and hooks
- `@repo/shared-ui` — Shared UI components and theme

## Getting Started

### From Workspace Root

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run from this directory
cd apps/web
pnpm dev
```

### Scripts

```bash
# Development
pnpm dev              # Start Vite dev server (port 5173)

# Building
pnpm build            # Type-check + build for production
pnpm preview          # Preview production build locally

# Testing
pnpm test             # Run unit tests with Vitest
pnpm test:e2e         # Run E2E tests with Playwright

# Code Quality
pnpm lint             # Run Biome linter
pnpm format           # Format code with Biome
pnpm typecheck        # Run TypeScript compiler (no emit)
```

## Project Structure

```
apps/web/
├── src/
│   ├── app/              # Application entry point and layout
│   │   ├── main.tsx     # React root
│   │   ├── App.tsx      # Main app component
│   │   └── pages/       # Route components
│   ├── components/      # Local app-specific components
│   ├── features/        # Feature modules
│   ├── lib/            # App-specific utilities
│   │   └── query-client.ts  # TanStack Query config
│   └── styles/         # Global styles
│       └── app.css     # Main stylesheet
├── e2e/                # Playwright E2E tests
├── docker/             # Docker configuration
│   ├── Dockerfile
│   └── nginx.conf
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript config (extends workspace)
└── package.json
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_TITLE=My App
```

All environment variables must be prefixed with `VITE_` to be exposed to the client.

Type them in `src/vite-env.d.ts`:

```typescript
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_APP_TITLE: string;
}
```

## Theming

The app uses the shared theme from `@repo/shared-ui`. Theme tokens are defined in:

- `packages/shared-ui/src/theme/tokens.css` — Core design tokens
- `packages/shared-ui/src/theme/brand-default.css` — Default brand overrides
- `packages/shared-ui/src/theme/brand-example.css` — Example brand overrides

To customize the theme, create a new brand CSS file and import it in `src/styles/app.css`.

## Docker

Build and run with Docker:

```bash
# Build image
docker build -f docker/Dockerfile -t web-app .

# Run container
docker run -p 8080:80 web-app
```

The app will be served via nginx on port 80 (mapped to 8080 on host).

## CI/CD

GitHub Actions workflows at `.github/workflows/` run:

- Linting (Biome)
- Type checking (TypeScript)
- Unit tests (Vitest)
- E2E tests (Playwright)
- Production build

## Adding Dependencies

```bash
# Add to this app only
pnpm add <package>

# Add to all packages (use catalogs)
# Edit ../../pnpm-workspace.yaml catalog section first
pnpm add <package> # then reference via "catalog:" in package.json
```

## Workspace Commands

Run commands across all packages:

```bash
# From workspace root
pnpm -r exec biome check .    # Lint all packages
pnpm -r exec tsc --noEmit      # Type-check all
pnpm -r test                   # Test all packages
```

## Learn More

- [Root README](../../README.md) — Monorepo overview
- [Shared UI Package](../../packages/shared-ui/README.md) — Component library
- [TailwindCSS v4 Docs](https://tailwindcss.com/docs) — Styling
- [React Router Docs](https://reactrouter.com/) — Routing
- [TanStack Query Docs](https://tanstack.com/query/) — Server state
