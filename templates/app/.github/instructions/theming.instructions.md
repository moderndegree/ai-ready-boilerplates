---
applyTo:
  - "src/theme/**/*.css"
  - "src/styles/app.css"
---

# Theming Conventions

## Theme Architecture

- `src/theme/tokens.css` — Core design tokens
- `src/theme/brand-*.css` — Brand-specific overrides
- `src/styles/app.css` — Imports theme files

## Color System

Always use `oklch()` for brand colors:

```css
--color-brand-primary: oklch(0.56 0.24 264);
```

Why oklch? Perceptually uniform, wider gamut (P3), easier manipulation.

## Creating a Brand

1. Copy `brand-default.css` to `brand-newbrand.css`
2. Update color tokens
3. Import in `app.css`:
   ```css
   @import "../theme/brand-newbrand.css";
   ```

## Dark Mode

Use `.dark` class variants:

```css
:root {
  --primary: oklch(0.56 0.24 264);
}

.dark {
  --primary: oklch(0.72 0.18 264);
}
```

## Component Tokens

shadcn/ui uses:
- `--background`, `--foreground`
- `--primary`, `--primary-foreground`
- `--muted`, `--accent`, `--destructive`
- `--border`, `--input`, `--ring`

## Usage

### In CSS
```css
background: var(--brand-header-bg);
```

### In JSX (Tailwind)
```tsx
<div className="bg-primary text-primary-foreground">
```

### Inline style
```tsx
<div style={{ backgroundColor: 'var(--brand-header-bg)' }}>
```

## Best Practices

✅ Use oklch() for all brand colors
✅ Define semantic variables (`--color-success`, `--color-error`)
✅ Test light and dark mode
✅ Keep brand overrides in separate files

❌ Don't hardcode colors (`bg-blue-500`)
❌ Don't mix oklch with rgb/hsl
❌ Don't duplicate definitions
