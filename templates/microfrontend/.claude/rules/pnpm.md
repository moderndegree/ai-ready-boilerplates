---
paths:
  - "pnpm-workspace.yaml"
  - "package.json"
  - "packages/*/package.json"
  - "apps/*/package.json"
---
# pnpm Workspace Conventions

This monorepo uses pnpm workspaces with catalogs for centralized dependency management.

## Workspace Protocol

### ✅ Always Use `workspace:*` for Internal Dependencies

```json
{
  "dependencies": {
    "@repo/shared-types": "workspace:*",
    "@repo/shared-utils": "workspace:*",
    "@repo/shared-ui": "workspace:*"
  }
}
```

### ❌ Never Use Exact Versions for Internal Packages

```json
// Bad - breaks workspace linking
{
  "dependencies": {
    "@repo/shared-types": "1.0.0"
  }
}
```

**Rationale**: `workspace:*` ensures pnpm symlinks to the local package, enabling hot-reload during development. At publish time, pnpm replaces it with the actual version.

## Catalog Usage

### ✅ Use `catalog:` for External Dependencies

```json
{
  "dependencies": {
    "react": "catalog:",
    "react-dom": "catalog:",
    "vite": "catalog:"
  }
}
```

### ✅ Define Catalogs in `pnpm-workspace.yaml`

```yaml
packages:
  - 'apps/*'
  - 'packages/*'

catalog:
  react: ^19.2.4
  react-dom: ^19.2.4
  vite: ^7.3.1
  typescript: ^5.7.2
  tailwindcss: ^4.1.18
  '@tanstack/react-query': ^5.62.15
  '@base-ui/react': ^0.0.31
```

**Rationale**: Catalogs centralize version management. Update once in `pnpm-workspace.yaml`, apply everywhere via `pnpm install -r`.

### ❌ Don't Duplicate Versions Across Packages

```json
// Bad - version drift, hard to upgrade
// apps/web/package.json
{
  "dependencies": {
    "react": "^19.2.4"
  }
}

// apps/host/package.json
{
  "dependencies": {
    "react": "^19.2.3" // ⚠️ different version!
  }
}
```

## Workspace Commands

### Common pnpm Workspace Commands

| Command | Purpose |
|---------|---------|
| `pnpm -r <script>` | Run script in all packages (recursive) |
| `pnpm --filter <package> <script>` | Run script in specific package |
| `pnpm --filter "!<package>" <script>` | Run script in all except one |
| `pnpm --filter "./packages/*" <script>` | Run script in all packages/ |
| `pnpm --filter "./apps/*" <script>` | Run script in all apps/ |
| `pnpm -r exec <command>` | Run shell command in all packages |
| `pnpm ls -r` | List all workspace packages |
| `pnpm why -r <package>` | Why is a package installed? |

### ✅ Use Parallel Execution for Speed

```bash
# Runs in parallel by default
pnpm -r build

# Force serial execution (if needed for resource constraints)
pnpm -r --workspace-concurrency=1 build
```

### ✅ Use Filters for Targeted Operations

```bash
# Build only the web app
pnpm --filter web build

# Run tests in shared-ui package
pnpm --filter @repo/shared-ui test

# Dev mode for web app only
pnpm --filter web dev

# Install deps only for apps/
pnpm --filter "./apps/*" install
```

## NPM Config (.npmrc)

### ✅ Enable Strict Peer Dependencies

```
strict-peer-dependencies=true
auto-install-peers=true
save-exact=true
```

**Why**:
- `strict-peer-dependencies=true` — Fail if peer deps don't match (prevents version conflicts)
- `auto-install-peers=true` — Auto-resolve peer deps (convenience)
- `save-exact=true` — Save exact versions (no `^` or `~`), more reproducible builds

## Package Naming Conventions

### ✅ Use `@repo/` Prefix for Internal Packages

```json
{
  "name": "@repo/shared-types",
  "version": "0.0.0",
  "private": true
}
```

**Rationale**: Scoped names prevent conflicts with external packages. Using `@repo/` makes it obvious which packages are internal.

### ✅ Mark Internal Packages as Private

```json
{
  "private": true
}
```

**Rationale**: Prevents accidental publishing to npm registry.

## Common Workflows

### Adding a New Package

