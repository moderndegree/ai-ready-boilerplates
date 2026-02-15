/**
 * Example Feature Module
 *
 * This is a reference implementation demonstrating the feature-based
 * directory structure. Each feature module is self-contained with its
 * own components, hooks, types, and barrel export.
 *
 * Directory structure:
 *   src/features/example/
 *   ├── components/        # Feature-specific components
 *   │   └── example-card.tsx
 *   ├── hooks/             # Feature-specific hooks
 *   │   └── use-example.ts
 *   ├── types.ts           # Feature-specific types
 *   └── index.ts           # Barrel export (this file)
 */

export { ExampleCard } from './components/example-card';
export { useExample } from './hooks/use-example';
export type { ExampleItem } from './types';
