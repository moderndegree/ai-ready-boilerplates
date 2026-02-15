# AI-Ready Boilerplates — Detailed Project Memory

This file contains comprehensive context about the structure, patterns, and maintenance of this multi-template boilerplate repository for Claude Code.

## Repository Purpose

This is **not a library** — it's a collection of template starting points. Users don't `npm install` this package; they `npx tiged` a specific template subdirectory to scaffold a new project.

Each template is progressively more complex:
1. `basic-spa` — Minimal React + Vite + TailwindCSS (landing pages, prototypes)
2. `app` — Full-featured React app with routing, state, UI components, E2E tests (dashboards, SaaS apps)
3. `monorepo` — pnpm workspace with shared packages (teams, multi-app projects)
4. `microfrontend` — Module Federation with host/remote architecture (independently deployable micro-apps)

## Project Structure

```
/
├── .claude/                           # Meta AI instructions (for maintaining this repo)
│   ├── CLAUDE.md                      # This file
│   └── rules/
│       ├── template-consistency.md    # Rules for keeping templates in sync
│       └── ai-instructions-authoring.md
├── .github/
│   ├── copilot-instructions.md        # Meta Copilot instructions
│   └── instructions/
│       └── template-authoring.instructions.md
├── .vscode/                           # Workspace settings (Biome formatter, MCP servers)
│   ├── settings.json
│   ├── extensions.json
│   └── mcp.json
├── templates/
│   ├── basic-spa/                     # Each template is self-contained
│   │   ├── .claude/                   # Template-specific AI files
│   │   ├── .github/
│   │   ├── .vscode/
│   │   ├── src/
│   │   ├── vite.config.ts
│   │   └── package.json
│   ├── app/
│   ├── monorepo/
│   └── microfrontend/
├── PLAN.md                            # Implementation progress tracker
├── package.json                       # Root package (scripts for cross-template validation)
├── README.md                          # Template comparison, usage instructions
└── CLAUDE.md                          # Root-level overview (imports this file)
```

## Maintenance Workflows

### Common Commands

```bash
# Validate all templates (lint, type-check, test, build)
pnpm validate

# Test a single template
cd templates/app
pnpm install
pnpm lint && pnpm tsc --noEmit && pnpm test --run && pnpm build

# Check @base-ui/react is installed
cd templates/app
pnpm ls -r 2>&1 | grep -qi "@base-ui/react" && echo "✓ @base-ui/react present"
```

### When Adding a New Feature to a Template

1. **Determine which tiers need it** — Does it belong in all 4 templates, or only higher tiers?
2. **Implement in the lowest tier first** (e.g., `basic-spa` if applicable)
3. **Propagate upward** — Copy/adapt to `app`, then `monorepo`, then `microfrontend`
4. **Update AI instruction files** — Add relevant guidance to `.claude/rules/` and `.github/instructions/`
5. **Add verification** — Update or add tests, verification commands in PLAN.md
6. **Test all affected templates** — Run full validation on each
7. **Update PLAN.md** — Check off the task, note any deviations

### When Fixing a Bug

1. **Reproduce in the affected template(s)** — Confirm the issue exists
2. **Check if the bug exists in other templates** — Same pattern may be broken elsewhere
3. **Fix all instances** — Apply the fix consistently across templates
4. **Add a test if applicable** — Prevent regressions
5. **Document in PLAN.md** — Note the fix in case you need to resume later

## Template Conventions

### Shared Patterns Across All Templates

- **TypeScript strict mode** — `strict: true` in `tsconfig.json`
- **Biome for linting and formatting** — No ESLint, no Prettier. Configure in `biome.json`.
- **TailwindCSS v4** — CSS-first config with `@theme` block in `tokens.css`, no `tailwind.config.js`
- **Path alias `@/` → `./src/*`** — Via `vite-tsconfig-paths` plugin
- **Environment variables** — `.env.example` committed, `.env.local` gitignored, typed via `ImportMetaEnv` interface
- **VS Code workspace settings** — Biome as default formatter, format on save
- **MCP servers** — context7, github, sequential-thinking, figma (+ playwright in app/monorepo/MF)
- **AI instruction files** — Both `.claude/` and `.github/` formats for cross-tool compatibility
- **Docker support** — `docker/Dockerfile` (multi-stage node→nginx) + `docker/nginx.conf` (SPA fallback routing)
- **CI/CD** — `.github/workflows/ci.yml` with lint, type-check, test, build
- **Preview script** — `"preview": "vite preview"` for testing production builds locally

