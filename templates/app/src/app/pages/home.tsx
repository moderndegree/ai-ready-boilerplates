import { Button } from '@/components/ui/button';
import { useState } from 'react';

function HomePage() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="max-w-md rounded-lg border bg-card p-8 shadow-md">
        <h1 className="mb-4 text-3xl font-bold text-foreground">
          React 19 + Vite + TailwindCSS v4
        </h1>
        <p className="mb-6 text-muted-foreground">
          Full-featured app template with React Router, TanStack Query, shadcn/ui, and comprehensive
          testing.
        </p>
        <div className="flex flex-col items-center gap-4">
          <Button onClick={() => setCount((c) => c + 1)}>Count: {count}</Button>
          <p className="text-sm text-muted-foreground">Click the button to increment</p>
        </div>
      </div>
    </div>
  );
}

export { HomePage };
