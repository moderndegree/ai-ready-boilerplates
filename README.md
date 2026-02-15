# AI-Ready Boilerplates

Production-ready React boilerplate templates with comprehensive AI instruction files for **Claude Code** and **GitHub Copilot**. Each template includes preconfigured AI skills, MCP server configurations, and complete development tooling.

## Quick Start

Choose a template and scaffold a new project:

```bash
# Basic SPA — Minimal React + Vite + TailwindCSS
npx tiged youruser/ai-ready-boilerplates/templates/basic-spa my-project

# Standard App — Full-featured React app with routing, state, UI library
npx tiged youruser/ai-ready-boilerplates/templates/app my-project

# Monorepo — Multi-package workspace with shared libraries
npx tiged youruser/ai-ready-boilerplates/templates/monorepo my-project

# Microfrontend — Module Federation with host/remote architecture
npx tiged youruser/ai-ready-boilerplates/templates/microfrontend my-project

# Then install and run
cd my-project
pnpm install
pnpm dev
```

## Template Comparison

| Feature | basic-spa | app | monorepo | microfrontend |
|---------|-----------|-----|----------|---------------|
| **React 19** | ✓ | ✓ | ✓ | ✓ |
| **Vite 7** | ✓ | ✓ | ✓ | ✓ |
| **TypeScript** | ✓ | ✓ | ✓ | ✓ |
| **TailwindCSS v4** | ✓ | ✓ | ✓ | ✓ |
| **Biome** (lint + format) | ✓ | ✓ | ✓ | ✓ |
| **Vitest + Testing Library** | ✓ | ✓ | ✓ | ✓ |
| **React Router v7** | — | ✓ | ✓ | ✓ |
| **TanStack Query** | — | ✓ | ✓ | ✓ |
| **shadcn/ui (Base UI)** | — | ✓ | ✓ | ✓ |
| **Playwright E2E** | — | ✓ | ✓ | ✓ |
| **Husky + lint-staged** | — | ✓ | ✓ | ✓ |
| **White-label theming** | — | ✓ | ✓ | ✓ |
| **pnpm workspaces** | — | — | ✓ | ✓ |
| **Shared packages** | — | — | ✓ | ✓ |
| **Module Federation** | — | — | — | ✓ |
| **Shell context pattern** | — | — | — | ✓ |
| **Remote route registration** | — | — | — | ✓ |
| | | | | |
| **AI instruction files** | 6 | 8 | 9 | 12 |
| **AI skills** | 0 | 2 | 3 | 4 |
| **MCP servers** | 5 | 6 | 6 | 6 |
| **Ideal for** | Prototypes, landing pages | Dashboards, SaaS apps, internal tools | Teams, multi-app projects | Independently deployable frontends |

## What's Included in Every Template

### AI Tooling
- **Claude Code instructions** — `.claude/CLAUDE.md` + topic-specific rules in `.claude/rules/`
- **GitHub Copilot instructions** — `.github/copilot-instructions.md` + path-scoped instructions
- **Shared skills** — `.github/skills/` with reusable AI workflows
- **Cross-agent compatibility** — `AGENTS.md` works with both Claude and Copilot
- **MCP server configs** — Context7 (live docs), GitHub (PRs/issues), Playwright (E2E), more

### Development Experience
- **Path aliases** — `@/` imports via `vite-tsconfig-paths`
- **Environment variables** — `.env.example` with typed `ImportMetaEnv`
- **VS Code integration** — Workspace settings, recommended extensions, format on save
- **Git hooks** — Pre-commit linting via Husky (app tier and above)
- **CI/CD** — GitHub Actions workflow with lint, type-check, test, build
- **Docker** — Multi-stage Dockerfile + nginx config in `docker/`
- **Error boundaries** — Production-ready error handling components

### Code Quality
- **TypeScript strict mode** — Full type safety
- **Biome** — Fast linting and formatting (replaces ESLint + Prettier)
- **Testing** — Vitest + Testing Library unit tests, Playwright E2E (app tier+)
- **No deprecated dependencies** — React 19, Vite 7, latest stable versions

## AI Instruction Files Explained

Each template includes comprehensive AI instruction files that teach Claude Code and GitHub Copilot your project's conventions, patterns, and best practices.

### For Claude Code

**Project memory** — `.claude/CLAUDE.md` contains your project structure, architecture decisions, and common workflows.

