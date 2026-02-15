---
paths:
  - "**/*"
---
# Git Conventions

Standards for commit messages, branch naming, and Git workflow for this project.

## Commit Messages

### Format: Conventional Commits

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Types

- `feat:` — New feature
- `fix:` — Bug fix
- `docs:` — Documentation changes
- `style:` — Code style changes (formatting, whitespace)
- `refactor:` — Code restructuring without behavior change
- `perf:` — Performance improvements
- `test:` — Adding or updating tests
- `chore:` — Build process, tooling, dependencies

### Scope (optional)

Indicates the area of change:
- `feat(button):` — Button component
- `fix(form):` — Form component
- `chore(deps):` — Dependencies
- `test(utils):` — Utility functions

### Examples

#### ✅ Good Commit Messages

```bash
feat: add user profile component
fix: correct button hover state in dark mode
docs: update README with deployment instructions
refactor: extract validation logic to separate function
test: add tests for form validation
chore: update React to 19.2.4
style: format code with Biome
perf: memoize expensive computation in UserList
```

#### ❌ Bad Commit Messages

```bash
# Too vague
update stuff
fix bug
changes

# Not descriptive
wip
tmp
fixes

# No type prefix
added new feature
fixed the thing
```

## Branch Naming

### Format

```
<type>/<description>
```

### Types

- `feature/` — New features
- `fix/` — Bug fixes
- `refactor/` — Code refactoring
- `chore/` — Maintenance tasks
- `docs/` — Documentation

### Examples

#### ✅ Good Branch Names

```bash
feature/user-authentication
feature/add-dark-mode-toggle
fix/button-click-handler
fix/form-validation-edge-case
refactor/extract-api-client
chore/update-dependencies
docs/add-contributing-guide
```

#### ❌ Bad Branch Names

```bash
# Too vague
fix
update
new-feature

# Not descriptive
branch1
tmp
test
```

## Workflow

### Standard Flow

```bash
# 1. Create feature branch from main
git checkout main
git pull origin main
git checkout -b feature/my-new-feature

# 2. Make changes and commit
git add .
git commit -m "feat: add my new feature"

# 3. Push to remote
git push origin feature/my-new-feature

# 4. Create pull request on GitHub
# 5. After review and approval, merge to main
# 6. Delete feature branch
git checkout main
git pull origin main
git branch -d feature/my-new-feature
```

### Before Committing

```bash
# Format code
pnpm format

# Check linting
pnpm lint

# Run tests
pnpm vitest run

# Type-check
pnpm tsc --noEmit
```

## Commit Frequency

### ✅ Commit Often

- Commit logical units of work
- Each commit should be self-contained
- Small, focused commits are easier to review
- Makes `git bisect` more effective

```bash
# Good - small, focused commits
git commit -m "feat: add Button component"
git commit -m "test: add Button component tests"
git commit -m "docs: document Button props in README"
```

### ❌ Avoid Giant Commits

```bash
# Bad - too much in one commit
git commit -m "feat: add authentication, update UI, refactor API client, and fix tests"
```

## What to Commit

### ✅ Always Commit

- Source code (`src/`)
- Configuration files (`vite.config.ts`, `tsconfig.json`, `biome.json`)
- Environment examples (`.env.example`)
- Documentation (`README.md`, `CLAUDE.md`, `.claude/`, `.github/`)
- Lock files (`pnpm-lock.yaml`)
- VS Code workspace settings (`.vscode/settings.json`, `.vscode/extensions.json`, `.vscode/mcp.json`)

### ❌ Never Commit

- Dependencies (`node_modules/`)
- Build artifacts (`dist/`)
- Environment secrets (`.env`, `.env.local`)
- Personal notes (`CLAUDE.local.md`)
- IDE-specific files (`.idea/`, `.vscode/*` except workspace settings)
- OS files (`.DS_Store`, `Thumbs.db`)
- Logs (`*.log`)

See `.gitignore` for the full exclusion list.

## Writing Good Commit Messages

### Do ✅

- Use imperative mood: "add feature" not "added feature"
- Be specific: "fix button alignment in mobile view"
- Explain why, not just what (in the body if needed)
- Reference issues: "fix: resolve login timeout (#42)"
- Keep subject line under 72 characters

### Don't ❌

- Use generic messages: "fix bug", "update code"
- Include debugging info: "console.log cleanup"
- Commit commented-out code
- Use emojis (unless project standard)
- End subject line with period

## Amending Commits

### ✅ Amend Last Commit (Before Pushing)

```bash
# Oops, forgot to add a file
git add forgotten-file.ts
git commit --amend --no-edit

# Or change commit message
git commit --amend -m "feat: add user profile with avatar support"
```

### ❌ Don't Amend Pushed Commits

Amending pushed commits requires force-pushing and can cause problems for collaborators.

## Resetting Changes

```bash
# Discard unstaged changes
git restore <file>

# Unstage staged changes
git restore --staged <file>

# Discard all local changes (destructive!)
git reset --hard HEAD
```

## Useful Commands

```bash
# View commit history
git log --oneline --graph --all

# View changes in last commit
git show

# View changes in working directory
git diff

# View staged changes
git diff --staged

# Check current status
git status

# List branches
git branch -a

# Delete local branch
git branch -d feature/old-feature

# Delete remote branch
git push origin --delete feature/old-feature
```

## Pre-commit Hooks

This project uses Husky (app tier+) for pre-commit hooks:

- **Lint-staged**: Runs Biome on staged files
- **Type-check**: Ensures no TypeScript errors
- **Tests**: Runs tests for related files

If hooks fail, fix the issues before committing.

## Related Files

- [.gitignore](../../.gitignore) — List of ignored files/patterns
- [Contributing guidelines](../../CONTRIBUTING.md) — Full contribution workflow (if exists)
