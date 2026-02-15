---
name: create-component
description: Scaffold a new shadcn/ui component using the shadcn CLI
user-invokable: true
---

# Create shadcn/ui Component Skill

This skill guides you through adding a new shadcn/ui component to the project.

## Prerequisites

- The project is a `templates/app/` template (or higher tier)
- shadcn/ui is configured (`components.json` exists)
- `@base-ui/react` is installed

## Process

### 1. Determine Component Name

Ask the user which component they want to add, or suggest common ones:

- `button` — Button component
- `input` — Text input field
- `dialog` — Modal dialog
- `card` — Card container
- `select` — Dropdown select
- `checkbox` — Checkbox input
- `switch` — Toggle switch
- `tabs` — Tab navigation
- `badge` — Status badge
- `toast` — Notification toast

### 2. Run shadcn CLI

```bash
npx shadcn@latest add <component-name>
```

Example:
```bash
npx shadcn@latest add button
```

This will:
- Download the component to `src/components/ui/<component>.tsx`
- Install any required dependencies
- Add imports to `src/lib/utils.ts` if needed

### 3. Verify Installation

Check that the component file exists:

```bash
ls src/components/ui/<component>.tsx
```

### 4. Create a Basic Test

If the component is user-interactive, create a test file:

```tsx
// src/components/ui/<component>.test.tsx
import { render, screen } from '@testing-library/react';
import { <Component> } from './<component>';

test('renders <component>', () => {
  render(<<Component> />);
  const element = screen.getByRole('...');
  expect(element).toBeInTheDocument();
});
```

### 5. Import and Use

Show the user how to import:

```tsx
import { <Component> } from '@/components/ui/<component>';

function MyPage() {
  return <<Component> />;
}
```

## Common Issues

### "Component not found in registry"

The component name is misspelled or not available. Run:

```bash
npx shadcn@latest add --help
```

to see available components.

### "@base-ui/react not found"

Install it:

```bash
pnpm add @base-ui/react
```

### "components.json not found"

Run:

```bash
npx shadcn@latest init
```

Select:
- Style: `base-nova`
- Base color: `neutral`
- CSS variables: `yes`

## Example Workflow

**User**: "I need a button component"

**Agent**:
1. Run `npx shadcn@latest add button`
2. Verify `src/components/ui/button.tsx` exists
3. Show import example:
   ```tsx
   import { Button } from '@/components/ui/button';

   <Button variant="default">Click me</Button>
   ```

## Related

- [shadcn-baseui.md](.claude/rules/shadcn-baseui.md) — Component conventions
- [testing.md](.claude/rules/testing.md) — Testing guidelines
