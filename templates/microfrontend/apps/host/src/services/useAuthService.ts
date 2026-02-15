import type { AuthService, User } from '@repo/shell-context';
import { useCallback, useState } from 'react';

/**
 * Host-provided authentication service
 * This is a mock implementation - replace with real auth in production
 */
export function useAuthService(): AuthService {
  // Initialize with a mock user for development
  const [user, setUser] = useState<User | null>({
    id: '1',
    name: 'Demo User',
    email: 'demo@example.com',
    roles: ['user', 'admin'],
  });

  const hasRole = useCallback(
    (role: string) => {
      return user?.roles.includes(role) ?? false;
    },
    [user]
  );

  const hasAnyRole = useCallback(
    (roles: string[]) => {
      return roles.some((role) => user?.roles.includes(role));
    },
    [user]
  );

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return {
    user,
    isAuthenticated: user !== null,
    hasRole,
    hasAnyRole,
    logout,
  };
}
