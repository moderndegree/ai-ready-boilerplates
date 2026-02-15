import { useShell } from '@repo/shell-context';
import type { ReactNode } from 'react';
import { Navigate } from 'react-router';

interface AuthGuardProps {
  children: ReactNode;
  redirectTo?: string;
}

/**
 * Route guard that checks authentication via shell context
 * Redirects unauthenticated users to the specified path
 */
export function AuthGuard({ children, redirectTo = '/login' }: AuthGuardProps) {
  const { auth } = useShell();

  if (!auth.isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
}
