---
paths:
  - "**/src/routeManifest.ts"
  - "**/src/**/route*.{ts,tsx}"
  - "**/src/**/navigation*.{ts,tsx}"
  - "**/src/**/Route*.{ts,tsx}"
---

# Route Registration Conventions

Remote applications expose their routes to the host shell via RouteManifest exports, enabling dynamic navigation and automatic menu generation.

## Overview

The route registration system provides:
- **Dynamic route discovery** — Host loads remote routes at runtime
- **Automatic navigation** — Sidebar and menus generated from route metadata
- **Consistent routing** — Unified React Router integration across all remotes
- **Lazy loading** — Routes loaded on-demand for performance

## RouteManifest Structure

### Required Route Manifest

✅ **Every remote MUST export a routeManifest:**
```typescript
// apps/remote-example/src/routeManifest.ts
import type { RouteManifest } from '@repo/shared-types';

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
        // Nested routes...
      ],
    },
  ],
};
```

### Module Federation Export

✅ **Expose routeManifest via Module Federation:**
```typescript
// apps/remote-example/vite.config.ts
federation({
  name: 'remoteExample',
  exposes: {
    './routeManifest': './src/routeManifest.ts',
  },
})
```

**Rationale**: Host can dynamically import route definitions without hardcoding remote details.

## Route Metadata

### Navigation Metadata

✅ **Provide rich metadata for auto-generated navigation:**
```typescript
meta: {
  title: 'User Management',        // Display name in nav
  icon: 'Users',                   // Lucide icon name
  description: 'Manage users',     // Tooltip/subtitle
  order: 50,                       // Sidebar ordering (lower = higher)
  hidden: false,                   // Hide from navigation
  badge: 'New',                    // Optional badge text
  requiredRoles: ['admin'],        // Access control
}
```

### Icon Convention

✅ **Use Lucide React icon names:**
```typescript
// Valid icon names (correspond to lucide-react exports)
icon: 'Users'      // → <Users /> component
icon: 'Settings'   // → <Settings /> component
icon: 'FileText'   // → <FileText /> component
icon: 'Box'        // → <Box /> component
```

**Rationale**: Host can dynamically render icons without importing every icon library.

## Route Structure Patterns

### Index Routes

✅ **Use index routes for default views:**
```typescript
routes: [
  {
    path: '/dashboard',
    componentPath: './features/DashboardLayout',
    meta: { title: 'Dashboard', icon: 'BarChart3' },
    children: [
      {
        path: '/dashboard',
        index: true,                           // This is the index route
        componentPath: './features/DashboardOverview',
        meta: {
          title: 'Overview',
          hidden: true,                        // Don't show in sidebar
        },
      },
      {
        path: '/dashboard/analytics',
        componentPath: './features/DashboardAnalytics',
        meta: { title: 'Analytics', icon: 'TrendingUp' },
      },
    ],
  },
]
```

### Nested Routes

✅ **Structure complex features with nested routes:**
```typescript
{
  path: '/users',
  componentPath: './features/users/UserLayout',
  meta: { title: 'Users', icon: 'Users', order: 20 },
  children: [
    {
      path: '/users',
      index: true,
      componentPath: './features/users/UserList',
      meta: { title: 'All Users', hidden: true },
    },
    {
      path: '/users/:id',
      componentPath: './features/users/UserDetails',
      meta: { title: 'User Details', hidden: true }, // Dynamic routes hidden from nav
    },
    {
      path: '/users/create',
      componentPath: './features/users/UserCreate', 
      meta: { title: 'Create User', icon: 'UserPlus', order: 1 },
    },
  ],
}
```

## Access Control

### Role-Based Access

✅ **Specify required roles in route metadata:**
```typescript
meta: {
  title: 'Admin Panel',
  icon: 'Shield',
  requiredRoles: ['admin'],                    // Only admins can access
}

// Or multiple roles (user needs ANY of these)
meta: {
  title: 'Reports',
  icon: 'FileSpreadsheet',
  requiredRoles: ['manager', 'analyst'],       // Managers OR analysts
}
```

### Public Routes

✅ **Omit requiredRoles for public routes:**
```typescript
meta: {
  title: 'Help Center',
  icon: 'HelpCircle',
  // No requiredRoles = accessible to all authenticated users
}
```

## Host Integration

### Route Discovery

The host automatically discovers and loads remote routes:

```typescript
// apps/host/src/lib/route-loader.ts  
export async function loadRemoteRoutes(): Promise<RemoteRoute[]> {
  const remoteUrls = [
    import.meta.env.VITE_REMOTE_EXAMPLE_URL,
    import.meta.env.VITE_REMOTE_DASHBOARD_URL,
  ].filter(Boolean);

  const routes = await Promise.allSettled(
    remoteUrls.map(async (url) => {
      const manifest = await import(`${url}/routeManifest`);
      return manifest.routeManifest;
    })
  );

  return routes
    .filter((result): result is PromisedResolvedResult<RouteManifest> => 
      result.status === 'fulfilled'
    )
    .map(result => result.value);
}
```

