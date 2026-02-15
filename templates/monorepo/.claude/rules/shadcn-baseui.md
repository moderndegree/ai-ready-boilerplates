# shadcn/ui with Base UI — Component Guidelines

This template uses **shadcn/ui components** built on top of **Base UI primitives** from `@base-ui/react`.

**Important**: This is NOT using Radix UI. Base UI is MUI's headless component library.

## Installation

Always use the shadcn CLI to add components:

```bash
npx shadcn@latest add <component-name>
```

This installs components to `src/components/ui/`.

## Component Configuration

The `components.json` file defines the project's shadcn/ui setup:

- **Style**: `base-nova` (optimized for Base UI)
- **Base color**: `neutral`
- **CSS variables**: `true` (uses CSS custom properties for theming)
- **Tailwind**: `css` (TailwindCSS v4 CSS-first config)
- **Aliases**: `@/components` and `@/lib`

## Import Patterns

### Correct ✅

````tsx
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
````

### Incorrect ❌

```tsx
// Never import from @radix-ui/* (not installed)
import * as Dialog from '@radix-ui/react-dialog';

// Never import shadcn components from npm (they're local)
import { Button } from 'shadcn-ui';
```

## Base UI Primitives

shadcn/ui components use Base UI primitives. Common imports:

```tsx
import { Button as BaseButton } from '@base-ui/react/button';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
```

These are already wrapped by shadcn components — you rarely need to import them directly.

## Styling with class-variance-authority

shadcn/ui components use `cva` for variant styling:

```tsx
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'underline-offset-4 hover:underline text-primary',
      },
      size: {
        default: 'h-10 py-2 px-4',
        sm: 'h-9 px-3 rounded-md',
        lg: 'h-11 px-8 rounded-md',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);
```

## Custom Components

When creating custom components that use Base UI:

1. **Import the Base UI primitive**:
   ```tsx
   import { Button as BaseButton } from '@base-ui/react/button';
   ```

2. **Wrap with your styling**:
   ```tsx
   function MyButton({ className, ...props }) {
     return <BaseButton className={cn(buttonVariants(), className)} {...props} />;
   }
   ```

3. **Export from a ui/ file**:
   ```tsx
   // src/components/ui/my-button.tsx
   export { MyButton };
   ```

## Available Components

Check installed components:

```bash
ls src/components/ui/
```

To see all available shadcn/ui components:

```bash
npx shadcn@latest add --help
```

## Common Patterns

### Form with Input and Button

```tsx
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

function MyForm() {
  return (
    <form className="flex gap-2">
      <Input placeholder="Enter text..." />
      <Button>Submit</Button>
    </form>
  );
}
```

### Dialog (Modal)

```tsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

function MyDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogDescription>This action cannot be undone.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

## Testing shadcn/ui Components

Use Testing Library's accessibility queries:

```tsx
import { render, screen } from '@testing-library/react';
import { Button } from '@/components/ui/button';

test('button renders and is clickable', () => {
  render(<Button>Click me</Button>);
  const button = screen.getByRole('button', { name: /click me/i });
  expect(button).toBeInTheDocument();
});
```

## Troubleshooting

### "Module not found: @radix-ui/..."

You're trying to use Radix UI. This template uses Base UI instead. Install the component via:

```bash
npx shadcn@latest add <component>
```

### "Can't resolve '@base-ui/react/...'"

Make sure `@base-ui/react` is installed:

```bash
pnpm add @base-ui/react
```

### Component styling not working

Ensure `src/styles/app.css` imports the shadcn Tailwind CSS:

```css
@import "tailwindcss";
@import "shadcn/tailwind.css";
```

## Related Files

- [Testing conventions](.claude/rules/testing.md) — How to test components
- [TailwindCSS patterns](.claude/rules/tailwindcss.md) — Styling guidelines
- [Theming](.claude/rules/branding-theming.md) — Brand customization
