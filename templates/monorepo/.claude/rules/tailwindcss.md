---
paths:
  - "src/**/*.css"
  - "src/**/*.tsx"
---
# TailwindCSS v4 Patterns

This project uses TailwindCSS v4 with **CSS-first configuration** using `@theme` blocks.

## CSS-First Configuration

### ✅ Use @theme in CSS Files

```css
/* src/styles/app.css */
@import 'tailwindcss';

@theme {
  --color-brand-primary: oklch(0.56 0.24 264);
  --color-brand-secondary: oklch(0.72 0.18 142);
  --font-sans: 'Inter', system-ui, sans-serif;
  --radius-base: 0.5rem;
}
```

### ❌ Never Create tailwind.config.js

```js
// Bad - TailwindCSS v4 doesn't use JS config
export default {
  theme: {
    extend: {
      colors: { ... }
    }
  }
}
```

**Rationale**: TailwindCSS v4 uses CSS-first config for faster builds (3.5x faster) and better IDE support.

## Colors

### ✅ Use oklch() Color Space

```css
@theme {
  --color-brand-primary: oklch(0.56 0.24 264);
  --color-brand-accent: oklch(0.68 0.26 28);
  --color-gray-50: oklch(0.98 0 0);
  --color-gray-900: oklch(0.23 0 0);
}
```

**Format**: `oklch(L C H)`
- **L** (Lightness): 0–1 (0 = black, 1 = white)
- **C** (Chroma): 0–0.4 (saturation)
- **H** (Hue): 0–360 degrees

**Benefits**: Wider P3 color gamut, perceptually uniform, better dark mode colors.

### ❌ Avoid hex or rgb

```css
/* Bad - limited gamut, not perceptually uniform */
--color-brand-primary: #3B82F6;
--color-brand-accent: rgb(59, 130, 246);
```

## Utility Classes in React

### ✅ Apply Classes Directly

```tsx
function Button({ children }: ButtonProps) {
  return (
    <button
      type="button"
      className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
    >
      {children}
    </button>
  );
}
```

### ✅ Conditional Classes with String Interpolation

```tsx
function Alert({ type, children }: AlertProps) {
  const bgColor = type === 'error' ? 'bg-red-100' : 'bg-blue-100';
  const textColor = type === 'error' ? 'text-red-900' : 'text-blue-900';

  return (
    <div className={`rounded-md p-4 ${bgColor} ${textColor}`}>
      {children}
    </div>
  );
}
```

### ✅ Use clsx or cn Utility for Complex Logic

```tsx
// Create a utility in src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// Usage
function Button({ variant, size, className, children }: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        'rounded-md font-medium transition-colors',
        variant === 'primary' && 'bg-blue-600 text-white hover:bg-blue-700',
        variant === 'secondary' && 'bg-gray-200 text-gray-900 hover:bg-gray-300',
        size === 'sm' && 'px-2 py-1 text-sm',
        size === 'lg' && 'px-6 py-3 text-lg',
        className
      )}
    >
      {children}
    </button>
  );
}
```

## Custom Properties

### ✅ Define Brand Tokens in @theme

```css
@theme {
  /* Colors */
  --color-brand-primary: oklch(0.56 0.24 264);
  --color-on-brand: oklch(0.98 0 0);

  /* Typography */
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'Fira Code', monospace;

  /* Spacing */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;

  /* Borders */
  --radius-base: 0.5rem;
  --radius-lg: 0.75rem;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 oklch(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px oklch(0 0 0 / 0.1);
}
```

### ✅ Use Tokens in Utility Classes

```tsx
<div className="rounded-[var(--radius-base)] bg-brand-primary text-on-brand">
  Branded component
</div>
```

## Dark Mode

### ✅ Use Tailwind's dark: Variant

```tsx
function Card({ children }: CardProps) {
  return (
    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800 dark:text-white">
      {children}
    </div>
  );
}
```

### ✅ Define Dark Mode Colors in @theme

```css
@theme {
  --color-bg-primary: oklch(1 0 0);
  --color-text-primary: oklch(0.2 0 0);

  @media (prefers-color-scheme: dark) {
    --color-bg-primary: oklch(0.2 0 0);
    --color-text-primary: oklch(0.95 0 0);
  }
}
```

## Responsive Design

### ✅ Use Responsive Prefixes

```tsx
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  {/* Mobile: 1 column, tablet: 2, desktop: 3, large: 4 */}
</div>
```

### Breakpoints (TailwindCSS defaults)
- `sm:` — 640px
- `md:` — 768px
- `lg:` — 1024px
- `xl:` — 1280px
- `2xl:` — 1536px

## Container Queries (TailwindCSS v4)

### ✅ Use @container for Component-Scoped Responsive

```tsx
<div className="@container">
  <div className="grid @sm:grid-cols-2 @lg:grid-cols-3">
    {/* Responds to parent width, not viewport */}
  </div>
</div>
```

## Common Pitfalls

- 🚫 Creating `tailwind.config.js` (not needed in v4)
- 🚫 Using inline styles instead of utilities
- 🚫 Using hex colors instead of oklch
- 🚫 Not using semantic naming for brand colors
- 🚫 Forgetting to use `dark:` variants for dark mode

## Related Files

- [React conventions](.claude/rules/react.md) — Component patterns
- [Global styles](../src/styles/app.css) — @theme configuration
