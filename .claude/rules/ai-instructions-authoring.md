# AI Instructions Authoring Guide

How to write effective AI instruction files for this repository.

## Dual-Format Architecture

This repository uses **two parallel AI instruction systems**:

1. **Claude Code** (`.claude/` directory, `.md` files)
2. **GitHub Copilot** (`.github/` directory, `.instructions.md` files)

Both systems coexist in every template. Keep them **functionally equivalent** but formatted for their respective platforms.

## Claude Code Format (`.claude/`)

### File Structure
```
.claude/
├── CLAUDE.md          # Main project memory (comprehensive)
└── rules/
    ├── react.md
    ├── tailwindcss.md
    ├── testing.md
    └── ...
```

### `CLAUDE.md` Anatomy
```markdown
# [Template Name] — Project Memory

## Purpose
Brief 2-3 sentence overview of what this template is for.

## Structure
Directory tree showing key folders and files.

## Technology Stack
Table with | Technology | Version | Purpose | pattern.

## Common Workflows
Step-by-step procedures for:
- Starting development
- Adding a component/feature
- Running tests
- Fixing build errors
- Deploying

## Patterns & Conventions
- 📁 File organization rules
- 🧩 Component architecture
- 🎨 Styling approach
- 🔒 Auth/route guards (app tier+)
- 🔌 Module Federation (microfrontend)

## Quick Reference
Tables for common commands, file locations, import patterns.

## Known Limitations
Document workarounds, gotchas, and tech debt.

## Next Actions
Pointer to where to start work (often README.md for end-users).
```

### Rule Files (`.claude/rules/*.md`)

**Purpose**: Focused context for specific domains.

**Guidelines**:
- **One concern per file** — Don't mix React rules with Git conventions
- **Frontmatter for scoping** (Claude Code supports `paths:` frontmatter):
  ```markdown
  ---
  paths:
    - "src/**/*.tsx"
    - "src/**/*.ts"
  ---
  # React 19 Conventions
  ...
  ```
- **Action-oriented** — Write "Always use ..." or "Never do ...", not "You might consider..."
- **Examples required** — Show good ✅ and bad ❌ code side-by-side
- **Context over commands** — Explain *why*, not just *what*

**Tone**:
- Declarative and confident
- Use "always", "never", "prefer", "avoid"
- Present tense: "The app uses ..." not "You should use ..."

**Example Structure**:
```markdown
# React 19 Conventions

## Overview
This project uses React 19.2.x with the React Compiler and modern patterns.

## Rules

### Component Definition
✅ **Always** use function declarations:
\`\`\`tsx
function MyComponent({ title }: MyComponentProps) {
  return <div>{title}</div>;
}
\`\`\`

❌ **Never** use arrow functions for components:
\`\`\`tsx
// Bad
const MyComponent = ({ title }: MyComponentProps) => <div>{title}</div>;
\`\`\`

**Rationale**: Function declarations have better stack traces and work better with React DevTools.

### [More rules...]

## Common Pitfalls
- 🚫 Using `any` instead of `unknown`
- 🚫 Forgetting to memoize context values

## Related Files
- [Testing conventions](.claude/rules/testing.md)
- [TailwindCSS patterns](.claude/rules/tailwindcss.md)
```

## GitHub Copilot Format (`.github/`)

### File Structure
```
.github/
├── copilot-instructions.md  # Always-on baseline instructions
└── instructions/
    ├── react.instructions.md
    ├── tailwind.instructions.md
    ├── testing.instructions.md
    └── ...
```

### `copilot-instructions.md`
**Purpose**: Always-active instructions that apply to every Copilot request in this project.

