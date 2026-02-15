---
applyTo:
  - "src/**/*.test.{ts,tsx}"
  - "src/**/*.spec.{ts,tsx}"
---
# Testing Conventions

This project uses Vitest with Testing Library for React component tests.

## Test File Location

Co-locate tests with source files:
- `App.tsx` → `App.test.tsx`

## Test Structure

Use `describe` and `it`:

```tsx
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MyComponent } from './MyComponent';

describe('MyComponent', () => {
  it('renders the title', () => {
    render(<MyComponent title="Hello" />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  it('calls onClick when button is clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<MyComponent onClick={handleClick} />);
    await user.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledOnce();
  });
});
```

## Query Priority

1. `getByRole` — Accessibility-first
2. `getByLabelText` — Form fields
3. `getByText` — Non-interactive text
4. `getByTestId` — Last resort only

## User Interactions

Always use `@testing-library/user-event`:

```tsx
const user = userEvent.setup();
await user.click(element);
await user.type(input, 'text');
```

## Async Testing

```tsx
it('loads data', async () => {
  render(<AsyncComponent />);
  expect(await screen.findByText('Loaded')).toBeInTheDocument();
});
```

## Mocking

```tsx
const mockFn = vi.fn();
vi.mock('@/lib/api', () => ({
  fetchData: vi.fn(() => Promise.resolve({ data: 'mock' }))
}));
```

## Common Pitfalls

- 🚫 Using `getByTestId` as default — prefer `getByRole`
- 🚫 Not awaiting `userEvent` interactions
- 🚫 Using `fireEvent` — use `userEvent` instead
- 🚫 Testing implementation details — test behavior

## Related

- See [react.instructions.md] for component patterns
- See `src/test/setup.ts` for test configuration
