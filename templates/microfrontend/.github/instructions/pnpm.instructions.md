---
applyTo:
  - "pnpm-workspace.yaml"
  - "package.json"
  - "packages/*/package.json"
  - "apps/*/package.json"
  - ".npmrc"
---
# pnpm Workspace Conventions

This monorepo uses pnpm workspaces with catalogs for centralized dependency management.

## Workspace Protocol

**Always use `workspace:*` for internal dependencies:**

```json
{
  "dependencies": {
    "@repo/shared-types": "workspace:*",
    "@repo/shared-utils": "workspace:*",
    "@repo/shared-ui": "workspace:*"
  }
}
```

Never use exact versions for internal packages — `workspace:*` ensures proper linking during development.

## Catalog Usage

**Use `catalog:` for external dependencies:**

```json
{
  "dependencies": {
    "react": "catalog:",
    "vite": "catalog:",
    "typescript": "catalog:"
  }
}
```

**Define catalogs in `pnpm-workspace.yaml`:**

```yaml
catalog:
  react: ^19.2.4
  vite: ^7.3.1
  typescript: ^5.7.2
```

Benefits:
- Update version once, apply everywhere
- No version drift across packages
- Easier dependency upgrades

## Common Commands

| Command | Purpose |
|---------|---------|
| `pnpm -r <script>` | Run script in all packages |
| `pnpm --filter <pkg> <cmd>` | Run in specific package |
| `pnpm --filter "./packages/*" <cmd>` | Run in all packages/ |
| `pnpm --filter "./apps/*" <cmd>` | Run in all apps/ |
| `pnpm ls -r` | List all workspace packages |
| `pnpm install -r` | Install/link all packages |

## Package Naming

Use `@repo/` prefix for internal packages:

```json
{
  "name": "@repo/shared-types",
  "version": "0.0.0",
  "private": true
}
```

Mark all internal packages as `"private": true` to prevent accidental publishing.

## NPM Config

```
strict-peer-dependencies=true
auto-install-peers=true
save-exact=true
```

- Strict peers prevent version conflicts
- Auto-install resolves peer deps automatically
- Exact versions ensure reproducible builds

## Common Workflows

### Add Dependency to Specific Package

```bash
# From root
pnpm --filter @repo/shared-ui add vitest

# Or navigate to package
cd packages/shared-ui
pnpm add vitest
```

### Update Catalog Version

Edit `pnpm-workspace.yaml`, then:
```bash
pnpm install -r
```

### Run Dev Mode

```bash
pnpm dev                    # All apps
pnpm --filter web dev       # Specific app
```

### Build

```bash
pnpm build                       # All packages + apps
pnpm --filter "./packages/*" build  # Packages only
```

### Test

```bash
pnpm test                   # All unit tests
pnpm test:e2e               # E2E tests
pnpm -r tsc --noEmit        # Type-check all
```

## tsconfig.base.json Pattern

Extend shared base config in each package:

```json
// tsconfig.base.json (root)
{
  "compilerOptions": {
    "strict": true,
    "esModuleInterop": true,
    "jsx": "react-jsx"
  }
}

// packages/my-pkg/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "include": ["src"]
}
```

## Common Pitfalls

❌ **Phantom dependencies** — Don't import packages not in your `package.json`. pnpm will fail (unlike npm/yarn).

❌ **Mixing catalog and exact versions** — Use `catalog:` consistently for external deps.

❌ **Forgetting `workspace:*`** — Always use `workspace:*` for `@repo/*` packages, never exact versions.

## CI/CD

Use `--frozen-lockfile` in CI:

```yaml
- run: pnpm install --frozen-lockfile
```

Cache pnpm store:

```yaml
- uses: actions/setup-node@v4
  with:
    cache: 'pnpm'
```

## Verification

After workspace changes, run:

```bash
pnpm install
pnpm -r tsc --noEmit
pnpm lint
pnpm test --run
pnpm build
```