**Guidelines**:
- **Keep it brief** — 200-400 lines max (Copilot context is smaller than Claude's)
- **High-level principles** — Technology stack, file organization, code style
- **Avoid duplication** — Don't repeat what's in `instructions/*.instructions.md`
- **No task-specific guidance** — This is for general awareness, not specific tasks

**Example**:
```markdown
# GitHub Copilot Instructions

This is a [Basic SPA / App / Monorepo / Microfrontend] React template.

## Technology Stack
- React 19.2 with React Compiler
- Vite 7.3
- TailwindCSS 4.1 (CSS-first config)
- shadcn/ui with Base UI components (**not Radix UI**)
- Biome (replaces ESLint + Prettier)
- pnpm 9.15.4

## Key Conventions
- Use `@/` path alias for all imports
- Use `interface` over `type` for object shapes
- Use function declarations for components
- Use TailwindCSS v4 `@theme` blocks (no JS config)
- Install shadcn/ui components via CLI: `npx shadcn@latest add <component>`

## File Organization
- `src/app/` — Entry point and layout
- `src/components/shared/` — Shared components
- `src/components/ui/` — shadcn/ui Base UI components
- `src/lib/` — Utilities and clients
- `src/features/` — Feature modules (app tier+)

## Important
For detailed guidelines, see `.github/instructions/` files (auto-activated based on file context).
```

### Instruction Files (`.github/instructions/*.instructions.md`)

**Purpose**: Context-sensitive instructions activated when editing specific file types.

**Frontmatter** (REQUIRED for scoping):
```markdown
---
applyTo:
  - "src/**/*.test.{ts,tsx}"
  - "src/**/*.spec.{ts,tsx}"
  - "e2e/**/*.spec.ts"
---
# Testing Conventions
...
```

**Guidelines**:
- **Mandatory `applyTo` frontmatter** — Copilot uses it to activate the file
- **Use glob patterns** — Match file paths relative to workspace root
- **Be specific** — `"src/**/*.tsx"` not `"**/*"`
- **Mirror Claude rules** — Keep content functionally identical to `.claude/rules/*.md`
- **Shorten if needed** — Copilot has smaller context; prioritize actionable rules

**Example**:
```markdown
---
applyTo:
  - "src/**/*.tsx"
  - "src/**/*.ts"
---
# React Conventions

## Component Definition
Use function declarations:
\`\`\`tsx
function MyComponent({ title }: MyComponentProps) {
  return <div>{title}</div>;
}
\`\`\`

Never use arrow functions for components.

## TypeScript
- Use `interface` for props
- Avoid `React.FC` (prefer explicit return type)
- Never use `any` — use `unknown` and narrow

## Imports
Always use `@/` alias:
\`\`\`tsx
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
\`\`\`

## Related
- See [tailwind.instructions.md] for styling
- See [testing.instructions.md] for test patterns
```

## Consistency Rules

### Content Parity
- Claude and Copilot files should teach the **same rules**
- Claude files can be longer and more detailed
- Copilot files should be shorter but not omit critical rules

### Naming Convention
- Claude: `something.md`
- Copilot: `something.instructions.md`
- Mirror the topic exactly (e.g., `testing.md` ⟷ `testing.instructions.md`)

### Update in Parallel
When updating a rule:
1. Edit `.claude/rules/X.md`
2. Edit `.github/instructions/X.instructions.md` with the same change
3. Test both systems if possible (Claude Code and Copilot in VS Code)

## Common Topics for Instruction Files

### All Templates
- `react.md` / `react.instructions.md` — React 19 conventions
- `tailwindcss.md` / `tailwind.instructions.md` — TailwindCSS v4 patterns
- `git-conventions.md` / `git.instructions.md` — Commit messages, branch names
- `env-config.md` / `env.instructions.md` — .env patterns
- `path-aliases.md` / `path-alias.instructions.md` — @/ alias usage

### App Tier+
- `testing.md` / `testing.instructions.md` — Vitest + Playwright patterns
- `shadcn-baseui.md` / `shadcn.instructions.md` — Base UI component usage
- `branding-theming.md` / `theming.instructions.md` — Theme tokens and brand overrides

### Monorepo+
- `pnpm.md` / `pnpm.instructions.md` — Workspace protocol, catalogs

### Microfrontend
- `module-federation.md` / `module-federation.instructions.md` — MF config, singletons
- `shell-context.md` / `shell-context.instructions.md` — useShell hook, ShellProvider
- `route-registration.md` / `route-registration.instructions.md` — RouteManifest export, host integration

## Writing Style Guide

### Do ✅
- Use imperative mood: "Use function declarations"
- Be specific: "Never import from `@radix-ui/*`"
- Show examples with ✅/❌
- Explain rationale: "**Why**: Better stack traces"
- Link related files: "See [testing.md]..."
- Use tables for complex info (commands, file locations)

### Don't ❌
- Use vague language: "Consider using ..." → Instead: "Always use ..."
- Write long prose paragraphs → Instead: Use bullet lists
- Repeat information across files → Instead: Link to the canonical source
- Assume prior knowledge → Instead: Explain acronyms and jargon once
- Make files too long → Instead: Split into focused sub-files

## Verification Checklist

Before committing AI instruction changes:

- [ ] Does `.claude/CLAUDE.md` have clear structure (Purpose, Structure, Workflows, Patterns)?
- [ ] Does `.claude/CLAUDE.md` import referenced rule files?
- [ ] Do all `.claude/rules/*.md` files have frontmatter with `paths:` (if applicable)?
- [ ] Does `.github/copilot-instructions.md` mirror key conventions from `.claude/CLARK.md`?
- [ ] Do all `.github/instructions/*.instructions.md` files have `applyTo:` frontmatter?
- [ ] Are glob patterns in `applyTo:` accurate (test with `ls src/**/*.tsx`)?
- [ ] Is content functionally equivalent between Claude and Copilot versions?
- [ ] Are examples correct (no syntax errors, up-to-date API usage)?
- [ ] Are links working (no broken relative paths)?
- [ ] Is the tone consistent (declarative, action-oriented)?

## Testing Your Instructions

### Claude Code
1. Open the template in VS Code with Claude Code extension
2. Ask Claude: "What are the React conventions for this project?"
3. Verify it references `.claude/CLAUDE.md` and `.claude/rules/react.md`
4. Check if it mentions correct patterns (function declarations, @/ alias, etc.)

### GitHub Copilot
1. Open a `.tsx` file in the template
2. Trigger Copilot inline suggestions or Chat
3. Ask: "How should I define a new component?"
4. Verify it suggests function declarations, not arrow functions
5. Check if it avoids Radix UI imports

## Meta vs. Template Level

**Important distinction**: This repository has AI instruction files at **two levels**:

1. **Meta-level** (root of this repo):
   - `.claude/CLAUDE.md` — How to maintain the boilerplate templates themselves
   - `.claude/rules/template-consistency.md` — Cross-template consistency
   - `.github/copilot-instructions.md` — Meta-level guidelines for editing templates
   - **Audience**: AI agents helping you maintain this repository

2. **Template-level** (inside `templates/<name>/`):
   - `.claude/CLAUDE.md` — How to use that specific template
   - `.claude/rules/react.md` — React conventions for that template's users
   - `.github/copilot-instructions.md` — Template-specific guidelines for end-users
   - **Audience**: End-users who clone a template for their project

**Scoping**:
- Meta files **don't** use `paths:` frontmatter (apply to whole repo)
- Template files **do** use `paths:` or `applyTo:` to scope to that template's src/

## Document Lifecycle

1. **Creation**: Use the structure templates above
2. **Iteration**: Update based on user feedback, new patterns, library upgrades
3. **Validation**: Run verification checklist before committing
4. **Propagation**: When changing a pattern, update all 4 templates' AI files
5. **Archival**: If a pattern is deprecated, add a note to CLAUDE.md "Known Limitations" instead of deleting

## Advanced: Tool Use Instructions (Optional)

For complex templates (monorepo, microfrontend), you can add tool use guidance:

```markdown
## Tool Use Patterns

### Creating a New Remote (Microfrontend)
1. Run: `pnpm create-remote-app <name>`
2. Update host route configuration in `apps/host/src/lib/route-builder.ts`
3. Add remote URL to host's `.env.example` and `.env`
4. Configure MF in remote's `vite.config.ts` (eager: false for all shared)
5. Export routeManifest from remote's `src/routeManifest.ts`

### Adding a Shared Package (Monorepo)
1. Run: `pnpm create-package <name>`
2. Export public API from `src/index.ts`
3. Add to dependent package's `package.json` with `workspace:*`
4. Update `tsconfig.json` paths if needed
```

## Further Reading

- [Template Consistency Rules](./.claude/rules/template-consistency.md) — Cross-template patterns
- Root `.claude/CLAUDE.md` — Meta-level project memory for maintaining this repo
- PLAN.md — Step-by-step implementation plan with verification

## Questions?

If you're unsure how to document a pattern:
1. Check existing AI files in other templates for similar patterns
2. Ask: "Which level is this — meta or template?"
3. Ask: "Is this Claude-specific, Copilot-specific, or both?"
4. When in doubt, document it in both systems (Claude + Copilot)
