import type { NotificationOptions, NotificationService } from '@repo/shell-context';
import { useCallback } from 'react';

/**
 * Host-provided notification service
 * This is a simple console-based implementation - replace with a real toast/notification system
 */
export function useNotificationService(): NotificationService {
  const show = useCallback((message: string, options?: NotificationOptions) => {
    const severity = options?.severity || 'info';
    console.log(`[${severity.toUpperCase()}]`, message);
    // TODO: Integrate with a real notification library (e.g., sonner, react-hot-toast)
  }, []);

  const info = useCallback(
    (message: string) => {
      show(message, { severity: 'info' });
    },
    [show]
  );

  const success = useCallback(
    (message: string) => {
      show(message, { severity: 'success' });
    },
    [show]
  );

  const warning = useCallback(
    (message: string) => {
      show(message, { severity: 'warning' });
    },
    [show]
  );

  const error = useCallback(
    (message: string) => {
      show(message, { severity: 'error' });
    },
    [show]
  );

  return {
    show,
    info,
    success,
    warning,
    error,
  };
}
