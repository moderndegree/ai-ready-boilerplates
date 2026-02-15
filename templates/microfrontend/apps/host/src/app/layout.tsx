import {
  useAuthService,
  useNavigationService,
  useNotificationService,
  useThemeService,
} from '@/services';
import { ShellProvider } from '@repo/shell-context';
import { Outlet } from 'react-router';

/**
 * Root layout that provides shell services to the entire application
 * and all micro-frontends
 */
export function Layout() {
  const auth = useAuthService();
  const theme = useThemeService();
  const navigation = useNavigationService();
  const notification = useNotificationService();

  const services = {
    auth,
    theme,
    navigation,
    notification,
  };

  return (
    <ShellProvider services={services}>
      <div className="min-h-screen bg-background text-foreground">
        <Outlet />
      </div>
    </ShellProvider>
  );
}
