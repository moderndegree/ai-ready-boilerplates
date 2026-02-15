import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('renders the main heading', () => {
    render(<App />);
    expect(screen.getByText(/React 19 \+ Vite \+ TailwindCSS v4/i)).toBeInTheDocument();
  });

  it('renders the description text', () => {
    render(<App />);
    expect(
      screen.getByText(/Minimal SPA boilerplate with TypeScript, Biome, and modern best practices/i)
    ).toBeInTheDocument();
  });

  it('displays initial count of 0', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /count: 0/i })).toBeInTheDocument();
  });

  it('increments count when button is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    const button = screen.getByRole('button', { name: /count: 0/i });
    await user.click(button);

    expect(screen.getByRole('button', { name: /count: 1/i })).toBeInTheDocument();
  });

  it('increments count multiple times', async () => {
    const user = userEvent.setup();
    render(<App />);

    const button = screen.getByRole('button', { name: /count: 0/i });
    await user.click(button);
    await user.click(button);
    await user.click(button);

    expect(screen.getByRole('button', { name: /count: 3/i })).toBeInTheDocument();
  });
});
