---
applyTo:
  - "src/**/*.tsx"
  - "src/**/*.ts"
---
# React Conventions

This project uses React 19 with functional components and the built-in Compiler.

## Component Definition

Use function declarations with named exports:

```tsx
interface MyComponentProps {
  title: string;
  onClick?: () => void;
}

function MyComponent({ title, onClick }: MyComponentProps) {
  return <button type="button" onClick={onClick}>{title}</button>;
}

export { MyComponent };
```

Never use arrow functions for components or `React.FC`.

## Props and Types

- Use `interface` for props (not `type`)
- Type props explicitly
- Avoid `React.FC` — prefer explicit return types or none

## Hooks

- Call hooks at the top of the component
- Never call conditionally or in loops
- Use `use` prefix for custom hooks

## Event Handlers

```tsx
// Simple inline
<button type="button" onClick={() => setCount(c => c + 1)}>

// Complex - separate function
function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  // logic...
}
<form onSubmit={handleSubmit}>
```

## React Compiler

React 19 includes automatic optimization. You don't need manual memoization in most cases.

## Common Pitfalls

- 🚫 Using `any` type
- 🚫 Mutating state directly
- 🚫 Missing dependencies in `useEffect`
- 🚫 Using keys as array indices

## Related

- See [testing.instructions.md] for testing patterns
- See [tailwind.instructions.md] for styling
