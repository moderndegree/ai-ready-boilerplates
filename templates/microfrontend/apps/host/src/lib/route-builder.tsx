import type { RouteManifest, RouteEntry } from '@repo/shared-types';
import { lazy, type ComponentType } from 'react';
import type { RouteObject } from 'react-router';
import { resilientLoad, RemoteLoadFallback } from './resilient-load';

/**
 * Convert a RouteManifest to React Router RouteObject[]
 * Handles dynamic imports from remotes with resilient loading
 */
export function toRouteObjects(manifest: RouteManifest, remoteName: string): RouteObject[] {
  return manifest.routes.map((entry: RouteEntry) => routeEntryToObject(entry, remoteName));
}

function routeEntryToObject(entry: RouteEntry, remoteName: string): RouteObject {
  const route: RouteObject = {
    path: entry.path,
    index: entry.index,
  };

  // Lazy load the component from the remote
  if (entry.componentPath) {
    route.element = createLazyElement(remoteName, entry.componentPath);
  }

  // Handle nested routes
  if (entry.children) {
    route.children = entry.children.map((child: RouteEntry) =>
      routeEntryToObject(child, remoteName)
    );
  }

  // Handle error boundary
  if (entry.errorElement) {
    route.errorElement = createLazyElement(remoteName, entry.errorElement);
  }

  return route;
}

/**
 * Create a lazy-loaded element with fallback
 */
function createLazyElement(remoteName: string, componentPath: string) {
  // biome-ignore lint/correctness/useHookAtTopLevel: This is a factory function, not a component
  const LazyComponent = lazy(() =>
    resilientLoad(async () => {
      // Use dynamic import with Module Federation
      // The remote must expose this path in its vite.config.ts
      const module = await import(/* @vite-ignore */ `${remoteName}/${componentPath}`);
      return { default: module.default || module };
    }).catch((error) => {
      console.error(`Failed to load ${remoteName}/${componentPath}:`, error);
      // Return a fallback component
      return {
        default: (() => <RemoteLoadFallback remoteName={remoteName} />) as ComponentType,
      };
    })
  );

  return <LazyComponent />;
}

/**
 * Load route manifest from a remote
 */
export async function loadRemoteRoutes(remoteName: string): Promise<RouteManifest | null> {
  try {
    const manifest = await resilientLoad(async () => {
      const module = await import(/* @vite-ignore */ `${remoteName}/routeManifest`);
      return module.default || module.routeManifest;
    });

    if (!manifest || !manifest.routes) {
      console.warn(`Invalid route manifest from ${remoteName}`);
      return null;
    }

    return manifest as RouteManifest;
  } catch (error) {
    console.error(`Failed to load route manifest from ${remoteName}:`, error);
    return null;
  }
}

/**
 * Discover and build routes from all configured remotes
 */
export async function discoverRemoteRoutes(remoteNames: string[]): Promise<RouteObject[]> {
  const allRoutes: RouteObject[] = [];

  await Promise.allSettled(
    remoteNames.map(async (remoteName) => {
      const manifest = await loadRemoteRoutes(remoteName);
      if (manifest) {
        const routes = toRouteObjects(manifest, remoteName);
        allRoutes.push(...routes);
      }
    })
  );

  return allRoutes;
}