### Navigation Generation

✅ **Host generates navigation from route metadata:**
```tsx
// apps/host/src/components/Sidebar.tsx
function Sidebar({ routes }: { routes: RemoteRoute[] }) {
  const shell = useShell();
  
  const visibleRoutes = routes
    .filter(route => !route.meta.hidden)
    .filter(route => {
      if (!route.meta.requiredRoles) return true;
      return shell.auth.hasAnyRole(route.meta.requiredRoles);
    })
    .sort((a, b) => (a.meta.order || 999) - (b.meta.order || 999));

  return (
    <nav>
      {visibleRoutes.map(route => (
        <NavItem
          key={route.path}
          title={route.meta.title}
          icon={route.meta.icon}
          href={route.path}
          badge={route.meta.badge}
        />
      ))}
    </nav>
  );
}
```

## Content Path Resolution

### Component Lazy Loading

✅ **Use React lazy loading for remote components:**
```typescript
// Host route builder
const RemoteComponent = lazy(() => 
  import(`${remoteUrl}/${route.componentPath}`)
);

// Wrap in Suspense
<Suspense fallback={<ComponentSkeleton />}>
  <RemoteComponent />
</Suspense>
```

### Path Conventions

✅ **Use consistent component path patterns:**
```typescript
// Good
componentPath: './features/UserManagement'
componentPath: './features/users/UserList'
componentPath: './features/dashboard/DashboardOverview'

// Bad  
componentPath: 'src/components/User'
componentPath: '/absolute/path/User'
componentPath: '../User'
```

**Rationale**: Relative paths starting with `./` are resolved consistently by both Vite and Module Federation.

## Error Handling

### Resilient Route Loading

✅ **Handle remote loading failures gracefully:**
```tsx
// Host error boundary for remote routes
function RemoteRouteErrorBoundary({ children, remoteId }: Props) {
  return (
    <ErrorBoundary
      fallback={
        <div className="p-6 text-center">
          <h2>Remote application unavailable</h2>
          <p>The {remoteId} feature is temporarily unavailable.</p>
          <Button onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      }
    >
      {children}
    </ErrorBoundary>
  );
}
```

### Route Validation

✅ **Validate route manifest structure:**
```typescript
function validateRouteManifest(manifest: unknown): RouteManifest {
  const schema = z.object({
    remoteId: z.string(),
    basePath: z.string().startsWith('/'),
    version: z.string(),
    routes: z.array(routeSchema),
  });
  
  return schema.parse(manifest);
}
```

## Testing Patterns

### Route Manifest Testing

✅ **Test route manifest exports:**
```typescript
// apps/remote-example/src/routeManifest.test.ts
import { routeManifest } from './routeManifest';

describe('Route Manifest', () => {
  test('exports valid manifest structure', () => {
    expect(routeManifest).toHaveProperty('remoteId', 'remoteExample');
    expect(routeManifest).toHaveProperty('basePath', '/example');
    expect(routeManifest.routes).toBeInstanceOf(Array);
  });

  test('all routes have required metadata', () => {
    routeManifest.routes.forEach(route => {
      expect(route.meta.title).toBeTruthy();
      expect(route.componentPath).toMatch(/^\.\/features\//);
    });
  });
});
```

## Common Pitfalls

- 🚫 **Missing routeManifest export** — Host can't discover remote routes
- 🚫 **Invalid component paths** — Must be relative paths starting with `./`
- 🚫 **Inconsistent basePath** — Should match the remote's intended URL prefix
- 🚫 **Missing or invalid icons** — Use exact Lucide React icon names
- 🚫 **No error boundaries** — Remote loading failures crash the host
- 🚫 **Hardcoded role checks** — Use requiredRoles metadata instead

## Route Ordering

✅ **Use explicit order values for predictable navigation:**
```typescript
// Lower numbers appear first
{ meta: { title: 'Dashboard', order: 10 } }     // First
{ meta: { title: 'Users', order: 20 } }         // Second  
{ meta: { title: 'Settings', order: 30 } }      // Third
{ meta: { title: 'Help', order: 999 } }         // Last
```

❌ **Avoid relying on implicit ordering:**
```typescript
// Bad - order depends on array position
[
  { meta: { title: 'Help' } },      // Might appear first unexpectedly
  { meta: { title: 'Dashboard' } }, // Should be first
]
```

## Related Files

- [Module Federation patterns](.claude/rules/module-federation.md) — How to expose route manifests
- [Shell Context patterns](.claude/rules/shell-context.md) — Access control via shell auth service