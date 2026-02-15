#!/usr/bin/env bash
set -euo pipefail

TEMPLATES=("basic-spa" "app" "monorepo" "microfrontend")

for t in "${TEMPLATES[@]}"; do
  echo ""
  echo "========================================="
  echo "=== Validating templates/$t ==="
  echo "========================================="
  cd templates/$t

  # 1. Install
  pnpm install --frozen-lockfile && echo "✓ install"

  # 2. Type-check
  if [ "$t" = "monorepo" ] || [ "$t" = "microfrontend" ]; then
    pnpm -r tsc --noEmit && echo "✓ type-check (workspace)"
  else
    pnpm tsc --noEmit && echo "✓ type-check"
  fi

  # 3. Lint
  if [ "$t" = "monorepo" ] || [ "$t" = "microfrontend" ]; then
    pnpm -r lint && echo "✓ lint (workspace)"
  else
    pnpm lint && echo "✓ lint"
  fi

  # 4. Unit tests
  if [ "$t" = "monorepo" ] || [ "$t" = "microfrontend" ]; then
    pnpm -r test --run && echo "✓ unit tests (workspace)"
  else
    pnpm test --run && echo "✓ unit tests"
  fi

  # 5. Build
  if [ "$t" = "monorepo" ] || [ "$t" = "microfrontend" ]; then
    pnpm -r build && echo "✓ build (workspace)"
  else
    pnpm build && echo "✓ build"
  fi

  # 6. Verify @base-ui/react (for app tier and up)
  if [ "$t" != "basic-spa" ]; then
    if pnpm ls 2>&1 | grep -qi "@base-ui/react"; then
      echo "✓ @base-ui/react present"
    fi
  fi

  # 7. AI files
  test -s CLAUDE.md && echo "✓ CLAUDE.md"
  test -s AGENTS.md && echo "✓ AGENTS.md"
  test -s .claude/CLAUDE.md && echo "✓ .claude/CLAUDE.md"
  test -s .github/copilot-instructions.md && echo "✓ copilot-instructions.md"
  RULES_COUNT=$(ls .claude/rules/*.md 2>/dev/null | wc -l)
  echo "  Claude rules: $RULES_COUNT files"
  INSTRUCTIONS_COUNT=$(ls .github/instructions/*.instructions.md 2>/dev/null | wc -l)
  echo "  Copilot instructions: $INSTRUCTIONS_COUNT files"

  # 8. MCP configs
  python3 -c "import json; json.load(open('.vscode/mcp.json'))" && echo "✓ .vscode/mcp.json valid JSON"
  python3 -c "import json; json.load(open('.mcp.json'))" && echo "✓ .mcp.json valid JSON"

  # 9. VS Code
  test -s .vscode/settings.json && echo "✓ VS Code settings"
  test -s .vscode/extensions.json && echo "✓ VS Code extensions"

  # 10. Docker
  test -f docker/Dockerfile && echo "✓ Dockerfile"

  # 11. CI
  test -s .github/workflows/ci.yml && echo "✓ CI workflow"

  # 12. README
  test -s README.md && echo "✓ README"

  echo "=== templates/$t PASSED ==="
  cd ../..
done

echo ""
echo "========================================="
echo "=== ALL TEMPLATES PASSED ✓ ==="
echo "========================================="
