# GitHub Copilot Instructions

This is a **minimal React SPA boilerplate** with modern tooling and best practices.

## Technology Stack

- **React 19.2** with built-in Compiler
- **Vite 7.3** for development and building
- **TypeScript 5.7** with strict mode
- **TailwindCSS 4.1** with CSS-first config
- **Biome** for linting + formatting (replaces ESLint + Prettier)
- **Vitest 2.1** + Testing Library for unit tests
- **pnpm 9.15** for dependency management

## Key Conventions

### React
- Use **function declarations** for components: `function MyComponent() {}`
- Use **named exports**: `export { MyComponent }`
- Type props with `interface`, not `type`
- Avoid `React.FC` — prefer explicit return types

### Imports
- Always use `@/` path alias: `import { cn } from '@/lib/utils'`
- Never use relative imports like `../../../lib/utils`

### Styling
- Use TailwindCSS utility classes
- Colors defined in `src/styles/app.css` using `oklch()`
- **Never** create `tailwind.config.js` — use `@theme` in CSS

### Testing
- Co-locate tests: `Component.test.tsx` next to `Component.tsx`
- Use Testing Library with `screen` queries
- Prefer `getByRole` over `getByTestId`
- Use `@testing-library/user-event` for interactions

### Environment Variables
- Prefix with `VITE_`: `VITE_API_URL`, `VITE_APP_TITLE`
- Define types in `src/vite-env.d.ts`
- Access with `import.meta.env.VITE_*` (not `process.env`)

### Code Quality
- **Biome** handles all linting and formatting
- Run `pnpm format` before committing
- Run `pnpm lint` to check for issues
- TypeScript strict mode is enabled

## File Organization

```
src/
├── app/              # Entry point, main App component
├── components/       # Reusable components (if created)
├── lib/              # Utilities, helpers
├── styles/           # CSS files, Tailwind config
├── test/             # Test setup
└── vite-env.d.ts     # Env var types
```

## Important Restrictions

### Never Do ❌
- Use arrow functions for components
- Create `tailwind.config.js`
- Use `@radix-ui/*` or `radix-ui` packages (use `@base-ui/react` in app tier+, not in basic-spa)
- Use `React.FC`
- Use `any` type
- Install ESLint or Prettier
- Use `process.env` (use `import.meta.env`)

### Always Do ✅
- Use function declarations for components
- Use `@/` path alias for imports
- Type environment variables in `vite-env.d.ts`  
- Use TailwindCSS utility classes
- Write tests for new components
- Run `pnpm format` before committing

## Common Workflows

### Development
```bash
pnpm dev          # Start dev server (http://localhost:5173)
pnpm test         # Run tests in watch mode
pnpm lint         # Check for linting errors
pnpm format       # Auto-format code
```

### Building
```bash
pnpm build        # Type-check + build for production
pnpm preview      # Preview production build locally
```

### Testing
```bash
pnpm vitest run   # Run tests once (CI mode)
pnpm test         # Watch mode
```

## Quick Reference

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Build for production |
| `pnpm test` | Run tests |
| `pnpm lint` | Check linting |
| `pnpm format` | Format code |

| Path Alias | Actual Path |
|------------|-------------|
| `@/app/*` | `src/app/*` |
| `@/components/*` | `src/components/*` |
| `@/lib/*` | `src/lib/*` |
| `@/styles/*` | `src/styles/*` |

## Detailed Guidelines

For comprehensive conventions and patterns, see:
- `.github/instructions/react.instructions.md` — React patterns (auto-activated for .tsx files)
- `.github/instructions/tailwind.instructions.md` — TailwindCSS patterns (auto-activated for CSS)
- `.github/instructions/testing.instructions.md` — Testing patterns (auto-activated for test files)

These instruction files are automatically activated when editing relevant file types.
