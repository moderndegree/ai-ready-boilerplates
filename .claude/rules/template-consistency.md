# Template Consistency Rules

When working on this repository, follow these rules to keep all 4 templates in sync where appropriate.

## Principle: Progressive Enhancement

Templates build on each other:
- `basic-spa` → `app` → `monorepo` → `microfrontend`

A pattern established in a lower tier should propagate to higher tiers **unless** there's an architectural reason to diverge.

## Shared Across All 4 Templates

These must be consistent:

### Technology Versions
- **React**: `catalog:` reference or exact version (e.g., `19.2.4`)
- **Vite**: `catalog:` or exact version (e.g., `7.3.1`)
- **TypeScript**: `catalog:` or exact version (e.g., `5.7.2`)
- **TailwindCSS**: `catalog:` or exact version (e.g., `4.1.18`)
- **Biome**: Latest stable (`0.x` or `1.x` depending on release status Feb 2026)
- **pnpm**: Exact version via `packageManager` field (e.g., `pnpm@9.15.4`)

When updating a version, update it in:
1. Monorepo/microfrontend: `pnpm-workspace.yaml` catalog
2. Basic-spa/app: `package.json` direct dependency
3. All `PLAN.md` and README.md references

### File Structure Patterns
- `src/app/` — Application entry point and layout
- `src/components/shared/` — Shared components (error-boundary.tsx, auth-guard.tsx, etc.)
- `src/components/ui/` — shadcn/ui Base UI components (app tier+)
- `src/lib/` — Utilities (utils.ts, query-client.ts, etc.)
- `src/styles/app.css` — Main stylesheet with Tailwind imports
- `src/theme/` — Theme tokens and brand overrides (app tier+)
- `src/features/` — Feature modules (app tier+)
- `src/vite-env.d.ts` — Vite types + ImportMetaEnv

### Config Files
- `vite.config.ts` — React plugin, Tailwind v4 plugin, vite-tsconfig-paths, test block (if Vitest)
- `tsconfig.json` — strict mode, path alias `@/*`, jsx: `react-jsx`
- `biome.json` — formatter (indent 2, single quotes, trailing commas), linter (recommended + React rules)
- `.gitignore` — node_modules, dist, .env.local, CLAUDE.local.md
- `.env.example` — `VITE_*` placeholder vars

### VS Code Workspace
- `.vscode/settings.json` — Biome formatter, format on save, Tailwind classRegex (app tier+)
- `.vscode/extensions.json` — Recommend biomejs.biome, bradlc.vscode-tailwindcss (app tier+)
- `.vscode/mcp.json` — context7, github, sequential-thinking, figma (+ playwright for app tier+)

### MCP Configs
- `.mcp.json` (Claude Code format) — Same servers as `.vscode/mcp.json`, using `mcpServers` key

### AI Instruction Files (Structure)
- `CLAUDE.md` — Root overview with `@.claude/CLAUDE.md` import
- `AGENTS.md` — Cross-agent instructions
- `.claude/CLAUDE.md` — Detailed project memory
- `.claude/rules/react.md` — React 19 conventions
- `.claude/rules/tailwindcss.md` — TailwindCSS v4patterns
- `.claude/rules/testing.md` (with `paths:` frontmatter) — Vitest + Testing Library conventions
- `.claude/rules/git-conventions.md` — Conventional commits, branch naming
- `.claude/rules/env-config.md` — .env patterns
- `.claude/rules/path-aliases.md` — @/ alias usage
- `.github/copilot-instructions.md` — Always-on Copilot instructions
- `.github/instructions/react.instructions.md` (with `applyTo` frontmatter) — React rules for Copilot
- `.github/instructions/tailwind.instructions.md` — Tailwind rules
- `.github/instructions/testing.instructions.md` — Testing rules

### Docker Setup
- `docker/Dockerfile` — Multi-stage build (node:22-slim → nginx:stable-alpine)
- `docker/nginx.conf` — SPA fallback routing (`try_files $uri /index.html`), gzip, cache headers
- `docker/.dockerignore` — node_modules, dist, .git, .env.local

### CI/CD
- `.github/workflows/ci.yml` — lint, type-check, test, build
- Uses `pnpm/action-setup@v4` + `actions/setup-node@v4` with `cache: 'pnpm'`
- `pnpm install --frozen-lockfile` for reproducible builds

### Scripts (package.json)
- `"dev": "vite"` (or workspace equivalent in monorepo/MF)
- `"build": "tsc --noEmit && vite build"`
- `"preview": "vite preview"`
- `"lint": "biome check ."`
- `"format": "biome format --write ."`
- `"test": "vitest"` (or pnpm -r in monorepo)
- `"test:e2e": "playwright test"` (app tier+)

## Tier-Specific Patterns

### `basic-spa` → `app` Differences
When copying from `basic-spa` to `app`, **add**:
- React Router v7, TanStack Query
- shadcn/ui Base UI components (`components.json`, `src/components/ui/`)
- Theming (`src/theme/tokens.css`, `brand-default/example.css`)
- Feature-based structure (`src/features/`)
- Playwright E2E (`e2e/`, `playwright.config.ts`)
- Husky + lint-staged (`.husky/pre-commit`)
- AuthGuard component
- Skills (`.github/skills/create-component/`, `create-feature/`)
- AI rules (`shadcn-baseui.md`, `branding-theming.md`)

