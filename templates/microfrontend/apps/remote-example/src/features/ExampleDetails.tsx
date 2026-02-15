import { useShell } from '@repo/shell-context';
import { Button } from '@repo/shared-ui';
import { useMediaQuery } from '@repo/shared-utils';

/**
 * Example Details Component
 *
 * Demonstrates a nested route within the remote feature.
 * Accessible at /example/details.
 */

export function ExampleDetails() {
  const { notification, theme } = useShell();
  const isMobile = useMediaQuery('(max-width: 768px)');

  const handleAction = () => {
    notification.success('Action executed successfully');
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-3xl font-bold text-foreground">Details View</h1>
        <p className="mt-2 text-muted-foreground">
          Detailed information about the example feature.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">
              Feature Details
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="mb-2 font-medium">Current Theme</h3>
                <p className="text-sm text-muted-foreground">
                  The current theme mode is <strong>{theme.theme.mode}</strong>. The theme
                  is shared across all remotes through the shell context.
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-medium">Device</h3>
                <p className="text-sm text-muted-foreground">
                  You are currently viewing this on a{' '}
                  <strong>{isMobile ? 'mobile' : 'desktop'}</strong> device. This is
                  detected using a shared hook from @repo/shared-utils.
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-medium">Route Information</h3>
                <p className="text-sm text-muted-foreground">
                  This component is rendered at <code>/example/details</code>. It's
                  defined in the remote's routeManifest and dynamically loaded by the
                  host.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">Actions</h2>
            <div className="space-y-2">
              <Button onClick={handleAction} className="w-full">
                Execute Action
              </Button>
              <Button
                onClick={() => theme.toggleMode()}
                variant="outline"
                className="w-full"
              >
                Toggle Theme
              </Button>
              <Button
                onClick={() => notification.info('Info notification')}
                variant="outline"
                className="w-full"
              >
                Show Notification
              </Button>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-xl font-semibold text-card-foreground">
              Statistics
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Views:</span>
                <span className="font-medium">1,234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Active Users:</span>
                <span className="font-medium">42</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Performance:</span>
                <span className="font-medium text-green-600">Optimal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-6">
        <h3 className="mb-2 font-semibold text-yellow-900 dark:text-yellow-100">
          Development Note
        </h3>
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          This page demonstrates how nested routes work in a microfrontend architecture.
          Each route defined in the routeManifest can have its own component, metadata,
          and access controls.
        </p>
      </div>
    </div>
  );
}

export default ExampleDetails;
