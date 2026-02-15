import { useShell } from '@repo/shell-context';
import { Button, Input } from '@repo/shared-ui';
import { useState } from 'react';

/**
 * Example Settings Component
 *
 * Demonstrates role-based access control.
 * This route requires 'admin' role (see routeManifest.ts).
 * Accessible at /example/settings.
 */

export function ExampleSettings() {
  const { auth, theme, notification } = useShell();
  const [primaryColor, setPrimaryColor] = useState(theme.theme.primaryColor);
  const [accentColor, setAccentColor] = useState(theme.theme.accentColor);

  const handleSaveColors = () => {
    theme.setPrimaryColor(primaryColor);
    theme.setAccentColor(accentColor);
    notification.success('Theme colors updated');
  };

  const handleReset = () => {
    setPrimaryColor('oklch(0.56 0.24 264)');
    setAccentColor('oklch(0.70 0.20 150)');
    notification.info('Colors reset to defaults');
  };

  if (!auth.hasRole('admin')) {
    return (
      <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-8 text-center">
        <h2 className="mb-2 text-xl font-semibold text-red-900 dark:text-red-100">
          Access Denied
        </h2>
        <p className="text-sm text-red-800 dark:text-red-200">
          You need the 'admin' role to access this page.
        </p>
        <p className="mt-4 text-xs text-red-700 dark:text-red-300">
          Current roles: {auth.user?.roles.join(', ') || 'none'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="mt-2 text-muted-foreground">
          Configure the example feature (admin only).
        </p>
      </div>

      <div className="rounded-lg border border-blue-500/20 bg-blue-500/10 p-4">
        <p className="text-sm text-blue-900 dark:text-blue-100">
          <strong>Role-Based Access:</strong> This page is only accessible to users with
          the 'admin' role. This is enforced at the route manifest level.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">
              Theme Configuration
            </h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="primaryColor" className="mb-2 block text-sm font-medium">
                  Primary Color (oklch)
                </label>
                <Input
                  id="primaryColor"
                  type="text"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  placeholder="oklch(0.56 0.24 264)"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Format: oklch(lightness chroma hue)
                </p>
              </div>

              <div>
                <label htmlFor="accentColor" className="mb-2 block text-sm font-medium">
                  Accent Color (oklch)
                </label>
                <Input
                  id="accentColor"
                  type="text"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  placeholder="oklch(0.70 0.20 150)"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Format: oklch(lightness chroma hue)
                </p>
              </div>

              <div className="flex gap-2 pt-2">
                <Button onClick={handleSaveColors}>Save Colors</Button>
                <Button onClick={handleReset} variant="outline">
                  Reset to Defaults
                </Button>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">
              Feature Flags
            </h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input type="checkbox" className="h-4 w-4" defaultChecked />
                <span className="text-sm">Enable advanced features</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="h-4 w-4" />
                <span className="text-sm">Debug mode</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="h-4 w-4" defaultChecked />
                <span className="text-sm">Analytics tracking</span>
              </label>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">
              Current User
            </h2>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-medium">Name:</span> {auth.user?.name || 'Unknown'}
              </div>
              <div>
                <span className="font-medium">Email:</span>{' '}
                {auth.user?.email || 'Unknown'}
              </div>
              <div>
                <span className="font-medium">Roles:</span>{' '}
                <div className="mt-1 flex flex-wrap gap-1">
                  {auth.user?.roles.map((role) => (
                    <span
                      key={role}
                      className="rounded bg-primary/10 px-2 py-0.5 text-xs font-medium"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">Security</h2>
            <p className="mb-4 text-sm text-muted-foreground">
              Settings pages often contain sensitive configuration. This page demonstrates
              how role-based access control works in a microfrontend.
            </p>
            <Button
              onClick={() => notification.warning('This is a demo - no actual logout')}
              variant="outline"
              className="w-full"
            >
              Change Password
            </Button>
          </div>

          <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-4">
            <p className="text-sm text-green-900 dark:text-green-100">
              <strong>Admin Access Confirmed:</strong> You have the necessary permissions
              to view and modify these settings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExampleSettings;