### Template-Specific Patterns

#### `basic-spa`
- Standalone app, no monorepo
- No routing library (just a single page)
- No UI component library (manual styling with Tailwind)
- Unit tests with Vitest only (no E2E)

#### `app`
- Adds React Router v7, TanStack Query, shadcn/ui (Base UI), theming
- Playwright E2E tests
- Husky + lint-staged for git hooks
- Feature-based directory structure (`src/features/`)
- Protected route pattern (`AuthGuard` component)

#### `monorepo`
- pnpm workspaces with `apps/` and `packages/`
- Shared packages: `@repo/shared-types`, `@repo/shared-utils`, `@repo/shared-ui`
- Catalogs for centralized dependency management in `pnpm-workspace.yaml`
- `.npmrc` with strict peer dependencies
- `tsconfig.base.json` extended by all packages
- Workspace-wide scripts (`pnpm -r` commands)

#### `microfrontend`
- Module Federation via `@module-federation/vite`
- Host shell app + example remote app
- Singleton config: all `@repo/*` packages + framework deps (react, react-dom, router, etc.)
- Eager loading: host uses `eager: true`, remotes use `eager: false`
- Bootstrap pattern: remotes use `index.ts → import('./bootstrap')` for standalone mode
- Shell context: `@repo/shell-context` provides `ShellProvider` + `useShell()` hook for cross-remote state
- Route registration: remotes expose `routeManifest`, host discovers and builds router at runtime
- Dynamic navigation: sidebar/nav reads route manifests for automatic menu generation

## Technology Stack Rationale

### React 19.x
- Latest stable as of Feb 2026
- React Compiler optimizations
- Improved Suspense and error boundaries
- Better Server Components support (future-proof)

### Vite 7.x
- 100x faster than webpack in dev
- ESM-native, no bundling in dev
- Built-in TypeScript support
- First-class React + TailwindCSS plugin ecosystem

### TailwindCSS v4
- CSS-first config via `@theme` block (no JS config file)
- oklch color space (wider P3 gamut)
- 3.5x faster builds
- Built-in container queries
- Native cascade layers

### Biome
- 100x faster than ESLint
- Single tool for linting + formatting (replaces ESLint + Prettier)
- Zero config to start
- Import sorting built-in
- Growing rapidly in adoption (Feb 2026: production-ready)

### shadcn/ui with Base UI (not Radix)
- Composable primitive components
- Lighter runtime than Radix
- Better accessibility API (WAI-ARIA compliant by default)
- React 19 optimized
- Copy-paste, not installed (full control over components)

### pnpm
- Fastest install times
- Strict dependency resolution (no phantom dependencies)
- Content-addressable store (saves disk space)
- Built-in workspace features (catalogs, filtering)
- Industry standard for monorepos as of 2025+

### Module Federation
- True runtime independence (remotes can be deployed independently)
- No rebuild when a remote changes
- Smaller bundle sizes via shared dependencies
- Scales to dozens of micro-apps without monolithic rebuilds

## AI Instruction File Architecture

### Two Parallel Systems

We maintain **both** Claude Code and GitHub Copilot instruction files for maximum compatibility. Content is equivalent, but format differs:

| Claude Code | GitHub Copilot | Purpose |
|-------------|----------------|---------|
| `.claude/CLAUDE.md` | `.github/copilot-instructions.md` | Project overview, always-on |
| `.claude/rules/*.md` | `.github/instructions/*.instructions.md` | Path-scoped rules |
| `.github/skills/*/SKILL.md` | `.github/skills/*/SKILL.md` | Shared (open standard) |
| `AGENTS.md` | `AGENTS.md` | Shared cross-agent |

### Claude Code Format

**YAML frontmatter** for path scoping:
```yaml
---
paths:
  - "**/*.test.{ts,tsx}"
  - "**/e2e/**"
---
# Testing Conventions
- Use Vitest for unit tests
- Prefer `getByRole` over `getByTestId`
```

**Imports** via `@path/to/file`:
```markdown
# Root CLAUDE.md
@.claude/CLAUDE.md
```

### Copilot Format

**YAML frontmatter** with `applyTo`:
```yaml
---
applyTo: "**/*.test.{ts,tsx}"
---
# Testing Conventions
- Use Vitest for unit tests
```

### Skills (Open Standard)

