import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="max-w-md rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-4 text-3xl font-bold text-gray-900">React 19 + Vite + TailwindCSS v4</h1>
        <p className="mb-6 text-gray-600">
          Minimal SPA boilerplate with TypeScript, Biome, and modern best practices.
        </p>
        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700"
          >
            Count: {count}
          </button>
          <p className="text-sm text-gray-500">Click the button to increment</p>
        </div>
      </div>
    </div>
  );
}

export { App };
