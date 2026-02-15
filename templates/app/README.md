# Basic SPA Template

A minimal, production-ready React starter with Vite, TypeScript, TailwindCSS v4, and Biome. Perfect for landing pages, prototypes, and simple single-page applications.

## Quick Start

### Using tiged (Recommended)

```bash
npx tiged <your-repo-path>/templates/basic-spa my-app
cd my-app
pnpm install
pnpm dev
```

### Manual Setup

1. Copy this template directory to your project location
2. Initialize git if needed: `git init`
3. Install dependencies: `pnpm install`
4. Start development: `pnpm dev`

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.x | UI library with built-in Compiler |
| Vite | 7.3.x | Build tool and dev server |
| TypeScript | 5.9.x | Type safety |
| TailwindCSS | 4.1.x | Utility-first CSS framework |
| Biome | 1.9.x | Fast linter and formatter |
| Vitest | 2.1.x | Unit testing framework |
| Testing Library | 16.3.x | React component testing |

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server on http://localhost:5173 |
| `pnpm build` | Type-check and build for production |
| `pnpm preview` | Preview production build locally |
| `pnpm lint` | Run Biome linter |
| `pnpm format` | Format code with Biome |
| `pnpm test` | Run tests in watch mode |
| `pnpm vitest run` | Run tests once |

## Project Structure

```
basic-spa/
├── src/
│   ├── app/                    # Application entry point
│   │   ├── main.tsx           # React root
│   │   ├── App.tsx            # Main component
│   │   └── App.test.tsx       # Example tests
│   ├── components/            # React components
│   │   └── shared/           # Shared utilities
│   │       └── error-boundary.tsx
│   ├── styles/               # Styles
│   │   └── app.css          # Tailwind imports + custom CSS
│   ├── test/                # Test utilities
│   │   └── setup.ts         # Test setup
│   └── vite-env.d.ts        # Type definitions
├── docker/                   # Docker configuration
│   ├── Dockerfile           # Multi-stage build
│   ├── nginx.conf           # Nginx config with SPA routing
│   └── .dockerignore
├── .github/
│   ├── workflows/
│   │   └── ci.yml           # CI pipeline
│   ├── copilot-instructions.md  # GitHub Copilot instructions
│   └── instructions/        # File-scoped Copilot rules
├── .claude/                 # Claude Code instructions
│   ├── CLAUDE.md           # Project memory
│   └── rules/              # Domain-specific rules
├── .vscode/
│   ├── mcp.json            # MCP servers for AI tooling
│   ├── settings.json       # Editor settings
│   └── extensions.json     # Recommended extensions
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── biome.json              # Biome linter/formatter config
├── .env.example            # Environment variable template
└── README.md               # This file
```

## Configuration

### Path Alias

Import from `src/` using the `@/` alias:

```tsx
import { ErrorBoundary } from '@/components/shared/error-boundary';
import { cn } from '@/lib/utils';
```

Configured in:
- `tsconfig.json` → `compilerOptions.paths`
- `vite.config.ts` → `vite-tsconfig-paths` plugin

### Environment Variables

Create `.env.local` for local development (gitignored):

```env
VITE_API_URL=https://api.example.com
VITE_APP_TITLE=My App
```

Access via `import.meta.env.VITE_*` (typed in `vite-env.d.ts`).

### TailwindCSS

This template uses **TailwindCSS v4** with **CSS-first configuration**:

- Config lives in `src/styles/app.css` using `@theme` blocks
- Uses **oklch** color space for wider P3 gamut support
- No `tailwind.config.js` file

Example theme customization:

```css
@theme {
  --color-primary: oklch(0.56 0.24 264);
  --font-sans: "Inter", system-ui, sans-serif;
  --breakpoint-3xl: 1920px;
}
```

### Code Quality

**Biome** handles both linting and formatting (replaces ESLint + Prettier):

- Runs automatically on save (if VS Code extensions installed)
- Import sorting built-in
- Zero-config to start

## AI Tooling Support

This template includes comprehensive instructions for AI assistants:

### Claude Code
- `.claude/CLAUDE.md` — Project overview and patterns
- `.claude/rules/` — Domain-specific conventions (React, Tailwind, testing, etc.)

### GitHub Copilot
- `.github/copilot-instructions.md` — Always-on instructions
- `.github/instructions/` — File-type scoped rules

### MCP Servers
- `context7` — Live documentation indexing
- `github` — GitHub API access
- `sequential-thinking` — Complex reasoning
- `figma` — Design-to-code

Configure tokens in `.vscode/mcp.json` (VS Code) or `.mcp.json` (Claude Code).

## Testing

### Unit Tests (Vitest + Testing Library)

Co-locate tests with components:
- `App.tsx` → `App.test.tsx`

Run tests:
```bash
pnpm test          # Watch mode
pnpm vitest run    # Run once
```

Query priority:
1. `getByRole` (accessibility-first)
2. `getByLabelText` (forms)
3. `getByText` (content)
4. `getByTestId` (last resort)

Use `@testing-library/user-event` for interactions:
```tsx
const user = userEvent.setup();
await user.click(button);
```

## Docker Deployment

### Build Image

```bash
docker build -f docker/Dockerfile -t my-app .
```

### Run Container

```bash
docker run -p 8080:80 my-app
```

App will be served at http://localhost:8080

### How it Works

Multi-stage build:
1. **Stage 1 (builder)**: Install deps, build with Vite
2. **Stage 2 (production)**: Copy built files to nginx, serve with SPA fallback routing

nginx.conf includes:
- SPA fallback (`try_files $uri /index.html`)
- Gzip compression
- Static asset caching (1 year)
- Security headers

## CI/CD

GitHub Actions workflow runs on push/PR:
1. Lint with Biome
2. Type-check with TypeScript
3. Run tests with Vitest
4. Build with Vite

Configure in `.github/workflows/ci.yml`.

## Upgrading to Higher Tiers

This is the **Tier 1** template. For more features:

### → Tier 2: Full App (`templates/app/`)
Adds:
- React Router v7 (routing)
- TanStack Query (server state)
- shadcn/ui (component library, Base UI primitives via `@base-ui/react`)
- Playwright (E2E testing)
- Theme system (brand tokens)
- Husky + lint-staged (git hooks)

### → Tier 3: Monorepo (`templates/monorepo/`)
Adds:
- pnpm workspaces (`apps/` + `packages/`)
- Shared packages (`@repo/shared-types`, `@repo/shared-utils`, etc.)
- Centralized dependency catalogs

### → Tier 4: Microfrontend (`templates/microfrontend/`)
Adds:
- Module Federation (host + remote architecture)
- Shell context (cross-remote state)
- Route registration (dynamic navigation)

## Troubleshooting

### `Cannot find module '@/...'`
- Verify `vite-tsconfig-paths` is installed
- Check `tsconfig.json` has `paths: { "@/*": ["./src/*"] }`
- Restart TS server (VS Code: Cmd+Shift+P → "TypeScript: Restart TS Server")

### Biome Not Formatting
- Install `biomejs.biome` extension in VS Code
- Check `.vscode/settings.json` has Biome as default formatter
- Run `pnpm format` manually

### Tests Fail with Import Errors
- Verify path alias configured in Vite test config
- Check `vitest.config.ts` uses `vite-tsconfig-paths` plugin

## License

[Your License Here]

## Support

- [Your Documentation]
- [Your GitHub Issues]
- [Your Community]
