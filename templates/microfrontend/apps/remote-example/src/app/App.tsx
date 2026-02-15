import { useShell } from '@repo/shell-context';
import { Button } from '@repo/shared-ui';

/**
 * Remote Example App
 *
 * This is the main entry point for the remote-example microfrontend.
 * It demonstrates how to use shell services provided by the host.
 */

function App() {
  const { auth, theme, navigation, notification } = useShell();

  const handleThemeToggle = () => {
    theme.toggleMode();
    notification.success('Theme mode toggled');
  };

  const handleNavigate = () => {
    navigation.navigate('/');
    notification.info('Navigating to home');
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">Remote Example</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            This is a microfrontend remote application demonstrating Module Federation.
          </p>
        </header>

        <div className="space-y-6">
          {/* Authentication demo */}
          <section className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-2xl font-semibold text-card-foreground">
              Authentication
            </h2>
            <div className="space-y-2 text-sm">
              <p>
                <strong>User:</strong> {auth.user?.name || 'Not authenticated'}
              </p>
              <p>
                <strong>Email:</strong> {auth.user?.email || 'N/A'}
              </p>
              <p>
                <strong>Roles:</strong> {auth.user?.roles.join(', ') || 'None'}
              </p>
              <p>
                <strong>Is Admin:</strong> {auth.hasRole('admin') ? 'Yes' : 'No'}
              </p>
            </div>
            <Button
              onClick={() => {
                auth.logout();
                notification.info('Logout called');
              }}
              variant="outline"
              className="mt-4"
            >
              Logout
            </Button>
          </section>

          {/* Theme demo */}
          <section className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-2xl font-semibold text-card-foreground">Theme</h2>
            <div className="space-y-2 text-sm">
              <p>
                <strong>Mode:</strong> {theme.theme.mode}
              </p>
              <p>
                <strong>Primary Color:</strong> {theme.theme.primaryColor}
              </p>
              <p>
                <strong>Accent Color:</strong> {theme.theme.accentColor}
              </p>
            </div>
            <Button onClick={handleThemeToggle} className="mt-4">
              Toggle Theme
            </Button>
          </section>

          {/* Navigation demo */}
          <section className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-2xl font-semibold text-card-foreground">
              Navigation
            </h2>
            <div className="space-y-2 text-sm">
              <p>
                <strong>Current Path:</strong> {navigation.currentPath}
              </p>
            </div>
            <div className="mt-4 flex gap-2">
              <Button onClick={handleNavigate}>Go to Home</Button>
              <Button onClick={() => navigation.goBack()} variant="outline">
                Go Back
              </Button>
            </div>
          </section>

          {/* Notification demo */}
          <section className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-2xl font-semibold text-card-foreground">
              Notifications
            </h2>
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => notification.info('This is an info message')}
                variant="outline"
              >
                Info
              </Button>
              <Button
                onClick={() => notification.success('Operation successful!')}
                variant="outline"
              >
                Success
              </Button>
              <Button
                onClick={() => notification.warning('This is a warning message')}
                variant="outline"
              >
                Warning
              </Button>
              <Button
                onClick={() => notification.error('An error occurred')}
                variant="outline"
              >
                Error
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