Both tools support `.github/skills/*/SKILL.md`:
```yaml
---
name: create-component
description: Scaffold a new shadcn/ui component
user-invokable: true
---
# Create Component Skill
1. Determine component name (e.g., "badge")
2. Run `npx shadcn@latest add badge`
3. Component is installed to `src/components/ui/badge.tsx`
...
```

## Git Workflow

### Branch Strategy

Main branch: `main` — always in a working state. All templates should build successfully.

### Commit Conventions

Use conventional commits:
- `feat(basic-spa): add ErrorBoundary component`
- `fix(monorepo): resolve pnpm catalog resolution issue`
- `docs(readme): update template comparison table`
- `chore: update PLAN.md with Step 5 progress`

### What to Commit

- ✅ All template source code
- ✅ AI instruction files (`.claude/`, `.github/`)
- ✅ MCP configs (`.vscode/mcp.json`, `.mcp.json`)
- ✅ VS Code workspace settings (`.vscode/settings.json`, `.vscode/extensions.json`)
- ✅ `PLAN.md` (progress tracker)
- ✅ `README.md` (usage instructions)
- ✅ `.env.example` files (no secrets)
- ❌ `node_modules/`
- ❌ `dist/`, `build/` (generated)
- ❌ `.env.local`, `.env` (secrets)
- ❌ `CLAUDE.local.md` (personal notes)

## MCP Server Usage

The meta repo (this repository itself) is configured with:
- **context7** — For looking up documentation on React, Vite, Biome, pnpm, etc. while authoring templates
- **github** — For managing issues and PRs in this repo
- **sequential-thinking** — For complex planning when architecting new features

Templates include additional servers:
- **playwright** — For E2E testing and browser automation (app tier+)
- **figma** — For design-to-code workflows (all templates)

## Known Limitations & Trade-offs

### No Storybook
- Decision: Keep templates lean.Trade-off: Component documentation is manual
- Workaround: Templates are small enough that `src/components/ui/` is browsable

### No Zustand/Jotai in base templates
- Decision: TanStack Query covers server state; local state is React context + useState
- Trade-off: Larger apps may want a global store
- Workaround: Easy to add; not opinionated

### Playwright only in app tier+
- Decision: `basic-spa` is for prototypes; E2E overhead not justified
- Trade-off: No E2E in simplest template
- Workaround: Copy E2E setup from `app` tier if needed

### Docker is opt-in
- Decision: Files live in `docker/` folder, not in root
- Trade-off: Not zero-config; user must `docker build -f docker/Dockerfile`
- Workaround: Instructions in each template's README

## Quick Reference: File Locations

| What | Where (templates) | Where (this repo) |
|------|------------------|-------------------|
| Project overview | `CLAUDE.md`, `AGENTS.md` | `CLAUDE.md`, `AGENTS.md` |
| Detailed memory | `.claude/CLAUDE.md` | `.claude/CLAUDE.md` |
| Topic rules | `.claude/rules/*.md` | `.claude/rules/template-consistency.md`, etc. |
| Copilot always-on | `.github/copilot-instructions.md` | `.github/copilot-instructions.md` |
| Copilot path-scoped | `.github/instructions/*.instructions.md` | `.github/instructions/template-authoring.instructions.md` |
| Skills | `.github/skills/*/SKILL.md` | N/A (templates only) |
| MCP configs | `.vscode/mcp.json`, `.mcp.json` | `.vscode/mcp.json`, `.mcp.json` |
| VS Code settings | `.vscode/settings.json`, `.vscode/extensions.json` | `.vscode/settings.json`, `.vscode/extensions.json` |
| Implementation plan | N/A (templates are finished products) | `PLAN.md` |

## When You Need Help

1. **Search `PLAN.md`** — Decisions log contains rationale for most choices
2. **Check existing templates** — The pattern is likely implemented in a higher tier
3. **Use MCP context7** — Look up current React 19 / Vite 7 / etc. best practices
4. **Use MCP sequential-thinking** — For complex architectural decisions
5. **Read conversation history** — Previous planning discussions contain detailed research

## Next Actions (If Implementing)

Check `PLAN.md` for the current status. The plan is divided into 20 steps (0-19):
- Step 0: Create PLAN.md ✅ (done)
- Step 1: Initialize repo root (you are here)
- Steps 2-5: Build `templates/basic-spa/`
- Steps 6-9: Build `templates/app/`
- Steps 10-13: Build `templates/monorepo/`
- Steps 14-18: Build `templates/microfrontend/`
- Step 19: Cross-template validation

Update checkboxes in `PLAN.md` as you complete each task.
