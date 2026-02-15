---
paths:
  - "src/theme/**/*.css"
  - "src/styles/app.css"
---

# Branding & Theming Conventions

This template uses a layered theming system built on TailwindCSS v4 CSS custom properties.

## Architecture

```
src/
├── theme/
│   ├── tokens.css         # Core design tokens (colors, fonts, spacing)
│   ├── brand-default.css  # Default brand overrides
│   └── brand-example.css  # Example alternative brand
└── styles/
    └── app.css            # Main stylesheet (imports theme files)
```

## Theme Layers

### 1. Design Tokens (tokens.css)

Defines the foundation: colors, typography, spacing, shadows, transitions.

```css
@theme {
  /* Brand colors */
  --color-brand-primary: oklch(0.56 0.24 264);
  --color-brand-secondary: oklch(0.72 0.18 142);
  --color-brand-accent: oklch(0.68 0.26 28);

  /* Semantic colors */
  --color-success: oklch(0.72 0.19 142);
  --color-warning: oklch(0.82 0.17 84);
  --color-error: oklch(0.58 0.24 27);

  /* Typography */
  --font-sans: "Inter", system-ui, sans-serif;
  --font-mono: "Fira Code", monospace;

  /* Spacing */
  --spacing-page: 1.5rem;
  --spacing-section: 3rem;
}
```

### 2. Brand Overrides (brand-*.css)

Customizes the theme for a specific brand or client.

```css
/* brand-default.css */
:root {
  --brand-name: "Default";
  --brand-header-bg: var(--background);
  --brand-header-text: var(--foreground);
}
```

### 3. Component Tokens (app.css)

shadcn/ui components use these CSS custom properties:

- `--background`, `--foreground`
- `--primary`, `--primary-foreground`
- `--secondary`, `--secondary-foreground`
- `--muted`, `--muted-foreground`
- `--accent`, `--accent-foreground`
- `--destructive`, `--destructive-foreground`
- `--border`, `--input`, `--ring`

These are defined in `app.css` and can be overridden in brand files.

## Color System

### Use oklch() for colors

Wide-gamut P3 color space, better for modern displays.

**Format**: `oklch(lightness chroma hue)`

```css
--color-brand-primary: oklch(0.56 0.24 264); /* Blue */
--color-brand-secondary: oklch(0.72 0.18 142); /* Green */
--color-brand-accent: oklch(0.68 0.26 28); /* Orange */
```

**Why oklch?**

- Perceptually uniform (equal lightness looks equal)
- Wider gamut than sRGB
- Easier to manipulate (change hue without affecting lightness)

### Converting from hex

Use a tool like [oklch.com](https://oklch.com/) to convert:

- `#3b82f6` → `oklch(0.56 0.24 264)`

### Light/Dark Mode

```css
:root {
  --primary: oklch(0.56 0.24 264); /* Brand blue */
}

.dark {
  --primary: oklch(0.72 0.18 264); /* Lighter blue for dark mode */
}
```

## Creating a New Brand

1. **Duplicate an existing brand file**:
   ```bash
   cp src/theme/brand-default.css src/theme/brand-acme.css
   ```

2. **Update custom properties**:
   ```css
   /* brand-acme.css */
   @theme {
     --color-brand-primary: oklch(0.62 0.28 340); /* Acme purple */
   }

   :root {
     --brand-name: "Acme Corp";
     --primary: oklch(0.62 0.28 340);
     --primary-foreground: oklch(0.98 0 0);
   }
   ```

3. **Import in app.css**:
   ```css
   @import "../theme/tokens.css";
   @import "../theme/brand-acme.css"; /* Change this line */
   ```

4. **Rebuild**:
   ```bash
   pnpm build
   ```

## Using Theme Tokens in Components

### CSS Custom Properties

```tsx
<div style={{ backgroundColor: 'var(--brand-header-bg)', color: 'var(--brand-header-text)' }}>
  Header
</div>
```

### Tailwind Utility Classes

```tsx
<div className="bg-primary text-primary-foreground">
  Primary button
</div>
```

## Component-Level Overrides

For component-specific theming:

```tsx
<Button
  style={{
    '--primary': 'oklch(0.68 0.26 28)',
  } as React.CSSProperties}
>
  Custom color button
</Button>
```

## Dark Mode

The template supports dark mode via the `.dark` class. Toggle it by adding/removing the class from `<html>`:

```tsx
function ThemeToggle() {
  function toggleDark() {
    document.documentElement.classList.toggle('dark');
  }
  return <button onClick={toggleDark}>Toggle Dark Mode</button>;
}
```

## Best Practices

### ✅ Do

- Use `oklch()` for all brand colors
- Define semantic color variables (`--color-success`, `--color-error`, etc.)
- Keep brand overrides in separate files
- Test in both light and dark mode
- Use CSS custom properties for runtime theming

### ❌ Don't

- Hardcode brand colors in components (`bg-blue-500`)
- Mix `oklch()` with `rgb()` or `hsl()`
- Duplicate color definitions across files
- Forget to update dark mode variants

## Troubleshooting

### Colors not applying

1. Check import order in `app.css` (tokens before brand)
2. Verify custom property names match
3. Rebuild: `pnpm build`

### Dark mode not working

1. Ensure `.dark` class is on `<html>` element
2. Check `.dark { ... }` overrides in brand file
3. Use browser DevTools to inspect computed styles

## Related Files

- [TailwindCSS conventions](.claude/rules/tailwindcss.md)
- [Component patterns](.claude/rules/shadcn-baseui.md)
