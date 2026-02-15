import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { queryClient } from '@/lib/query-client';
import { StandaloneShellProvider } from '@/app/StandaloneShellProvider';
import App from '@/app/App';
import '@repo/shared-ui/theme';
import '@/styles/app.css';

// Standalone mode: runs the remote independently with mock shell services
// When consumed by host, this bootstrap won't be used

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
]);

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <StandaloneShellProvider>
        <RouterProvider router={router} />
      </StandaloneShellProvider>
    </QueryClientProvider>
  </StrictMode>,
);
