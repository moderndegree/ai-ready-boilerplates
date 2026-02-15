---
paths:
  - "src/**/*.tsx"
  - "src/**/*.ts"
---
# React 19 Conventions

This project uses React 19.2.x with the built-in React Compiler for automatic optimizations.

## Component Definition

### ✅ Always Use Function Declarations

```tsx
function MyComponent({ title }: MyComponentProps) {
  return <div>{title}</div>;
}

export { MyComponent };
```

### ❌ Never Use Arrow Functions for Components

```tsx
// Bad - harder to debug, worse stack traces
const MyComponent = ({ title }: MyComponentProps) => <div>{title}</div>;

// Bad - no hoisting, can't use before definition
export const MyComponent: React.FC<MyComponentProps> = ({ title }) => (
  <div>{title}</div>
);
```

**Rationale**: Function declarations have better stack traces, work with React DevTools naming, and can be hoisted.

## Props and Types

### ✅ Use Interface for Props

```tsx
interface MyComponentProps {
  title: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

function MyComponent({ title, onClick, children }: MyComponentProps) {
  return (
    <button type="button" onClick={onClick}>
      {title}
      {children}
    </button>
  );
}
```

### ❌ Avoid React.FC and Type for Props

```tsx
// Bad - React.FC is no longer recommended
const MyComponent: React.FC<{ title: string }> = ({ title }) => {
  return <div>{title}</div>;
};

// Bad - use interface instead
type MyComponentProps = {
  title: string;
};
```

**Rationale**: `interface` is more flexible (can be extended), and `React.FC` was removed from recommended patterns in modern React.

## Exports

### ✅ Use Named Exports

```tsx
function Button({ children }: ButtonProps) {
  return <button type="button">{children}</button>;
}

export { Button };
```

### ❌ Avoid Default Exports

```tsx
// Bad - harder to refactor, less IDE support
export default function Button({ children }: ButtonProps) {
  return <button type="button">{children}</button>;
}
```

**Rationale**: Named exports provide better IDE autocomplete, easier refactoring, and clearer import statements.

## Hooks

### Rules
- Always call hooks at the top of the component body
- Never call hooks conditionally or in loops
- Use `use` prefix for custom hooks

### ✅ Good Hook Usage

```tsx
function UserProfile({ userId }: UserProfileProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser(userId).then(setUser).finally(() => setLoading(false));
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found</div>;

  return <div>{user.name}</div>;
}
```

### ❌ Bad Hook Usage

```tsx
function UserProfile({ userId }: UserProfileProps) {
  const [loading, setLoading] = useState(true);

  if (loading) {
    // Bad - hooks called conditionally
    const [user, setUser] = useState<User | null>(null);
  }

  return <div>...</div>;
}
```

## Event Handlers

### ✅ Inline for Simple Logic

```tsx
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button type="button" onClick={() => setCount((c) => c + 1)}>
      Count: {count}
    </button>
  );
}
```

### ✅ Separate Function for Complex Logic

```tsx
function Form() {
  const [data, setData] = useState({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Complex logic here
    validateForm(data);
    submitForm(data);
  }

  return <form onSubmit={handleSubmit}>...</form>;
}
```

## React Compiler

React 19 includes the React Compiler by default. You don't need manual memoization in most cases.

### ✅ Let the Compiler Optimize

```tsx
function ExpensiveComponent({ data }: Props) {
  // No need for useMemo or useCallback
  // The compiler handles optimization
  const processed = processData(data);

  return <div>{processed}</div>;
}
```

### ⚠️ Use Memoization Only When Needed

```tsx
// Only if you have proven performance issues
function VeryExpensiveComponent({ data }: Props) {
  const processed = useMemo(() => heavyComputation(data), [data]);
  return <div>{processed}</div>;
}
```

## Common Pitfalls

- 🚫 Using `any` type for props or state
- 🚫 Mutating state directly: `state.items.push(newItem)` — use `setState([...state.items, newItem])`
- 🚫 Forgetting dependencies in `useEffect`
- 🚫 Not cleaning up side effects (event listeners, timers, subscriptions)
- 🚫 Using keys as array indices for dynamic lists

## Related Files

- [TypeScript conventions](.claude/rules/typescript.md) — Type patterns
- [Testing conventions](.claude/rules/testing.md) — How to test React components
- [TailwindCSS patterns](.claude/rules/tailwindcss.md) — Styling React components
