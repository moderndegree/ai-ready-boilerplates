import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router';
import '@/styles/app.css';
import { queryClient } from '@/lib/query-client';
import { discoverRemoteRoutes } from '@/lib/route-builder';
import { Layout } from './layout';
import { HomePage } from './pages/home';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

/**
 * Initialize the host application
 * 1. Discover routes from all registered remotes
 * 2. Build the router with host + remote routes
 * 3. Render the application
 */
async function initializeApp() {
  // List of registered remotes - update this when adding new remotes
  const remoteNames: string[] = [
    // 'remote-example', // Uncomment when remote is ready
  ];

  // Discover routes from all remotes
  const remoteRoutes = await discoverRemoteRoutes(remoteNames);

  // Build the complete router
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        // Host routes
        {
          index: true,
          element: <HomePage />,
        },
        // Remote routes
        ...remoteRoutes,
      ],
    },
  ]);

  createRoot(rootElement).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center">
              <div className="text-lg text-gray-600">Loading...</div>
            </div>
          }
        >
          <RouterProvider router={router} />
        </Suspense>
      </QueryClientProvider>
    </StrictMode>
  );
}

// Start the application
initializeApp().catch((error) => {
  console.error('Failed to initialize app:', error);
  rootElement.innerHTML = '<div>Failed to load application</div>';
});
