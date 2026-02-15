---
name: create-feature
description: Scaffold a new feature module with components, hooks, and types
user-invokable: true
---

# Create Feature Module Skill

This skill guides you through creating a new feature module in the feature-based directory structure.

## Prerequisites

- The project is a `templates/app/` template (or higher tier)
- `src/features/` directory exists

## Feature Module Structure

```
src/features/<feature-name>/
├── components/           # Feature-specific components
│   └── <component>.tsx
├── hooks/                # Feature-specific hooks
│   └── use-<hook>.ts
├── types.ts              # Feature-specific TypeScript types
└── index.ts              # Barrel export
```

## Process

### 1. Determine Feature Name

Ask the user for the feature name. Use kebab-case:

- `user-profile`
- `todo-list`
- `settings-panel`
- `data-table`

### 2. Create Directory Structure

```bash
mkdir -p src/features/<feature-name>/components
mkdir -p src/features/<feature-name>/hooks
```

### 3. Create `types.ts`

```tsx
// src/features/<feature-name>/types.ts

/**
 * Types for the <Feature Name> feature module.
 */

interface <Feature>Item {
  id: string;
  // Add properties here
}

export type { <Feature>Item };
```

Example for `user-profile`:

```tsx
interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export type { UserProfile };
```

### 4. Create a Hook

```tsx
// src/features/<feature-name>/hooks/use-<feature>.ts

import { useState } from 'react';
import type { <Feature>Item } from '../types';

/**
 * Hook for managing <feature> state.
 */
function use<Feature>() {
  const [items, setItems] = useState<<Feature>Item[]>([]);

  function addItem(item: <Feature>Item) {
    setItems((prev) => [...prev, item]);
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return {
    items,
    addItem,
    removeItem,
    isEmpty: items.length === 0,
  };
}

export { use<Feature> };
```

### 5. Create a Component

```tsx
// src/features/<feature-name>/components/<feature>-card.tsx

import { cn } from '@/lib/utils';
import type { <Feature>Item } from '../types';

interface <Feature>CardProps {
  item: <Feature>Item;
  className?: string;
}

function <Feature>Card({ item, className }: <Feature>CardProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4 shadow-sm', className)}>
      <h3 className="font-semibold text-card-foreground">{item.name}</h3>
      {/* Add content here */}
    </div>
  );
}

export { <Feature>Card };
```

### 6. Create Barrel Export

```tsx
// src/features/<feature-name>/index.ts

/**
 * <Feature Name> Feature Module
 *
 * This module contains all components, hooks, and types for the <feature> feature.
 */

export { <Feature>Card } from './components/<feature>-card';
export { use<Feature> } from './hooks/use-<feature>';
export type { <Feature>Item } from './types';
```

### 7. Update Feature Usage

Show the user how to import from the feature:

```tsx
import { <Feature>Card, use<Feature> } from '@/features/<feature-name>';

function MyPage() {
  const { items } = use<Feature>();
  
  return (
    <div>
      {items.map((item) => (
        <<Feature>Card key={item.id} item={item} />
      ))}
    </div>
  );
}
```

## Example Workflow

**User**: "I need a feature module for managing todos"

**Agent**:
1. Create directory: `src/features/todo-list/`
2. Create `types.ts`:
   ```tsx
   interface TodoItem {
     id: string;
     title: string;
     completed: boolean;
   }
   export type { TodoItem };
   ```
3. Create `hooks/use-todo.ts`
4. Create `components/todo-card.tsx`
5. Create `index.ts` with barrel exports
6. Show usage example

## Best Practices

### ✅ Do

- Use kebab-case for feature directory names
- Keep features self-contained
- Export through barrel `index.ts`
- Type all props and return values
- Add JSDoc comments to hooks and components

### ❌ Don't

- Create circular dependencies between features
- Import from another feature's internal files (use the barrel export)
- Put shared utilities in feature modules (use `src/lib/` instead)

## Common Issues

### "Feature already exists"

Check `src/features/<feature-name>/` — you may want to extend an existing feature instead.

### "Types not found"

Ensure `types.ts` is created and exports are correct:

```tsx
export type { MyType };  // ✓ Correct
export { MyType };        // ✗ Wrong (for types)
```

## Related

- [React conventions](.claude/rules/react.md)
- [Path aliases](.claude/rules/path-aliases.md)
- [Testing](.claude/rules/testing.md)
