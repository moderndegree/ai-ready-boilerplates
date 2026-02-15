# AI-Ready Boilerplates — Cross-Agent Instructions

This repository maintains 4 React boilerplate templates with comprehensive AI instruction files. When working on this repository, follow these principles:

## Core Philosophy

**Templates are living documentation.** Each template demonstrates best practices through working code, not through comments or READMEs alone. The AI instruction files (`.claude/` and `.github/`) teach patterns that are already implemented in the template.

**Consistency across tiers.** Patterns established in `basic-spa` should carry forward to `app`, `monorepo`, and `microfrontend` unless there's a compelling architectural reason to diverge. Document divergences in the relevant rule files.

**Self-contained templates.** Each template must be fully functional when copied out of this repo via `npx tiged`. No cross-template dependencies.

## When Editing Templates

1. **Check `PLAN.md`** — See what's been implemented and what's next
2. **Edit in order** — Changes to lower tiers may need to propagate upward (basic-spa → app → monorepo → microfrontend)
3. **Update AI files** — If you change a pattern, update the corresponding `.claude/rules/*.md` and `.github/instructions/*.instructions.md` files
4. **Test thoroughly** — Run lint, type-check, test, and build for any template you modify
5. **Update checkboxes** — Mark tasks complete in `PLAN.md`

## Decision Hierarchy

When there's ambiguity or a choice between approaches:

1. **PLAN.md Decisions** — The "Decisions Log" section is the source of truth
2. **Real-world production patterns** — Prefer battle-tested industry patterns over novel approaches
3. **DX over clever code** — Optimize for clarity and maintainability, not brevity
4. **Fail fast** — Strict TypeScript, Biome rules, test coverage — catch errors early

## Common Mistakes to Avoid

- **Don't introduce Radix UI** — Templates use shadcn/ui with Base UI components only
- **Don't mix ESLint/Prettier with Biome** — Biome replaces both entirely
- **Don't use `tailwind.config.js`** — TailwindCSS v4 uses CSS-first config (`@theme` in `tokens.css`)
- **Don't skip verification** — Every change should pass the step's verification commands
- **Don't commit secrets** — Use `${input:var}` in VS Code MCP configs, `${VAR}` in Claude Code configs

## When in Doubt

- **Search existing templates** — The pattern is probably already implemented in a higher tier
- **Check the research** — Previous planning sessions contain detailed findings (check conversation history or PLAN.md)
- **Ask** — If you're unsure whether a change is consistent with the repo's goals, pause and confirm