**Topic-specific rules** — `.claude/rules/*.md` files provide focused guidance:
- `react.md` — React 19 patterns, hooks rules, Compiler compatibility
- `tailwindcss.md` — TailwindCSS v4 @theme config, utility patterns
- `testing.md` — Vitest + Testing Library conventions (path-scoped to `**/*.test.{ts,tsx}`)
- `module-federation.md` — Singleton config, route registration (microfrontend only)
- More...

### For GitHub Copilot

**Always-on instructions** — `.github/copilot-instructions.md` provides repo-wide context.

**Path-scoped instructions** — `.github/instructions/*.instructions.md` with `applyTo` frontmatter:
```yaml
---
applyTo: "**/*.{tsx,jsx}"
---
# React component conventions...
```

### Skills (Shared)

**Reusable workflows** — `.github/skills/*/SKILL.md` files are portable across both AI tools:
- `create-component` — Scaffold shadcn/ui Base UI components
- `create-feature` — Generate feature modules with components/hooks/tests
- `create-remote-app` — Scaffold new microfrontend remotes (MF tier only)

## MCP Servers

Model Context Protocol servers extend AI capabilities with live data and external tools:

| Server | Purpose | All Templates? |
|--------|---------|----------------|
| **Context7** | Live library documentation (React, Vite, Tailwind, etc.) | ✓ |
| **GitHub** | PRs, issues, repo management via OAuth | ✓ |
| **Sequential Thinking** | Structured reasoning for complex problems | ✓ |
| **Figma** | Design-to-code from Figma files | ✓ |
| **Playwright** | Browser automation,visual testing | app, monorepo, MF |

MCP servers are configured in `.vscode/mcp.json` (VS Code/Copilot) and `.mcp.json` (Claude Code) — committed to source control so your whole team gets them automatically.

## Monorepo Package Structure

`templates/monorepo/` and `templates/microfrontend/` follow this structure:

```
apps/
  web/              # Main application (monorepo)
  host/             # Shell application (microfrontend)
  remote-example/   # Example remote micro-app (microfrontend)

packages/
  shared-types/     # Shared TypeScript types
  shared-utils/     # Shared hooks and helpers
  shared-ui/        # shadcn/ui Base UI design system + theming
  shell-context/    # Shell provider for cross-remote state (microfrontend)
```

**pnpm best practices included:**
- Catalogs for centralized dependency management
- Workspace protocol (`workspace:*`) for internal dependencies
- Strict peer dependency resolution
- GitHub Actions CI with workspace-aware caching

## Microfrontend Architecture

`templates/microfrontend/` demonstrates production-grade Module Federation patterns:

### Key Features
- **Singleton dependencies** — React, router, shared packages loaded once
- **Shell context provider** — Host exposes auth, routing, theming, event bus to all remotes
- **Dynamic route registration** — Remotes export route manifests, host discovers at runtime
- **Independent deployment** — Remotes can run standalone or federated
- **Type-safe across boundaries** — Full TypeScript support for remote modules

### Pattern Highlights
```typescript
// Remote exposes its routes
export const routeManifest: RouteManifest = {
  appName: 'dashboard',
  basePath: '/dashboard',
  routes: [
    { path: '/dashboard', componentModule: './DashboardPage', meta: {...} }
  ]
};

// Host discovers and registers routes at runtime
const manifests = await discoverRemotes();
const router = buildRouter(manifests); // Uses React Router v7 lazy()

// Remotes consume host services
const { auth, theme, eventBus } = useShell();
```

## Technology Decisions

### Why These Tools?

**Biome over ESLint + Prettier** — 100x faster, single tool, zero config conflicts.

**TailwindCSS v4 over v3** — CSS-first config, 3.5x faster builds, oklch colors, built-in container queries.

**shadcn/ui with Base UI over Radix** — Lighter runtime, better accessibility primitives, future-proof (React 19+ optimized).

**pnpm over npm/yarn** — Faster installs, strict dependency resolution, built-in workspace features.

**Module Federation over monorepo build** — True runtime independence, zero rebuild when remotes change, independently deployable.

### Version Strategy

All templates use **latest stable versions** as of February 2026:
- React 19.2.x
- Vite 7.3.x  
- TailwindCSS 4.1.x
- TypeScript 5.7+
- pnpm 9.15.x

Dependencies are pinned via catalogs (monorepo/MF) or `save-exact` (others) for reproducible builds.

## Contributing

This is a template repository — each template is designed to be copied and customized, not installed as a dependency.

To maintain templates:
1. Read `PLAN.md` for the implementation roadmap
2. Follow conventions in `.claude/rules/template-consistency.md`
3. Test changes across all affected templates
4. Run `pnpm validate` to verify all templates build successfully

## License

MIT — use these templates for any project, commercial or personal.
