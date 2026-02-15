import { useShell } from '@repo/shell-context';
import { Button } from '@repo/shared-ui';

/**
 * Example Feature Component
 *
 * This is the main feature component that demonstrates a microfrontend feature.
 * It's loaded when the user navigates to /example.
 */

export function ExampleFeature() {
  const { notification } = useShell();

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-3xl font-bold text-foreground">Example Feature</h1>
        <p className="mt-2 text-muted-foreground">
          This is an example microfrontend feature loaded via Module Federation.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-3 text-xl font-semibold text-card-foreground">
            Feature Overview
          </h2>
          <p className="text-sm text-muted-foreground">
            This feature demonstrates how a remote microfrontend can be integrated into
            the host application. It has access to all shell services and can communicate
            with the host.
          </p>
          <Button
            onClick={() => notification.info('Feature interaction')}
            className="mt-4"
          >
            Interact with Feature
          </Button>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-3 text-xl font-semibold text-card-foreground">
            Shared Dependencies
          </h2>
          <p className="text-sm text-muted-foreground">
            This remote shares React, React Router, TanStack Query, and all @repo/*
            packages with the host. Module Federation ensures only one copy of each
            dependency is loaded.
          </p>
          <ul className="mt-4 space-y-1 text-sm">
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              React 19 (singleton)
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              React Router v7 (singleton)
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              @repo/shared-ui (singleton)
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              @repo/shell-context (singleton)
            </li>
          </ul>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="mb-3 text-xl font-semibold text-card-foreground">
          Module Federation Benefits
        </h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="mt-0.5">•</span>
            <span>
              <strong>Independent Deployment:</strong> This remote can be deployed without
              rebuilding the host
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5">•</span>
            <span>
              <strong>Runtime Integration:</strong> No build-time coupling between host
              and remote
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5">•</span>
            <span>
              <strong>Shared Context:</strong> Access to host services via ShellContext
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5">•</span>
            <span>
              <strong>Optimized Bundles:</strong> Shared dependencies reduce overall
              bundle size
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ExampleFeature;
