import { QueryClient } from '@tanstack/react-query';

/**
 * Global TanStack Query client configuration.
 *
 * Default options:
 * - Queries: 5 minute stale time, no refetch on window focus
 * - Mutations: No retries
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
      retry: 1,
    },
    mutations: {
      retry: false,
    },
  },
});

export { queryClient };
