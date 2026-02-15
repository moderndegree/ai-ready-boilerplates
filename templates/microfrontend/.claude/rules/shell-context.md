---
paths:
  - "**/packages/shell-context/**"
  - "**/src/**/Shell*.{ts,tsx}"
  - "**/src/**/useShell*.{ts,tsx}"
  - "**/src/**/*shell*.{ts,tsx}"
  - "**/src/**/*Shell*.{ts,tsx}"
---

# Shell Context Conventions

The Shell Context system enables communication between the host shell and remote microfrontends via React Context and an event bus.

## Overview

The shell context provides:
- **Shared services** — Auth, theming, notifications accessible to all remotes
- **Event communication** — Cross-remote messaging via event bus
- **Consistent UX** — Unified navigation, branding, and user experience

## Core Components

### ShellProvider (Host Only)

✅ **Always wrap the host app with ShellProvider:**
```tsx
// apps/host/src/app/layout.tsx
import { ShellProvider } from '@repo/shell-context';

function RootLayout({ children }: { children: ReactNode }) {
  const shellServices = {
    auth: useAuthService(),
    theme: useThemeService(),
    navigation: useNavigationService(),
    notification: useNotificationService(),
  };

  return (
    <ShellProvider services={shellServices}>
      {children}
    </ShellProvider>
  );
}
```

**Rationale**: Provides shell services to all child components, including dynamically loaded remotes.

### useShell Hook (Used in Remotes)

✅ **Use useShell to access shell services in remotes:**
```tsx
// apps/remote-example/src/features/ExampleFeature.tsx
import { useShell } from '@repo/shell-context';

function ExampleFeature() {
  const shell = useShell();
  
  const handleNotify = () => {
    shell.notification.success('Action completed successfully');
  };

  const handleNavigate = () => {
    shell.navigation.navigate('/dashboard');
  };

  // Always check shell availability for standalone mode
  if (!shell) {
    return <div>Loading shell services...</div>;
  }

  return (
    <div>
      <h1>User: {shell.auth.user?.name}</h1>
      <button onClick={handleNotify}>Notify</button>
      <button onClick={handleNavigate}>Navigate</button>
    </div>
  );
}
```

### Standalone Shell Provider (Development Only)

✅ **Provide StandaloneShellProvider for remote development:**
```tsx
// apps/remote-example/src/app/App.tsx
import { StandaloneShellProvider, useShell } from '@repo/shell-context';

function App() {
  const shell = useShell();
  
  // If no shell context, we're running standalone
  if (!shell) {
    return (
      <StandaloneShellProvider>
        <AppContent />
      </StandaloneShellProvider>
    );
  }
  
  // Running inside host, use provided shell
  return <AppContent />;
}
```

**Rationale**: Allows remotes to run independently during development.

## Shell Services Interface

### Authentication Service

✅ **Always provide user and role-checking methods:**
```typescript
export interface AuthService {
  user: User | null;
  isAuthenticated: boolean;
  hasRole: (role: string) => boolean;
  hasAnyRole: (roles: string[]) => boolean;
  logout: () => void;
}
```

### Navigation Service

✅ **Provide programmatic navigation:**
```typescript
export interface NavigationService {
  navigate: (path: string, options?: NavigateOptions) => void;
  goBack: () => void;
  getCurrentPath: () => string;
}
```

### Theme Service

✅ **Provide theme and branding access:**
```typescript
export interface ThemeService {
  currentTheme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  brandColors: BrandColors;
}
```

### Notification Service

✅ **Provide toast notifications:**
```typescript
export interface NotificationService {
  success: (message: string, options?: NotificationOptions) => void;
  error: (message: string, options?: NotificationOptions) => void; 
  warning: (message: string, options?: NotificationOptions) => void;
  info: (message: string, options?: NotificationOptions) => void;
}
```

## Event Bus Communication

### Publishing Events

✅ **Use eventBus.publish for cross-remote communication:**
```tsx
import { eventBus } from '@repo/shell-context';

function RemoteComponent() {
  const handleDataUpdate = () => {
    eventBus.publish('data.updated', {
      entityId: '123',
      entityType: 'user',
      timestamp: Date.now(),
    });
  };

  return <button onClick={handleDataUpdate}>Update Data</button>;
}
```

### Subscribing to Events

✅ **Use eventBus.subscribe with cleanup:**
```tsx
import { eventBus } from '@repo/shell-context';

function RemoteComponent() {
  useEffect(() => {
    const unsubscribe = eventBus.subscribe('data.updated', (payload) => {
      console.log('Data updated:', payload);
      // Refresh component state
    });

    return unsubscribe; // Cleanup on unmount
  }, []);

  return <div>Listening for data updates...</div>;
}
```

### Event Naming Convention

✅ **Use hierarchical event names:**
```typescript
// Good
'user.created'
'user.updated'
'user.deleted'
'navigation.changed'
'theme.updated'
'notification.dismissed'

// Bad
'userCreated'
'nav_change'
'themeChange'
```

**Rationale**: Hierarchical names enable event filtering and debugging.

## Error Handling

### Shell Service Unavailable

✅ **Always handle missing shell services gracefully:**
```tsx
function RemoteComponent() {
  const shell = useShell();
  
  if (!shell) {
    // Fallback UI or redirect to standalone mode
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <p>This feature requires shell services. Please load via the main application.</p>
      </div>
    );
  }
  
  return <NormalComponent shell={shell} />;
}
```

### Service Method Failures

✅ **Handle service failures with fallbacks:**
```tsx
function RemoteComponent() {
  const shell = useShell();
  
  const handleAction = async () => {
    try {
      await shell.api.createUser(userData);
      shell.notification.success('User created successfully');
    } catch (error) {
      console.error('User creation failed:', error);
      shell.notification.error('Failed to create user. Please try again.');
    }
  };
}
```

## Testing Patterns

### Mock Shell Services

✅ **Provide mock shell services in tests:**
```tsx
// src/test/shell-mocks.ts
export const mockShellServices: ShellServices = {
  auth: {
    user: { id: '1', name: 'Test User', email: 'test@example.com', roles: ['user'] },
    isAuthenticated: true,
    hasRole: (role: string) => role === 'user',
    hasAnyRole: (roles: string[]) => roles.includes('user'),
    logout: vi.fn(),
  },
  // ... other services
};

// In test
import { ShellProvider } from '@repo/shell-context';

render(
  <ShellProvider services={mockShellServices}>
    <ComponentUnderTest />
  </ShellProvider>
);
```

## Common Pitfalls

- 🚫 **Assuming shell is always available** — Check for null in remotes
- 🚫 **Not cleaning up event subscriptions** — Causes memory leaks
- 🚫 **Synchronous event handling** — Use async handlers for side effects
- 🚫 **Mutating shell service objects** — Services are read-only from remote perspective
- 🚫 **Forgetting StandaloneShellProvider** — Remotes won't work in development

## Performance Considerations

### Context Re-renders

✅ **Memoize shell services object:**
```tsx
function App() {
  const shellServices = useMemo(() => ({
    auth: authService,
    theme: themeService,
    notification: notificationService,
    navigation: navigationService,
  }), [authService, themeService, notificationService, navigationService]);

  return (
    <ShellProvider services={shellServices}>
      {children}
    </ShellProvider>
  );
}
```

**Rationale**: Prevents unnecessary re-renders of all remotes on shell updates.

## Related Files

- [Module Federation patterns](.claude/rules/module-federation.md) — MF configuration for shell context sharing
- [Route Registration patterns](.claude/rules/route-registration.md) — How navigation service integrates with routing