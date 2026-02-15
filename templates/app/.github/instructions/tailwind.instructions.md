---
applyTo:
  - "src/**/*.css"
  - "src/**/*.tsx"
---
# TailwindCSS Conventions

This project uses TailwindCSS v4 with CSS-first configuration.

## Configuration

All Tailwind config lives in CSS files using `@theme` blocks:

```css
@import "tailwindcss";

@theme {
  --color-primary: oklch(0.56 0.24 264);
  --font-sans: "Inter", system-ui, sans-serif;
  --breakpoint-3xl: 1920px;
}
```

**Never** create a `tailwind.config.js` file.

## Color System

Use oklch() for colors (wider P3 gamut):

```css
@theme {
  --color-brand-blue: oklch(0.56 0.24 264);
  --color-brand-green: oklch(0.65 0.18 142);
}
```

## Utility Classes in React

```tsx
<div className="flex flex-col gap-4 rounded-lg bg-gray-100 p-6">
  <h2 className="text-2xl font-bold text-gray-900">Title</h2>
</div>
```

## Conditional Classes

Use `clsx` or `cn` utility for dynamic classes:

```tsx
import { clsx } from 'clsx';

<button
  className={clsx(
    'rounded px-4 py-2',
    isActive ? 'bg-blue-500' : 'bg-gray-300'
  )}
>
```

## Dark Mode

Use the `dark:` modifier or custom CSS variables in `@theme`:

```tsx
<div className="bg-white dark:bg-gray-900">
```

## Responsive Design

Mobile-first breakpoint prefixes:

```tsx
<div className="w-full md:w-1/2 lg:w-1/3">
```

## Common Pitfalls

- 🚫 Creating `tailwind.config.js` — use `@theme` in CSS
- 🚫 Using `theme()` function — use CSS custom properties
- 🚫 Mixing hex colors with oklch — stick to oklch

## Related

- See [react.instructions.md] for component patterns
- See `src/styles/app.css` for theme configuration
