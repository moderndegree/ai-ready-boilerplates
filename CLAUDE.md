# AI-Ready Boilerplates Repository

This repository contains production-ready React boilerplate templates with comprehensive AI instruction files for Claude Code and GitHub Copilot. Each template is self-contained and can be scaffolded via `npx tiged`.

## Repository Structure

```
ai-ready-boilerplates/
├── templates/
│   ├── basic-spa/          # Tier 1: Minimal SPA
│   ├── app/                # Tier 2: Full-featured app
│   ├── monorepo/           # Tier 3: Multi-package workspace
│   └── microfrontend/      # Tier 4: Module Federation
├── .claude/                # Meta instructions for maintaining this repo
├── .github/                # Meta Copilot instructions + CI
└── PLAN.md                 # Implementation progress tracker
```

## Purpose

This repo exists to provide:
1. **Copy-paste ready templates** — Users `npx tiged` a template to start a new project
2. **Comprehensive AI instructions** — Each template includes Claude + Copilot instruction files
3. **Progressive complexity** — 4 tiers from minimal SPA to full microfrontend architecture
4. **Latest best practices** — React 19, Vite 7, TailwindCSS v4, shadcn/ui Base UI, Biome

## When Working on This Repo

- **Read `PLAN.md` first** — it tracks implementation progress and decisions
- **Follow `.claude/rules/template-consistency.md`** — keep templates in sync
- **Test changes across all affected templates** — what you change in one may need to propagate
- **Use `pnpm validate`** — runs full validation across all 4 templates

@.claude/CLAUDE.md
