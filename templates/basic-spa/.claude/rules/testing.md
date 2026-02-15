---
paths:
  - "src/**/*.test.{ts,tsx}"
  - "src/**/*.spec.{ts,tsx}"
  - "src/test/**/*.{ts,tsx}"
---
# Testing Conventions

This project uses Vitest + Testing Library for unit and integration tests.

## Test File Location

### ✅ Co-locate Tests with Components

```
src/
├── app/
│   ├── App.tsx
│   └── App.test.tsx       # Co-located test
├── components/
│   ├── Button.tsx
│   └── Button.test.tsx
```

**Rationale**: Co-location makes it easier to find tests, and tests move with components during refactoring.

## Test Structure

### ✅ Use describe + it Blocks

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<Button onClick={handleClick}>Click me</Button>);
    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledOnce();
  });
});
```

## Querying Elements

### ✅ Prefer getByRole (Accessibility-First)

```tsx
// Good - accessible, semantic
screen.getByRole('button', { name: /submit/i });
screen.getByRole('heading', { name: /welcome/i });
screen.getByRole('textbox', { name: /email/i });
```

### ⚠️ Use getByText for Non-Interactive Content

```tsx
// OK for paragraphs, labels, etc.
screen.getByText(/Welcome to our app/i);
```

### ❌ Avoid getByTestId (Last Resort)

```tsx
// Bad - not semantic, brittle
screen.getByTestId('submit-button');

// Only use when no better option:
screen.getByTestId('custom-widget');
```

**Query Priority**:
1. `getByRole` (best - matches accessibility tree)
2. `getByLabelText` (forms)
3. `getByPlaceholderText` (forms)
4. `getByText` (content)
5. `getByTestId` (last resort)

## User Interactions

### ✅ Use @testing-library/user-event

```tsx
import userEvent from '@testing-library/user-event';

it('handles user input', async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  await user.type(screen.getByLabelText(/email/i), 'user@example.com');
  await user.type(screen.getByLabelText(/password/i), 'secret123');
  await user.click(screen.getByRole('button', { name: /log in/i }));

  expect(screen.getByText(/welcome/i)).toBeInTheDocument();
});
```

### ❌ Don't Use fireEvent

```tsx
// Bad - doesn't simulate real user behavior
fireEvent.click(button);
fireEvent.change(input, { target: { value: 'text' } });
```

**Rationale**: `userEvent` simulates real browser events (focus, hover, key presses), while `fireEvent` dispatches single events.

## Async Testing

### ✅ Use await with Queries

```tsx
it('shows loading then content', async () => {
  render(<AsyncComponent />);

  // Wait for loading to disappear
  expect(screen.getByText(/loading/i)).toBeInTheDocument();

  // Wait for content to appear
  expect(await screen.findByText(/data loaded/i)).toBeInTheDocument();

  // Verify loading is gone
  expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
});
```

### Query Types for Async
- `getBy*` — Throws if not found (synchronous)
- `findBy*` — Returns promise, waits for element (async)
- `queryBy*` — Returns null if not found (for asserting absence)

## Mocking

### ✅ Mock Functions with vi.fn()

```tsx
import { vi } from 'vitest';

it('calls callback with correct args', () => {
  const handleSubmit = vi.fn();
  render(<Form onSubmit={handleSubmit} />);

  // ... trigger submit

  expect(handleSubmit).toHaveBeenCalledWith({ name: 'John', email: 'john@example.com' });
});
```

### ✅ Mock Modules with vi.mock()

```tsx
import { vi } from 'vitest';

vi.mock('@/lib/api', () => ({
  fetchUser: vi.fn().mockResolvedValue({ id: 1, name: 'Alice' }),
}));
```

## Test Organization

### ✅ Group Related Tests

```tsx
describe('Form validation', () => {
  it('shows error for empty email', () => { /* ... */ });
  it('shows error for invalid email format', () => { /* ... */ });
  it('accepts valid email', () => { /* ... */ });
});

describe('Form submission', () => {
  it('disables button during submit', () => { /* ... */ });
  it('shows success message on success', () => { /* ... */ });
  it('shows error message on failure', () => { /* ... */ });
});
```

### ✅ Use beforeEach for Common Setup

```tsx
describe('UserProfile', () => {
  let user: User;

  beforeEach(() => {
    user = { id: 1, name: 'Alice', email: 'alice@example.com' };
  });

  it('renders user name', () => {
    render(<UserProfile user={user} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
  });

  it('renders user email', () => {
    render(<UserProfile user={user} />);
    expect(screen.getByText('alice@example.com')).toBeInTheDocument();
  });
});
```

## Assertions

### ✅ Use jest-dom Matchers

```tsx
import '@testing-library/jest-dom/vitest';

// DOM presence
expect(element).toBeInTheDocument();
expect(element).not.toBeInTheDocument();

// Visibility
expect(element).toBeVisible();
expect(element).not.toBeVisible();

// Text content
expect(element).toHaveTextContent('Hello');
expect(element).toHaveTextContent(/hello/i);

// Form elements
expect(input).toHaveValue('text');
expect(checkbox).toBeChecked();
expect(button).toBeDisabled();

// Attributes
expect(element).toHaveAttribute('href', '/home');
expect(element).toHaveClass('active');
```

## Common Pitfalls

- 🚫 Using `getByTestId` instead of semantic queries
- 🚫 Using `fireEvent` instead of `userEvent`
- 🚫 Not awaiting async operations
- 🚫 Testing implementation details instead of behavior
- 🚫 Writing tests that depend on specific CSS class names
- 🚫 Not cleaning up side effects (timers, listeners, subscriptions)

## Test Patterns

### Testing Conditional Rendering

```tsx
it('shows error message when error prop is present', () => {
  render(<Alert error="Something went wrong" />);
  expect(screen.getByText('Something went wrong')).toBeInTheDocument();
});

it('does not show error message when error prop is null', () => {
  render(<Alert error={null} />);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});
```

### Testing Lists

```tsx
it('renders all items', () => {
  const items = ['Apple', 'Banana', 'Cherry'];
  render(<ItemList items={items} />);

  for (const item of items) {
    expect(screen.getByText(item)).toBeInTheDocument();
  }
});
```

### Testing Forms

```tsx
it('submits form with entered data', async () => {
  const handleSubmit = vi.fn();
  const user = userEvent.setup();

  render(<ContactForm onSubmit={handleSubmit} />);

  await user.type(screen.getByLabelText(/name/i), 'John Doe');
  await user.type(screen.getByLabelText(/email/i), 'john@example.com');
  await user.type(screen.getByLabelText(/message/i), 'Hello world');
  await user.click(screen.getByRole('button', { name: /submit/i }));

  expect(handleSubmit).toHaveBeenCalledWith({
    name: 'John Doe',
    email: 'john@example.com',
    message: 'Hello world',
  });
});
```

## Running Tests

```bash
# Watch mode (default)
pnpm test

# Run once (CI)
pnpm vitest run

# With coverage
pnpm vitest run --coverage

# Update snapshots
pnpm vitest run -u

# Run specific file
pnpm vitest run src/app/App.test.tsx
```

## Related Files

- [React conventions](.claude/rules/react.md) — Component patterns to test
- [Test setup](../src/test/setup.ts) — Global test configuration
- [Vitest config](../../vite.config.ts) — Test runner configuration