1. Create directory: `packages/my-new-package/`
2. Create `package.json`:
   ```json
   {
     "name": "@repo/my-new-package",
     "version": "0.0.0",
     "private": true,
     "type": "module",
     "exports": {
       ".": "./src/index.ts"
     }
   }
   ```
3. Create `tsconfig.json`:
   ```json
   {
     "extends": "../../tsconfig.base.json",
     "compilerOptions": {
       "outDir": "./dist"
     },
     "include": ["src"]
   }
   ```
4. Create `src/index.ts` with your exports
5. Run `pnpm install` at root to link it

### Adding a Dependency

**To a specific package:**

```bash
# Add to specific package using catalog
cd packages/shared-ui
pnpm add -D vitest  # Uses catalog version if defined

# Or from root:
pnpm --filter @repo/shared-ui add -D vitest
```

**To update catalog version:**

Edit `pnpm-workspace.yaml`:
```yaml
catalog:
  vitest: ^2.1.8  # Update version here
```

Then run:
```bash
pnpm install -r  # Updates all packages using catalog:
```

### Running Dev Mode

```bash
# Run dev in all apps simultaneously
pnpm dev

# Run dev in specific app
pnpm --filter web dev
pnpm --filter host dev
```

### Building

```bash
# Build all packages + apps
pnpm build

# Build only packages/ (shared dependencies)
pnpm --filter "./packages/*" build

# Build only apps/
pnpm --filter "./apps/*" build
```

### Testing

```bash
# Run all unit tests
pnpm test

# Run tests in specific package
pnpm --filter @repo/shared-ui test

# Run E2E tests
pnpm test:e2e
```

### Type Checking

```bash
# Type-check all packages
pnpm -r tsc --noEmit

# Type-check specific package
pnpm --filter web tsc --noEmit
```

### Linting

```bash
# Lint all packages
pnpm lint

# Lint specific package
pnpm --filter web lint

# Format all
pnpm format
```

## tsconfig.base.json Pattern

### ✅ Use Shared Base Config

```json
// tsconfig.base.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "jsx": "react-jsx"
  }
}
```

### ✅ Extend in Each Package

```json
// packages/shared-types/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist"
  },
  "include": ["src"]
}
```

## Common Pitfalls

### ❌ Phantom Dependencies

Don't import packages not listed in your `package.json`:

```tsx
// Bad - importing from a package not in dependencies
import { Button } from '@repo/shared-ui';
// But package.json doesn't have "@repo/shared-ui": "workspace:*"
```

**pnpm will fail** (unlike npm/yarn which allow phantom deps from hoisted node_modules).

### ❌ Mixing Catalog and Exact Versions

```json
// Bad - inconsistent versioning
{
  "dependencies": {
    "react": "catalog:",
    "react-dom": "19.2.4"  // ⚠️ hard-coded version
  }
}
```

**Fix**: Use `catalog:` for both, or define both in catalog.

### ❌ Forgetting `workspace:*` for Internal Deps

```json
// Bad - external resolution, breaks local dev
{
  "dependencies": {
    "@repo/shared-types": "^0.0.0"
  }
}
```

**Fix**: Always use `workspace:*` for `@repo/*` packages.

## CI/CD Integration

### ✅ Use `--frozen-lockfile` in CI

```yaml
- name: Install dependencies
  run: pnpm install --frozen-lockfile
```

**Rationale**: Ensures CI uses exact lockfile, no version drift.

### ✅ Cache pnpm Store in CI

```yaml
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '22'
    cache: 'pnpm'
```

**Rationale**: Speeds up CI by caching `~/.pnpm-store`.

## Verification Checklist

After workspace changes:

- [ ] `pnpm install` succeeds (all packages linked)
- [ ] `pnpm -r tsc --noEmit` passes (all packages type-check)
- [ ] `pnpm lint` passes (all packages lint clean)
- [ ] `pnpm test --run` passes (all unit tests)
- [ ] `pnpm build` succeeds (all packages and apps build)
- [ ] `pnpm ls -r` shows all `@repo/*` packages resolved locally

## Related Files

- [Template Consistency Rules](../../../../.claude/rules/template-consistency.md) — Cross-template patterns
- [React Conventions](.//react.md) — React 19 patterns
- [Testing Conventions](./testing.md) — Vitest + Testing Library

