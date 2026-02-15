import type { NavigationService } from '@repo/shell-context';
import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router';

/**
 * Host-provided navigation service
 */
export function useNavigationService(): NavigationService {
  const navigate = useNavigate();
  const location = useLocation();

  const navigateTo = useCallback(
    (path: string) => {
      navigate(path);
    },
    [navigate]
  );

  const goBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  const goForward = useCallback(() => {
    navigate(1);
  }, [navigate]);

  return {
    navigate: navigateTo,
    goBack,
    goForward,
    currentPath: location.pathname,
  };
}