### `app` → `monorepo` Differences
When copying from `app` to `monorepo`, **restructure**:
- Move app code to `apps/web/`
- Extract shared code to `packages/shared-types`, `packages/shared-utils`, `packages/shared-ui`
- Add `pnpm-workspace.yaml` with catalogs
- Add `tsconfig.base.json` extended by all packages
- Add `.npmrc` with strict peer dependencies
- Update scripts to use `pnpm -r` (workspace-aware)
- Update CI to run workspace commands
- Add `create-package` skill
- Add `pnpm.md` AI rule

### `monorepo` → `microfrontend` Differences
When copying from `monorepo` to `microfrontend`, **add**:
- `@module-federation/vite` to host and remotes
- Rename `apps/web` → `apps/host`
- Create `apps/remote-example`
- Add `packages/shell-context` (ShellProvider, useShell)
- Add route registration types to `packages/shared-types`
- Configure MF singletons in both host and remote (all `@repo/*` + framework deps)
- Host: `eager: true`, Remote: `eager: false`
- Remote: bootstrap pattern (`index.ts → import('./bootstrap')`)
- Remote: StandaloneShellProvider for standalone dev
- Remote: routeManifest.ts export
- Host: route-builder.ts, resilient-load.ts
- Host: ShellProvider wraps entire app in layout.tsx
- AI rules (`module-federation.md`, `shell-context.md`, `route-registration.md`)
- Skills (`create-remote-app`)

## When to Diverge

It's **okay** to break consistency when:
- A lower tier doesn't need the complexity (e.g., `basic-spa` doesn't need Playwright)
- A higher tier has a fundamentally different architecture (e.g., monorepo has `packages/` and `apps/`, others don't)
- The pattern is tier-specific (e.g., Module Federation config only in `microfrontend`)

**Always document divergences** in the relevant AI instruction files so future maintainers understand the rationale.

## Propagation Checklist

When making a change that affects multiple templates:

- [ ] Identify which tiers need the change (all 4, or subset?)
- [ ] Implement in the lowest affected tier first
- [ ] Propagate upward (basic-spa → app → monorepo → microfrontend)
- [ ] Update AI instruction files in each affected template
- [ ] Run verification for each changed template (lint, type-check, test, build)
- [ ] Update `PLAN.md` checkboxes
- [ ] Commit with a descriptive conventional commit message

## Verification Commands (Run After Changes)

```bash
# Single template
cd templates/<template-name>
pnpm install --frozen-lockfile
pnpm tsc --noEmit && pnpm lint && pnpm test --run && pnpm build

# All templates
pnpm validate

# Check @base-ui/react is installed
cd templates/<template-name>
pnpm ls -r 2>&1 | grep -qi "@base-ui/react" && echo "✓ @base-ui/react present"
```

## Common Inconsistencies to Avoid

❌ **Different Biome rules** across templates — Keep `biome.json` identical
❌ **Mixed TailwindCSS config styles** — Always use `@theme` in CSS, never `tailwind.config.js`
❌ **Inconsistent path alias setup** — Always use `vite-tsconfig-paths` plugin + `tsconfig.json` paths
❌ **Different import styles** — Always use `@/` for intra-app imports (e.g., `import { cn } from '@/lib/utils'`)
❌ **MCP server divergence** — Keep context7, github, sequential-thinking, figma in all templates; add playwright only in app tier+
❌ **Different .gitignore entries** — Core entries (node_modules, dist, .env.local, CLAUDE.local.md) must be identical

## Style Guide

### TypeScript
- Always use `interface` over `type` for object shapes (unless union/intersection needed)
- Always use function declarations for components: `function MyComponent() {}`
- Always type props explicitly: `interface MyComponentProps { ... }`
- Never use `any` — use `unknown` and narrow

### React
- Always use functional components (no class components)
- Always use named exports for components
- Always use `React.FC` sparingly (prefer explicit return type)
- Always use`"react-jsx"` transform (not `"react"`)

### File Naming
- Components: PascalCase (e.g., `ErrorBoundary.tsx`, `AuthGuard.tsx`)
- Utilities: kebab-case (e.g., `api-client.ts`, `use-media-query.ts`)
- Config: lowercase (e.g., `vite.config.ts`, `biome.json`)
- AI files: lowercase with hyphens (e.g., `shell-context.md`)

### Directory Naming
- kebab-case for directories (e.g., `src/components/shared/`, `src/features/example/`)

## Special Cases

### shadcn/ui Components
- Install components via `npx shadcn@latest add <component>` CLI
- Components use Base UI primitives via `@base-ui/react`
- `components.json` is generated by `npx shadcn@latest init`
- Use `base-nova` style with `neutral` base color

### Module Federation Singletons
In `microfrontend` template:
- Host and remote must list **identical** shared dependencies
- Host: `eager: true` for all
- Remote: `eager: false` for all
- Include: `react`, `react-dom`, `react-router`, `@tanstack/react-query`, all `@repo/*` packages
- Use `requiredVersion: "0.0.0"` for workspace packages

### pnpm Catalogs
In `monorepo` and `microfrontend`:
- Define all shared external deps in `pnpm-workspace.yaml` `catalog:` section
- Packages reference via `"react": "catalog:"` in their `package.json`
- Internal deps always use `workspace:*` protocol

## When You Spot An Inconsistency

1. **Don't silently fix it** — Understand if it's intentional or a bug
2. **Check PLAN.md decisions** — See if there's documented rationale
3. **Check `.claude/CLAUDE.md` in that template** — May be documented there
4. **If it's a bug**: Fix all instances across templates
5. **If it's intentional**: Document it in the relevant `.claude/rules/*.md` file
6. **Update this file** — Add to "When to Diverge" section if needed
