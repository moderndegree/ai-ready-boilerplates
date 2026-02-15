# Basic SPA Template — Cross-Agent Instructions

When working on this React single-page application, follow these principles for both Claude Code and GitHub Copilot.

## Core Philosophy

**Modern React best practices.** This template uses React 19 with functional components, hooks, and the built-in Compiler for automatic optimizations.

**Type safety first.** TypeScript strict mode is enabled. Never use `any` — use `unknown` and narrow types properly.

**CSS-first styling.** TailwindCSS v4 configuration lives in CSS files using `@theme` blocks. Never create `tailwind.config.js`.

**Biome for code quality.** All linting and formatting is handled by Biome. ESLint and Prettier are intentionally excluded.

## Key Conventions

### React Components
- Use **function declarations** (not arrow functions)
- Use **named exports** (not default exports)
- Type props explicitly with `interface`
- Avoid `React.FC` — prefer explicit return types

### Imports
- Always use `@/` path alias for intra-app imports
- Example: `import { cn } from '@/lib/utils'`

### Styling
- Use TailwindCSS utility classes
- Brand tokens are defined in `src/styles/app.css` via `@theme`
- Colors use `oklch()` format for P3 wide-gamut support

### Testing
- Write tests alongside components: `ComponentName.test.tsx`
- Use Testing Library's `screen` queries
- Prefer `getByRole` over `getByTestId` for accessibility

### Environment Variables
- Prefix all env vars with `VITE_`
- Define types in `src/vite-env.d.ts`
- Commit `.env.example`, gitignore `.env.local`

## Common Mistakes to Avoid

- ❌ Don't use arrow functions for components
- ❌ Don't import from `@radix-ui/*` or `radix-ui` (use `@base-ui/react` in app tier+, not installed in basic-spa)
- ❌ Don't create `tailwind.config.js`
- ❌ Don't install ESLint or Prettier
- ❌ Don't use `any` type

## When in Doubt

Check `.claude/CLAUDE.md` for comprehensive project memory, or refer to specific rule files in `.claude/rules/` and `.github/instructions/`.
