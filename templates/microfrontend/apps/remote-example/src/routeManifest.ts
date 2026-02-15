import type { RouteManifest } from '@repo/shared-types';

/**
 * Route Manifest for Remote Example
 *
 * This manifest is exposed to the host shell via Module Federation.
 * The host discovers these routes and integrates them into the main router.
 */

export const routeManifest: RouteManifest = {
  remoteId: 'remoteExample',
  basePath: '/example',
  version: '1.0.0',
  routes: [
    {
      path: '/example',
      componentPath: './features/ExampleFeature',
      meta: {
        title: 'Example Feature',
        icon: 'Box',
        description: 'Example microfrontend feature',
        order: 100,
      },
      children: [
        {
          path: '/example',
          index: true,
          componentPath: './features/ExampleFeature',
          meta: {
            title: 'Overview',
            hidden: true, // Don't show in nav, it's the index route
          },
        },
        {
          path: '/example/details',
          componentPath: './features/ExampleDetails',
          meta: {
            title: 'Details',
            icon: 'FileText',
            description: 'Detailed view',
            order: 1,
          },
        },
        {
          path: '/example/settings',
          componentPath: './features/ExampleSettings',
          meta: {
            title: 'Settings',
            icon: 'Settings',
            description: 'Configure example feature',
            requiredRoles: ['admin'], // Only admins can see this
            order: 2,
          },
        },
      ],
    },
  ],
};

export default routeManifest;
