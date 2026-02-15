import type { ReactNode } from 'react';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import {
  ShellProvider,
  type ShellServices,
  type User,
  type Theme,
} from '@repo/shell-context';

/**
 * StandaloneShellProvider
 *
 * Provides mock shell services for standalone remote development.
 * When the remote is consumed by the host, the host's real ShellProvider is used instead.
 */

interface StandaloneShellProviderProps {
  children: ReactNode;
}

export function StandaloneShellProvider({ children }: StandaloneShellProviderProps) {
  const navigate = useNavigate();
  const location = useLocation();

  // Mock user state
  const [user] = useState<User>({
    id: 'standalone-user',
    name: 'Standalone User',
    email: 'standalone@example.com',
    roles: ['user', 'admin'],
  });

  // Mock theme state
  const [theme, setTheme] = useState<Theme>({
    mode: 'light',
    primaryColor: 'oklch(0.56 0.24 264)',
    accentColor: 'oklch(0.70 0.20 150)',
  });

  // Mock shell services
  const shellServices: ShellServices = {
    auth: {
      user,
      isAuthenticated: true,
      hasRole: (role: string) => user.roles.includes(role),
      hasAnyRole: (roles: string[]) => roles.some((role) => user.roles.includes(role)),
      logout: () => {
        console.log('[Standalone] Logout called');
      },
    },
    theme: {
      theme,
      setMode: (mode: 'light' | 'dark') => {
        console.log('[Standalone] Theme mode changed to:', mode);
        setTheme((prev) => ({ ...prev, mode }));
      },
      toggleMode: () => {
        console.log('[Standalone] Theme mode toggled');
        setTheme((prev) => ({
          ...prev,
          mode: prev.mode === 'light' ? 'dark' : 'light',
        }));
      },
      setPrimaryColor: (color: string) => {
        console.log('[Standalone] Primary color changed to:', color);
        setTheme((prev) => ({ ...prev, primaryColor: color }));
      },
      setAccentColor: (color: string) => {
        console.log('[Standalone] Accent color changed to:', color);
        setTheme((prev) => ({ ...prev, accentColor: color }));
      },
    },
    navigation: {
      navigate: (path: string) => {
        console.log('[Standalone] Navigate to:', path);
        navigate(path);
      },
      goBack: () => {
        console.log('[Standalone] Go back');
        navigate(-1);
      },
      goForward: () => {
        console.log('[Standalone] Go forward');
        navigate(1);
      },
      currentPath: location.pathname,
    },
    notification: {
      show: (message: string, options?) => {
        console.log('[Standalone] Notification:', message, options);
      },
      info: (message: string) => {
        console.log('[Standalone] Info:', message);
      },
      success: (message: string) => {
        console.log('[Standalone] Success:', message);
      },
      warning: (message: string) => {
        console.warn('[Standalone] Warning:', message);
      },
      error: (message: string) => {
        console.error('[Standalone] Error:', message);
      },
    },
  };

  return <ShellProvider services={shellServices}>{children}</ShellProvider>;
}
